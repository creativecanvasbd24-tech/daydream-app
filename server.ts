/// <reference types="node" />
import 'dotenv/config';
import crypto from 'node:crypto';
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import express from 'express';
import { GoogleGenAI, ThinkingLevel, Type } from '@google/genai';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const isProduction = process.env.NODE_ENV === 'production';
const PORT = Number(process.env.PORT) || 3000;

interface TryOnResponsePayload {
  mode: 'ai-draped' | 'analysis-only';
  afterImage: string | null;
  requiresPaidKey: boolean;
  notice?: string;
  analysis: {
    fitScore: number;
    suitsUser: boolean;
    verdictHeadline: string;
    colorHarmony: string;
    cutAndSilhouette: string;
    idealOccasions: string[];
    recommendedSize: string;
    stylingAdvice: string;
  };
}

const CACHE_TTL_MS = 6 * 60 * 60 * 1000;
const QUOTA_COOLDOWN_MS = 10 * 60 * 1000;
const MAX_CACHE_ENTRIES = 50;

const tryOnResultCache = new Map<string, { expiresAt: number; payload: TryOnResponsePayload }>();
const modelQuotaCooldownUntil = new Map<string, number>();
const paidImageCooldownUntil = new Map<string, number>();

function getApiKeyFingerprint(): string {
  const apiKey = process.env.GEMINI_API_KEY?.trim() || '';
  if (!apiKey) return 'none';
  return crypto.createHash('sha256').update(apiKey).digest('hex').slice(0, 12);
}

function isDailyQuota429(message: string): boolean {
  if (/GenerateRequestsPerDay|PerDay|FreeTier/i.test(message)) return true;
  const retryMatch = message.match(/retryDelay["']?\s*:\s*["']?(\d+)s/i);
  if (retryMatch && Number(retryMatch[1]) > 120) return true;
  return false;
}

function setCachedTryOn(key: string, payload: TryOnResponsePayload) {
  if (tryOnResultCache.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = tryOnResultCache.keys().next().value;
    if (oldestKey) tryOnResultCache.delete(oldestKey);
  }
  tryOnResultCache.set(key, {
    expiresAt: Date.now() + CACHE_TTL_MS,
    payload,
  });
}

interface ImageInlinePart {
  inlineData: {
    data: string;
    mimeType: string;
  };
}

interface GarmentInput {
  id: string;
  name: string;
  brand: string;
  category: string;
  colorName: string;
  fabric: string;
  fitNote: string;
  description: string;
  sizes: string[];
  price: number;
  imageUrl: string;
}

interface UserProfileInput {
  height?: string;
  topSize?: string;
  bottomSize?: string;
  fitPreference?: string;
  city?: string;
}

function getGeminiClient(): GoogleGenAI | null {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey || apiKey === 'MY_GEMINI_API_KEY') return null;
  return new GoogleGenAI({
    apiKey,
    httpOptions: {
      timeout: 12000,
      headers: {
        'User-Agent': 'aistudio-build',
      },
    },
  });
}

function inferMimeFromPath(filePath: string): string {
  const ext = path.extname(filePath).toLowerCase();
  if (ext === '.png') return 'image/png';
  if (ext === '.webp') return 'image/webp';
  return 'image/jpeg';
}

async function resolveImageToInlinePart(source: string): Promise<ImageInlinePart | null> {
  if (!source || typeof source !== 'string') return null;

  // 1. Base64 data URL (e.g. uploaded from Photo Library / Canvas)
  const dataUrlMatch = source.match(/^data:(image\/[a-z0-9.+-]+);base64,([\s\S]+)$/i);
  if (dataUrlMatch) {
    const rawMime = dataUrlMatch[1].toLowerCase();
    const mimeType = rawMime === 'image/jpg' ? 'image/jpeg' : rawMime;
    const cleanBase64 = dataUrlMatch[2].replace(/\s+/g, '');
    return {
      inlineData: {
        data: cleanBase64,
        mimeType,
      },
    };
  }

  // 2. Local project asset path (/src/assets/..., /assets/...)
  if (source.startsWith('/')) {
    const cleanRel = source.split('?')[0].replace(/^\/+/, '');
    const candidateDirs = [
      path.resolve(__dirname, cleanRel),
      path.resolve(__dirname, 'public', cleanRel),
      path.resolve(__dirname, 'dist', cleanRel),
    ];

    for (const candidate of candidateDirs) {
      const normalized = path.normalize(candidate);
      if (!normalized.startsWith(__dirname)) continue;
      try {
        const buf = await fs.readFile(normalized);
        return {
          inlineData: {
            data: buf.toString('base64'),
            mimeType: inferMimeFromPath(normalized),
          },
        };
      } catch {
        // try next candidate
      }
    }
    return null;
  }

  // 3. Whitelisted Unsplash editorial fashion CDN
  try {
    const parsed = new URL(source);
    if (parsed.protocol === 'https:' && parsed.hostname === 'images.unsplash.com') {
      const resp = await fetch(parsed.toString(), {
        signal: AbortSignal.timeout(9000),
      });
      if (!resp.ok) return null;
      const contentType = resp.headers.get('content-type')?.split(';')[0]?.trim() || 'image/jpeg';
      if (!contentType.startsWith('image/')) return null;
      const arrayBuf = await resp.arrayBuffer();
      return {
        inlineData: {
          data: Buffer.from(arrayBuf).toString('base64'),
          mimeType: contentType,
        },
      };
    }
  } catch {
    return null;
  }

  return null;
}

function getErrorInfo(err: unknown): { status: number; message: string } {
  if (typeof err === 'object' && err !== null) {
    const maybeErr = err as { status?: number; code?: number; message?: string };
    const msg = maybeErr.message || String(err);
    if (typeof maybeErr.status === 'number') return { status: maybeErr.status, message: msg };
    if (typeof maybeErr.code === 'number') return { status: maybeErr.code, message: msg };
    if (msg.includes('429') || msg.includes('RESOURCE_EXHAUSTED')) return { status: 429, message: msg };
    if (msg.includes('404') || msg.includes('NOT_FOUND')) return { status: 404, message: msg };
    if (msg.includes('403') || msg.includes('PERMISSION_DENIED')) return { status: 403, message: msg };
    if (msg.includes('401') || msg.includes('UNAUTHENTICATED')) return { status: 401, message: msg };
    if (msg.includes('400') || msg.includes('API_KEY_INVALID') || msg.includes('INVALID_ARGUMENT')) {
      return { status: 400, message: msg };
    }
    if (msg.includes('503') || msg.includes('UNAVAILABLE')) return { status: 503, message: msg };
    return { status: 500, message: msg };
  }
  return { status: 500, message: String(err) };
}

function extractJsonObject(rawText: string): Record<string, unknown> {
  const trimmed = rawText.trim();
  const unfenced = trimmed
    .replace(/^```(?:json)?\s*/i, '')
    .replace(/\s*```$/i, '')
    .trim();
  try {
    return JSON.parse(unfenced) as Record<string, unknown>;
  } catch {
    const start = unfenced.indexOf('{');
    const end = unfenced.lastIndexOf('}');
    if (start !== -1 && end > start) {
      return JSON.parse(unfenced.slice(start, end + 1)) as Record<string, unknown>;
    }
    throw new Error('INVALID_JSON_RESPONSE');
  }
}

async function createApp() {
  const app = express();
  app.use(express.json({ limit: '25mb' }));

  app.use((err: unknown, req: express.Request, res: express.Response, next: express.NextFunction) => {
    if (req.path.startsWith('/api/')) {
      const { status, message } = getErrorInfo(err);
      res.status(status >= 400 && status < 600 ? status : 400).json({
        error: 'Invalid or oversized photo upload. Please try a smaller JPEG or PNG photo.',
        detail: message.slice(0, 140),
      });
      return;
    }
    next(err);
  });

  app.get('/api/health', (_req, res) => {
    const hasKey = Boolean(getGeminiClient());
    res.json({ ok: true, geminiConfigured: hasKey });
  });

  app.post('/api/tryon', async (req, res) => {
    try {
      const { userPhoto, garment, userProfile } = (req.body || {}) as {
        userPhoto?: string;
        garment?: GarmentInput;
        userProfile?: UserProfileInput;
      };

      if (!userPhoto || typeof userPhoto !== 'string') {
        res.status(400).json({ error: 'Please upload or select a photo first.' });
        return;
      }

      if (!garment || !garment.name || !garment.sizes?.length) {
        res.status(400).json({ error: 'Please select a valid garment from the gallery.' });
        return;
      }

      const ai = getGeminiClient();
      if (!ai) {
        res.status(503).json({
          error:
            'Gemini API key is not configured. Please add GEMINI_API_KEY in AI Studio Settings > Secrets.',
          code: 'MISSING_API_KEY',
        });
        return;
      }

      const keyFingerprint = getApiKeyFingerprint();
      const profileSummary = [
        userProfile?.height ? `Height: ${userProfile.height}` : '',
        userProfile?.topSize ? `Usual Top Size: ${userProfile.topSize}` : '',
        userProfile?.bottomSize ? `Usual Bottom Size: ${userProfile.bottomSize}` : '',
        userProfile?.fitPreference ? `Preferred Fit: ${userProfile.fitPreference}` : '',
      ]
        .filter(Boolean)
        .join(' | ');

      const cacheKey = crypto
        .createHash('sha256')
        .update(`${keyFingerprint}|${garment.id}|${profileSummary}|${userPhoto}`)
        .digest('hex');

      const cached = tryOnResultCache.get(cacheKey);
      if (cached && cached.expiresAt > Date.now()) {
        res.json(cached.payload);
        return;
      }
      if (cached) {
        tryOnResultCache.delete(cacheKey);
      }

      const [userImagePart, garmentImagePart] = await Promise.all([
        resolveImageToInlinePart(userPhoto),
        resolveImageToInlinePart(garment.imageUrl),
      ]);

      if (!userImagePart) {
        res.status(400).json({
          error: 'Could not read your uploaded photo. Please choose a clear JPEG or PNG portrait.',
        });
        return;
      }

      // Step 1: Smart Fit, Style & Color Analysis using Free-tier compatible models
      const analysisPromptParts: Array<ImageInlinePart | { text: string }> = [userImagePart];
      if (garmentImagePart) {
        analysisPromptParts.push(garmentImagePart);
      }

      analysisPromptParts.push({
        text: `You are Daydream's master luxury fashion stylist and tailor.
Image 1 is the user's personal photo. ${
          garmentImagePart
            ? 'Image 2 is the selected garment from our gallery.'
            : 'Evaluate the selected garment based on its specification below.'
        }

Selected Garment Details:
- Name: ${garment.name} by ${garment.brand}
- Category: ${garment.category}
- Color: ${garment.colorName}
- Fabric: ${garment.fabric}
- Cut & Fit Note: ${garment.fitNote}
- Description: ${garment.description}
- Available Sizes: ${garment.sizes.join(', ')}
${profileSummary ? `- User Profile: ${profileSummary}` : ''}

Analyze BOTH the person in Image 1 (their posture, frame proportions, shoulder/waist balance, skin undertone, and overall aesthetic) AND this specific garment together.
Be honest, warm, and genuinely helpful—clearly tell the user whether this garment suits them well or if a different cut/size/styling balance would flatter them better.
Choose recommendedSize strictly from: ${garment.sizes.join(', ')}.`,
      });

      const runAnalysis = async (
        modelName: string,
        includeGarmentImg = true,
        useSchema = true
      ) => {
        const parts: Array<ImageInlinePart | { text: string }> = [userImagePart];
        if (includeGarmentImg && garmentImagePart) {
          parts.push(garmentImagePart);
        }
        parts.push(analysisPromptParts[analysisPromptParts.length - 1]);

        const config: Record<string, unknown> = {};
        if (useSchema) {
          config.responseMimeType = 'application/json';
          config.responseSchema = {
            type: Type.OBJECT,
            properties: {
              fitScore: {
                type: Type.INTEGER,
                description:
                  'Compatibility score from 55 to 99 reflecting color, cut, and proportion harmony with the user.',
              },
              suitsUser: {
                type: Type.BOOLEAN,
                description:
                  'True if the garment flatters the user frame and coloring well, false if significant compromises exist.',
              },
              verdictHeadline: {
                type: Type.STRING,
                description:
                  'Concise 4 to 8 word editorial headline summarizing how the piece looks on this user.',
              },
              colorHarmony: {
                type: Type.STRING,
                description:
                  '2 concise sentences analyzing how the garment color interacts with the user skin tone, hair, and lighting.',
              },
              cutAndSilhouette: {
                type: Type.STRING,
                description:
                  '2 concise sentences evaluating how the neckline, waist, shoulder structure, and hemline align with the user body frame and pose.',
              },
              idealOccasions: {
                type: Type.ARRAY,
                items: { type: Type.STRING },
                description:
                  '2 to 3 specific occasions or venues where this look works best for the user.',
              },
              recommendedSize: {
                type: Type.STRING,
                description: `Best size chosen strictly from [${garment.sizes.join(', ')}].`,
              },
              stylingAdvice: {
                type: Type.STRING,
                description:
                  '1 to 2 sentences of practical styling, tailoring, or footwear/bag pairing advice.',
              },
            },
            required: [
              'fitScore',
              'suitsUser',
              'verdictHeadline',
              'colorHarmony',
              'cutAndSilhouette',
              'idealOccasions',
              'recommendedSize',
              'stylingAdvice',
            ],
          };
        }

        if (modelName === 'gemini-4-hydrogen') {
          config.thinkingConfig = { thinkingLevel: ThinkingLevel.LOW };
        }

        return ai.models.generateContent({
          model: modelName,
          contents: { parts },
          config,
        });
      };

      const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));
      const now = Date.now();
      const rawAttemptPlan: Array<{ model: string; withGarmentImg: boolean; useSchema: boolean }> = [
        { model: 'gemini-4-hydrogen', withGarmentImg: true, useSchema: true },
        { model: 'gemini-3.1-flash-lite', withGarmentImg: true, useSchema: true },
      ];

      const attemptPlan = rawAttemptPlan.filter((step) => {
        const cooldownEnd = modelQuotaCooldownUntil.get(`${keyFingerprint}:${step.model}`) || 0;
        return cooldownEnd <= now;
      });

      if (attemptPlan.length === 0) {
        res.status(429).json({
          error:
            'Free Gemini daily quota has been reached for today. Select a billing-enabled Paid Gemini API key in Settings > Secrets to increase your quota and unlock AI image draping, or try again later.',
          code: 'GEMINI_QUOTA_EXCEEDED',
        });
        return;
      }

      let analysisResponse;
      let lastAnalysisErr: unknown;

      for (let i = 0; i < attemptPlan.length; i += 1) {
        const { model, withGarmentImg, useSchema } = attemptPlan[i];
        const cooldownEnd = modelQuotaCooldownUntil.get(`${keyFingerprint}:${model}`) || 0;
        if (cooldownEnd > Date.now()) continue;

        try {
          analysisResponse = await runAnalysis(model, withGarmentImg, useSchema);
          break;
        } catch (attemptErr) {
          lastAnalysisErr = attemptErr;
          const info = getErrorInfo(attemptErr);

          if (info.status === 401 || info.status === 403 || info.status === 400) {
            throw attemptErr;
          }

          if (info.status === 429 && isDailyQuota429(info.message)) {
            modelQuotaCooldownUntil.set(`${keyFingerprint}:${model}`, Date.now() + QUOTA_COOLDOWN_MS);
            console.warn(
              `[Daydream /api/tryon] ${model} reached Free Tier daily quota; routing remaining attempts to fallback.`
            );
            continue;
          }

          if (i < attemptPlan.length - 1) {
            await sleep(info.status === 429 ? 1400 : 600);
          }
        }
      }

      if (!analysisResponse) {
        throw (
          lastAnalysisErr ?? {
            status: 429,
            message: 'GenerateRequestsPerDay FreeTier quota exceeded across available models.',
          }
        );
      }

      const rawAnalysisText = (analysisResponse.text ?? '{}').trim();
      const parsedAnalysis = extractJsonObject(rawAnalysisText) as {
        fitScore?: number;
        suitsUser?: boolean;
        verdictHeadline?: string;
        colorHarmony?: string;
        cutAndSilhouette?: string;
        idealOccasions?: string[];
        recommendedSize?: string;
        stylingAdvice?: string;
      };

      const recommendedSize = garment.sizes.includes(parsedAnalysis.recommendedSize || '')
        ? (parsedAnalysis.recommendedSize as string)
        : garment.sizes.includes(userProfile?.topSize || '')
          ? (userProfile?.topSize as string)
          : garment.sizes[0];

      const analysis = {
        fitScore: Math.min(99, Math.max(55, Number(parsedAnalysis.fitScore) || 92)),
        suitsUser: parsedAnalysis.suitsUser ?? true,
        verdictHeadline:
          parsedAnalysis.verdictHeadline || 'Balanced Silhouette & Tonal Harmony',
        colorHarmony:
          parsedAnalysis.colorHarmony ||
          `${garment.colorName} brings clean contrast and natural warmth against your complexion.`,
        cutAndSilhouette:
          parsedAnalysis.cutAndSilhouette ||
          `The ${garment.category.toLowerCase()} proportions complement your posture with clean shoulder alignment and fluid drape.`,
        idealOccasions:
          Array.isArray(parsedAnalysis.idealOccasions) && parsedAnalysis.idealOccasions.length > 0
            ? parsedAnalysis.idealOccasions.slice(0, 3)
            : ['Gallery Opening', 'Evening Dinner'],
        recommendedSize,
        stylingAdvice:
          parsedAnalysis.stylingAdvice ||
          `Pair with structured leather accessories and minimal metallic accents to frame the ${garment.fabric.toLowerCase()} texture.`,
      };

      // Step 2: Attempt Real Virtual Try-On Image Editing (requires billing-enabled Paid Gemini API key)
      let afterImage: string | null = null;
      let requiresPaidKey = false;
      let notice: string | undefined;

      const paidCooldownEnd = paidImageCooldownUntil.get(keyFingerprint) || 0;
      if (paidCooldownEnd > Date.now()) {
        requiresPaidKey = true;
        notice =
          'Free Gemini API key active: Smart Fit, Style & Color Analysis completed cleanly. To enable photorealistic AI image draping on your uploaded photo, select a billing-enabled Paid Gemini API key in Settings > Secrets.';
      } else {
        try {
          const tryOnParts: Array<ImageInlinePart | { text: string }> = [userImagePart];
          if (garmentImagePart) {
            tryOnParts.push(garmentImagePart);
          }
          tryOnParts.push({
            text: `Virtual fashion try-on editorial render: Dress the exact person from Image 1 in the garment shown in Image 2 (${garment.name} by ${garment.brand}, color ${garment.colorName}, fabric ${garment.fabric}). Strictly preserve the person's exact face, identity, hair, skin tone, body proportions, hands, pose, and original background lighting from Image 1. Replace only their outfit with natural fabric drape, accurate waist/shoulder tailoring, and realistic shadows. Do not swap in the model from Image 2.`,
          });

          const imageResp = await ai.models.generateContent({
            model: 'gemini-3.1-flash-lite-image',
            contents: { parts: tryOnParts },
            config: {
              imageConfig: {
                aspectRatio: '3:4',
              },
            },
          });

          for (const part of imageResp.candidates?.[0]?.content?.parts ?? []) {
            if (part.inlineData?.data) {
              const mime = part.inlineData.mimeType || 'image/png';
              afterImage = `data:${mime};base64,${part.inlineData.data}`;
              break;
            }
          }

          if (!afterImage) {
            requiresPaidKey = true;
            notice =
              'Photorealistic image try-on requires a billing-enabled (Paid) Gemini API key in Settings > Secrets. Your uploaded photo and Free Gemini Fit & Style Report are shown below.';
          }
        } catch (imgErr) {
          const { status } = getErrorInfo(imgErr);
          requiresPaidKey = true;
          if (status === 429 || status === 403 || status === 400) {
            paidImageCooldownUntil.set(keyFingerprint, Date.now() + QUOTA_COOLDOWN_MS);
            notice =
              'Free Gemini API key active: Smart Fit, Style & Color Analysis completed cleanly. To enable photorealistic AI image draping on your uploaded photo, select a billing-enabled Paid Gemini API key in Settings > Secrets.';
          } else {
            notice =
              'Live AI image draping is currently unavailable on this key tier. Your uploaded photo and complete Free Gemini Fit & Style Analysis are ready below.';
          }
        }
      }

      const payload: TryOnResponsePayload = {
        mode: afterImage ? 'ai-draped' : 'analysis-only',
        afterImage,
        requiresPaidKey,
        notice,
        analysis,
      };
      setCachedTryOn(cacheKey, payload);
      res.json(payload);
    } catch (err) {
      const { status, message } = getErrorInfo(err);

      if (status === 401 || status === 403 || status === 400) {
        console.warn('[Daydream /api/tryon] API key rejected:', status);
        res.status(status).json({
          error:
            'Your Gemini API key was rejected or lacks permission. Please verify GEMINI_API_KEY in AI Studio Settings > Secrets.',
          code: `GEMINI_${status}`,
        });
        return;
      }
      if (status === 429) {
        const dailyExhausted = isDailyQuota429(message);
        console.warn(
          `[Daydream /api/tryon] ${dailyExhausted ? 'Daily quota exhausted (429)' : 'Rate limit reached (429)'}`
        );
        res.status(429).json({
          error: dailyExhausted
            ? 'Free Gemini daily quota has been reached for today. Select a billing-enabled Paid Gemini API key in Settings > Secrets to raise your quota and unlock AI image draping, or try again later.'
            : 'Gemini rate limit reached briefly. Please wait a few seconds and tap Retry Fit Analysis.',
          code: dailyExhausted ? 'GEMINI_QUOTA_EXCEEDED' : 'GEMINI_429',
        });
        return;
      }
      if (status === 503) {
        console.warn('[Daydream /api/tryon] Model temporarily unavailable (503)');
        res.status(503).json({
          error:
            'Gemini AI is temporarily experiencing high demand right now. Please wait a few seconds and tap Retry Fit Analysis.',
          code: 'GEMINI_503',
        });
        return;
      }
      console.error('[Daydream /api/tryon] Unexpected error:', status, message);
      res.status(500).json({
        error: 'Could not complete Fit & Style analysis right now. Please try again.',
        code: `GEMINI_${status}`,
      });
    }
  });

  app.use('/api', (_req, res) => {
    res.status(404).json({ error: 'API endpoint not found.' });
  });

  if (!isProduction) {
    const { createServer: createViteServer } = await import('vite');
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'custom',
    });
    app.use(vite.middlewares);

    app.use('*', async (req, res, next) => {
      try {
        const url = req.originalUrl;
        const template = await fs.readFile(path.resolve(__dirname, 'index.html'), 'utf-8');
        const html = await vite.transformIndexHtml(url, template);
        res.status(200).set({ 'Content-Type': 'text/html' }).end(html);
      } catch (e) {
        vite.ssrFixStacktrace(e as Error);
        next(e);
      }
    });
  } else {
    const distDir = path.resolve(__dirname, 'dist');
    app.use(express.static(distDir));
    app.get('*', (_req, res) => {
      res.sendFile(path.join(distDir, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Daydream server running on http://0.0.0.0:${PORT}`);
  });
}

createApp();
