import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowUpRight,
  Calendar,
  Camera,
  Check,
  CheckCircle2,
  Columns2,
  History,
  Palette,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Sun,
  Upload,
  User,
} from '../components/DaydreamIcons';
import {
  DAYDREAM_MEDIA,
  PRODUCTS,
  STUDIO_DRAPED_PRODUCT_IDS,
  TRYON_RESULT_BY_PRODUCT,
} from '../data/daydreamData';
import { DaydreamImage } from '../components/DaydreamImage';
import {
  ChromeSealBadge,
  DaydreamActions,
  DaydreamAppState,
  EmptyStateCard,
  GlassActionBarCTA,
  GlassDotTrackGauge,
  GlassInlinePill,
  MobileHeader,
  PixelArrowPillCTA,
  StickyBottomBar,
} from '../components/MobilePrimitives';
import { Product, TryOnRecord } from '../types/daydream';

function buildStudioModelRecord(
  garment: Product,
  snapshot: DaydreamAppState
): TryOnRecord {
  const isStudioDraped = STUDIO_DRAPED_PRODUCT_IDS.includes(garment.id);
  const fitScore = isStudioDraped ? 97 : 92;
  const recommendedSize = garment.sizes.includes(snapshot.stylePrefs.topSize)
    ? snapshot.stylePrefs.topSize
    : garment.sizes[0];

  const occasionByCategory: Record<string, string[]> = {
    Dresses: ['Evening Dinner', 'Gallery Opening', 'Cocktail Reception'],
    Coats: ['Gallery Opening', 'City Promenade', 'Executive Travel'],
    Tailoring: ['Executive Boardroom', 'Editorial Dinner', 'Private Preview'],
    Knitwear: ['Weekend Travel', 'Daytime Cafe', 'Layered Atelier'],
    Footwear: ['Daily Tailoring', 'Gallery Walk', 'City Transit'],
    Bags: ['All-Day Carry', 'Evening Outing', 'Travel Edit'],
  };

  return {
    id: `studio-${garment.id}-${recommendedSize}`,
    date: 'Studio Fitting',
    productId: garment.id,
    fitVerdict: `${fitScore}% Silhouette Match · ${garment.colorName}`,
    recommendedSize,
    beforeImage: DAYDREAM_MEDIA.tryonBase,
    afterImage: TRYON_RESULT_BY_PRODUCT[garment.id] || garment.image,
    mode: 'ai-draped',
    requiresPaidKey: false,
    fitScore,
    suitsUser: true,
    verdictHeadline: isStudioDraped
      ? `Tailored ${garment.colorName} Studio Drape`
      : `${garment.colorName} ${garment.category} Pairing`,
    colorHarmony: `${garment.colorName} creates warm editorial balance against the Studio Model's neutral ivory base and skin undertone.`,
    cutAndSilhouette: `${garment.fitNote} Crafted in ${garment.fabric.toLowerCase()} for clean proportion through the shoulders and waist.`,
    idealOccasions: occasionByCategory[garment.category] || ['Gallery Opening', 'Evening Dinner'],
    stylingAdvice: `${garment.description} Recommended in size ${recommendedSize} for your ${snapshot.stylePrefs.fitPreference.toLowerCase()} fit preference.`,
  };
}

interface TryOnApiResponse {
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
  error?: string;
}

async function resizeUploadedPhoto(file: File, maxDim = 768): Promise<string> {
  const rawDataUrl = await new Promise<string>((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        resolve(reader.result);
      } else {
        reject(new Error('Could not read selected image file.'));
      }
    };
    reader.onerror = () => reject(new Error('Failed to load selected photo.'));
    reader.readAsDataURL(file);
  });

  return await new Promise<string>((resolve, reject) => {
    const img = new Image();
    img.onload = () => {
      const scale = Math.min(1, maxDim / Math.max(img.width || 1, img.height || 1));
      const width = Math.max(1, Math.round(img.width * scale));
      const height = Math.max(1, Math.round(img.height * scale));
      const canvas = document.createElement('canvas');
      canvas.width = width;
      canvas.height = height;
      const ctx = canvas.getContext('2d');
      if (!ctx) {
        resolve(rawDataUrl);
        return;
      }
      ctx.drawImage(img, 0, 0, width, height);
      resolve(canvas.toDataURL('image/jpeg', 0.84));
    };
    img.onerror = () => {
      if (/^data:image\/(jpeg|jpg|png|webp);base64,/i.test(rawDataUrl)) {
        resolve(rawDataUrl);
      } else {
        reject(new Error('Unsupported image format'));
      }
    };
    img.src = rawDataUrl;
  });
}

export const VirtualTryOnScreens: React.FC<{
  state: DaydreamAppState;
  actions: DaydreamActions;
}> = ({ state, actions }) => {
  const [sliderPos, setSliderPos] = useState(52);
  const [renderProgress, setRenderProgress] = useState(18);
  const [garmentFilter, setGarmentFilter] = useState<string>('All');
  const [tryOnError, setTryOnError] = useState<string | null>(null);
  const [retrySeq, setRetrySeq] = useState(0);

  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const stateRef = useRef(state);
  stateRef.current = state;

  const selectedGarment = useMemo(
    () => PRODUCTS.find((p) => p.id === state.tryOnGarmentId) || PRODUCTS[0],
    [state.tryOnGarmentId]
  );

  const studioDrapedProducts = useMemo(
    () =>
      STUDIO_DRAPED_PRODUCT_IDS.map((id) => PRODUCTS.find((p) => p.id === id)).filter(
        (p): p is Product => Boolean(p)
      ),
    []
  );

  const visibleTryOnProducts = useMemo(() => {
    if (garmentFilter === 'Studio Fit') {
      return studioDrapedProducts;
    }
    if (garmentFilter === 'All') {
      if (!state.tryOnPhoto.startsWith('data:')) {
        const rest = PRODUCTS.filter((p) => !STUDIO_DRAPED_PRODUCT_IDS.includes(p.id));
        return [...studioDrapedProducts, ...rest];
      }
      return PRODUCTS;
    }
    return PRODUCTS.filter((p) => p.category === garmentFilter);
  }, [garmentFilter, state.tryOnPhoto, studioDrapedProducts]);

  const activeRecord = useMemo(
    () => state.tryOnHistory.find((r) => r.id === state.activeTryOnId) || state.tryOnHistory[0],
    [state.tryOnHistory, state.activeTryOnId]
  );

  const hasCustomUploadedPhoto = state.tryOnPhoto.startsWith('data:');

  const handlePhotoUpload = useCallback(
    async (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      e.target.value = '';
      if (!file) return;
      try {
        const optimizedDataUrl = await resizeUploadedPhoto(file);
        actions.navigate('photo-preview', { tryOnPhoto: optimizedDataUrl });
        actions.showToast('Your photo is ready for Fit & Try-On');
      } catch {
        actions.showToast('Could not read that image. Try a JPEG or PNG photo.');
      }
    },
    [actions]
  );

  useEffect(() => {
    if (state.currentScreen !== 'tryon-processing') {
      setTryOnError(null);
      return;
    }

    const snapshot = stateRef.current;
    const garment = PRODUCTS.find((p) => p.id === snapshot.tryOnGarmentId) || PRODUCTS[0];
    const controller = new AbortController();
    let cancelled = false;

    setTryOnError(null);
    setRenderProgress(18);

    const isCustomPhoto = snapshot.tryOnPhoto.startsWith('data:');

    if (!isCustomPhoto) {
      const tStep = window.setTimeout(() => {
        if (!cancelled) setRenderProgress(68);
      }, 180);
      const tDone = window.setTimeout(() => {
        if (cancelled) return;
        setRenderProgress(100);
        const studioRecord = buildStudioModelRecord(garment, snapshot);
        const nextHistory = [
          studioRecord,
          ...snapshot.tryOnHistory.filter((r) => r.id !== studioRecord.id),
        ];
        actions.navigate('virtual-tryon-result', {
          activeTryOnId: studioRecord.id,
          tryOnHistory: nextHistory,
        });
      }, 420);

      return () => {
        cancelled = true;
        window.clearTimeout(tStep);
        window.clearTimeout(tDone);
      };
    }

    const cachedRecord =
      retrySeq === 0
        ? snapshot.tryOnHistory.find(
            (r) =>
              r.id.startsWith('try-') &&
              Boolean(r.colorHarmony) &&
              r.beforeImage === snapshot.tryOnPhoto &&
              r.productId === garment.id
          )
        : undefined;

    if (cachedRecord) {
      const doneTimer = window.setTimeout(() => {
        if (cancelled) return;
        setRenderProgress(100);
        actions.navigate('virtual-tryon-result', {
          activeTryOnId: cachedRecord.id,
        });
      }, 320);
      return () => {
        cancelled = true;
        window.clearTimeout(doneTimer);
      };
    }

    const t1 = window.setTimeout(() => {
      if (!cancelled) setRenderProgress(48);
    }, 550);
    const t2 = window.setTimeout(() => {
      if (!cancelled) setRenderProgress(74);
    }, 1350);
    const t3 = window.setTimeout(() => {
      if (!cancelled) setRenderProgress(88);
    }, 3400);

    (async () => {
      try {
        const response = await fetch('/api/tryon', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          signal: controller.signal,
          body: JSON.stringify({
            userPhoto: snapshot.tryOnPhoto,
            garment: {
              id: garment.id,
              name: garment.name,
              brand: garment.brand,
              category: garment.category,
              colorName: garment.colorName,
              fabric: garment.fabric,
              fitNote: garment.fitNote,
              description: garment.description,
              sizes: garment.sizes,
              price: garment.price,
              imageUrl: garment.image,
            },
            userProfile: {
              height: snapshot.user.height,
              topSize: snapshot.stylePrefs.topSize,
              bottomSize: snapshot.stylePrefs.bottomSize,
              fitPreference: snapshot.stylePrefs.fitPreference,
              city: snapshot.user.city,
            },
          }),
        });

        const rawBody = await response.text();
        let data: TryOnApiResponse | null = null;
        try {
          data = JSON.parse(rawBody) as TryOnApiResponse;
        } catch {
          const looksLikeHtml = rawBody.trimStart().startsWith('<');
          throw new Error(
            looksLikeHtml
              ? 'Live AI fitting backend returned a page reload instead of API JSON. Tap Retry Fit Analysis, or try the Built-In Studio Model below for instant outfit changes.'
              : 'Fitting service is waking up or restarting. Please wait a moment and tap Retry Fit Analysis.'
          );
        }
        if (!response.ok || !data?.analysis) {
          throw new Error(data?.error || 'Could not complete Fit & Style analysis.');
        }

        if (cancelled) return;
        setRenderProgress(100);

        const newRecordId = `try-${Date.now()}`;
        const analysis = data.analysis;
        const newRecord: TryOnRecord = {
          id: newRecordId,
          date: 'Just now',
          productId: garment.id,
          fitVerdict: `${analysis.fitScore}% Fit Match · ${analysis.verdictHeadline}`,
          recommendedSize: analysis.recommendedSize,
          beforeImage: snapshot.tryOnPhoto,
          afterImage: data.afterImage || garment.image,
          mode: data.mode,
          requiresPaidKey: data.requiresPaidKey,
          notice: data.notice,
          fitScore: analysis.fitScore,
          suitsUser: analysis.suitsUser,
          verdictHeadline: analysis.verdictHeadline,
          colorHarmony: analysis.colorHarmony,
          cutAndSilhouette: analysis.cutAndSilhouette,
          idealOccasions: analysis.idealOccasions,
          stylingAdvice: analysis.stylingAdvice,
        };

        window.setTimeout(() => {
          if (cancelled) return;
          actions.navigate('virtual-tryon-result', {
            activeTryOnId: newRecordId,
            tryOnHistory: [newRecord, ...snapshot.tryOnHistory],
          });
        }, 280);
      } catch (err) {
        if (cancelled || (err instanceof DOMException && err.name === 'AbortError')) return;
        const msg =
          err instanceof Error
            ? err.message
            : 'Unable to reach Gemini Fit Analysis. Please try again.';
        setTryOnError(msg);
      }
    })();

    return () => {
      cancelled = true;
      controller.abort();
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [state.currentScreen, state.tryOnGarmentId, retrySeq, actions]);

  switch (state.currentScreen) {
    // 31. Virtual Try-On Introduction
    case 'virtual-tryon-intro':
      return (
        <div className="min-h-full bg-pearl-atmosphere text-[#18181A] flex flex-col justify-between">
          <div>
            <header className="sticky top-0 z-20 shrink-0 px-[18px] pt-3 pb-2.5 flex items-center justify-between bg-[#FAF8F2]">
              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={actions.goBack}
                  aria-label="Go back"
                  className="dd-lime-underglow dd-icon-orb w-[40px] h-[40px] rounded-full flex items-center justify-center text-[#18181A] hover:brightness-105 active:scale-95 transition-all"
                >
                  <ArrowLeft className="w-[18px] h-[18px]" />
                </button>
                <h1 className="text-[18px] font-light tracking-[-0.02em] text-[#18181A]">
                  Virtual Fitting Room
                </h1>
              </div>
              <button
                type="button"
                onClick={() => actions.navigate('tryon-history')}
                aria-label="Try-on history"
                className="dd-lime-underglow dd-icon-orb w-[40px] h-[40px] rounded-full flex items-center justify-center text-[#18181A] hover:brightness-105 active:scale-95 transition-all"
              >
                <History className="w-[18px] h-[18px]" />
              </button>
            </header>

            <div className="px-[18px] pt-3 space-y-5">
              {/* Split Editorial Preview */}
              <div className="grid grid-cols-2 gap-3 animate-dd-stagger">
                <div className="aspect-[3/4] rounded-[24px] overflow-hidden relative dd-glass-card p-1">
                  <DaydreamImage
                    src={hasCustomUploadedPhoto ? state.tryOnPhoto : DAYDREAM_MEDIA.tryonBase}
                    alt="Original studio baseline"
                    className="w-full h-full object-cover object-top rounded-[20px]"
                  />
                  <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full bg-white/90 text-[10.5px] font-medium text-[#18181A]">
                    {hasCustomUploadedPhoto ? 'Your Photo' : 'Studio Model'}
                  </span>
                </div>
                <div className="aspect-[3/4] rounded-[24px] overflow-hidden relative dd-glass-magenta p-1">
                  <DaydreamImage
                    src={DAYDREAM_MEDIA.tryonStyled}
                    alt="Draped virtual fitting"
                    className="w-full h-full object-cover object-top rounded-[20px]"
                  />
                  <span className="absolute bottom-3 left-3 px-2.5 py-1 rounded-full dd-pill-lime text-[#18181A] text-[10.5px] font-medium">
                    AI Fit &amp; Drape
                  </span>
                </div>
              </div>

              <div className="animate-dd-stagger-1 space-y-2">
                <h2 className="text-[26px] font-light leading-[1.16] tracking-[-0.03em] text-[#18181A] [text-wrap:balance]">
                  See true <GlassInlinePill label="fit & drape" /> on your photo before ordering.
                </h2>
                <p className="text-[13px] leading-relaxed text-[#706E67]">
                  Upload your photo and test any dress in our gallery—Gemini evaluates color harmony, silhouette cut, ideal size, and styling fit specifically for your look.
                </p>
              </div>

              <div className="rounded-[24px] dd-glass-earth text-white p-4 space-y-3 animate-dd-stagger-2">
                <GlassDotTrackGauge
                  leftValue="24/24"
                  leftLabel="Landmarks"
                  centerLabel="Fit & Color"
                  rightValue="AI"
                  rightLabel="Gemini"
                />
                <div className="pt-2 border-t border-white/25 flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-[#E2F17E] shrink-0 mt-0.5" />
                  <p className="text-[11.5px] text-white/88 leading-relaxed">
                    Smart Fit, Style &amp; Color Analysis works on your Free Gemini API key; photorealistic image draping activates automatically when a billing-enabled Paid key is attached in Settings &gt; Secrets.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="px-[18px] pt-4 pb-7 space-y-2.5 animate-dd-stagger-3">
            <PixelArrowPillCTA
              label="Upload Photo & Start Fitting"
              variant="burgundy"
              onClick={() => actions.navigate('upload-photo')}
            />
            {hasCustomUploadedPhoto && (
              <button
                type="button"
                onClick={() => actions.navigate('clothing-selection')}
                className="w-full h-[46px] rounded-full dd-pill-lime text-[12.5px] font-medium text-[#18181A] hover:brightness-105"
              >
                Continue With Your Uploaded Photo
              </button>
            )}
            <button
              type="button"
              onClick={() => actions.navigate('before-after')}
              className="w-full h-[46px] rounded-full dd-glass-pill text-[12.5px] font-medium text-[#18181A] hover:bg-white"
            >
              Preview Sample Before &amp; After
            </button>
          </div>
        </div>
      );

    // 32. Upload Photo
    case 'upload-photo':
      return (
        <div className="relative flex-1 min-h-full bg-pearl-atmosphere text-[#18181A] flex flex-col overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-20 -right-14 w-56 h-56 rounded-full blur-3xl opacity-38"
            style={{ background: 'radial-gradient(circle, rgba(212,255,26,0.34) 0%, transparent 72%)' }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-12 -left-16 w-60 h-60 rounded-full blur-3xl opacity-40"
            style={{ background: 'radial-gradient(circle, rgba(186,45,120,0.28) 0%, transparent 72%)' }}
          />

          <MobileHeader
            title="Studio Capture"
            onBack={actions.goBack}
            actions={actions}
            state={state}
            showBag={false}
          />
          <div className="relative z-10 flex-1 px-[18px] py-3 pb-10 flex flex-col justify-between gap-4">
            <div className="rounded-[30px] bg-white/58 backdrop-blur-2xl border border-white/90 p-4 shadow-[0_24px_48px_-22px_rgba(24,24,26,0.2),inset_0_1.5px_2px_rgba(255,255,255,0.95)] space-y-3.5 animate-dd-stagger">
              <div className="flex items-center justify-between gap-2 px-1">
                <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-[#18181A]">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#BA2D78]" />
                  <span>
                    {hasCustomUploadedPhoto ? 'Your Photo Loaded' : '24-Point Alignment Ready'}
                  </span>
                </span>
                <span className="font-dot text-[11px] text-[#706E67] shrink-0">
                  {hasCustomUploadedPhoto ? 'CUSTOM · READY' : '1.5M · STUDIO'}
                </span>
              </div>

              <div className="relative h-[214px] rounded-[22px] overflow-hidden bg-[#EAE4D7] border border-white/85">
                <DaydreamImage
                  key={state.tryOnPhoto}
                  src={state.tryOnPhoto}
                  alt="Studio posture guide"
                  className="w-full h-full object-cover object-top"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#18181A]/18 via-transparent to-transparent" />

                <span aria-hidden="true" className="pointer-events-none absolute top-3 left-3 w-4 h-4 border-t-2 border-l-2 border-white/90 rounded-tl-[6px]" />
                <span aria-hidden="true" className="pointer-events-none absolute top-3 right-3 w-4 h-4 border-t-2 border-r-2 border-white/90 rounded-tr-[6px]" />
                <span aria-hidden="true" className="pointer-events-none absolute bottom-3 left-3 w-4 h-4 border-b-2 border-l-2 border-white/90 rounded-bl-[6px]" />
                <span aria-hidden="true" className="pointer-events-none absolute bottom-3 right-3 w-4 h-4 border-b-2 border-r-2 border-white/90 rounded-br-[6px]" />
              </div>

              <div className="px-1 space-y-1">
                <h2 className="text-[20px] font-light tracking-[-0.025em] leading-tight text-[#18181A]">
                  {hasCustomUploadedPhoto ? (
                    <>
                      Your photo <span className="font-medium">looks clear</span>
                    </>
                  ) : (
                    <>
                      Natural <span className="font-medium">front-facing</span> stance
                    </>
                  )}
                </h2>
                <p className="text-[12px] text-[#706E67] leading-relaxed">
                  Upload a full or three-quarter photo from your device so Daydream can test dress color harmony, cut, and size fit directly for your frame.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5 pt-0.5">
                <button
                  type="button"
                  onClick={() =>
                    actions.navigate('photo-preview', { tryOnPhoto: DAYDREAM_MEDIA.tryonBase })
                  }
                  className="h-[48px] px-3 rounded-full dd-dock-glass text-[#18181A] text-[12.5px] font-medium flex items-center justify-center gap-2 hover:brightness-105 active:scale-95 transition-all"
                >
                  <span className="dd-icon-orb-obsidian w-7 h-7 rounded-full text-white flex items-center justify-center shrink-0">
                    <Camera className="w-3.5 h-3.5" />
                  </span>
                  <span className="truncate">Studio Portrait</span>
                </button>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handlePhotoUpload}
                />
                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  className="h-[48px] px-3 rounded-full dd-pill-lime border border-white/90 text-[12.5px] font-medium text-[#18181A] flex items-center justify-center gap-2 shadow-xs hover:brightness-105 active:scale-95 transition-all"
                >
                  <span className="dd-icon-orb w-7 h-7 rounded-full flex items-center justify-center shrink-0">
                    <Upload className="w-3.5 h-3.5" />
                  </span>
                  <span className="truncate">Photo Library</span>
                </button>
              </div>

              {hasCustomUploadedPhoto && (
                <button
                  type="button"
                  onClick={() => actions.navigate('clothing-selection')}
                  className="w-full h-[44px] rounded-full bg-[#18181A] text-white text-[12.5px] font-medium flex items-center justify-center gap-2 hover:opacity-90 active:scale-[0.985] transition-all"
                >
                  <span>Continue With Uploaded Photo</span>
                  <ArrowUpRight className="w-4 h-4" />
                </button>
              )}
            </div>

            <div className="space-y-2 animate-dd-stagger-1">
              <div className="flex items-center justify-between px-1">
                <p className="text-[11.5px] font-medium text-[#706E67]">Calibration Checklist</p>
                <span className="font-dot text-[11px] text-[#BA2D78]">3 / 3 OPTIMAL</span>
              </div>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { num: '01', title: 'Even Daylight', sub: 'True skin tone', Icon: Sun },
                  { num: '02', title: 'Head to Knee', sub: 'Clear frame', Icon: User },
                  { num: '03', title: 'Relaxed Pose', sub: 'Arms neutral', Icon: Check },
                ].map(({ num, title, sub, Icon }) => (
                  <div
                    key={num}
                    className="rounded-[22px] bg-white/62 backdrop-blur-xl border border-white/90 p-3 flex flex-col justify-between min-h-[106px] shadow-[0_10px_22px_-14px_rgba(24,24,26,0.16),inset_0_1px_1px_rgba(255,255,255,0.95)]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-dot text-[10px] text-[#706E67]">{num}</span>
                      <span className="dd-icon-orb w-7 h-7 rounded-full flex items-center justify-center text-[#18181A]">
                        <Icon className="w-3.5 h-3.5" />
                      </span>
                    </div>
                    <div className="mt-2">
                      <p className="text-[11.5px] font-medium text-[#18181A] leading-tight">
                        {title}
                      </p>
                      <p className="text-[10px] text-[#706E67] mt-0.5 truncate">{sub}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      );

    // 33. Photo Preview
    case 'photo-preview':
      return (
        <div className="min-h-full bg-pearl-atmosphere text-[#18181A] flex flex-col">
          <MobileHeader
            title="Photo Check"
            onBack={actions.goBack}
            actions={actions}
            state={state}
            showBag={false}
          />
          <div className="flex-1 px-[18px] py-3 pb-24 space-y-4">
            <div className="relative aspect-[3/4] w-full rounded-[28px] overflow-hidden dd-glass-card animate-dd-stagger">
              <DaydreamImage
                key={state.tryOnPhoto}
                src={state.tryOnPhoto}
                alt="Uploaded try-on baseline"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute top-3 left-3 right-3 rounded-full bg-white/88 backdrop-blur-xl border border-[#18181A]/10 px-4 py-2 flex items-center justify-between text-[11.5px]">
                <span className="font-medium text-[#18181A]">
                  {hasCustomUploadedPhoto ? 'Your Photo Ready' : 'Studio Model Baseline'}
                </span>
                <span className="font-dot text-[#BA2D78] font-bold">24/24</span>
              </div>
            </div>
          </div>
          <StickyBottomBar>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => actions.navigate('upload-photo')}
                className="h-[52px] px-5 rounded-full dd-glass-pill text-[13px] font-medium text-[#18181A]"
              >
                Change Photo
              </button>
              <div className="flex-1">
                <GlassActionBarCTA
                  label="Choose Dress & Analyze"
                  onClick={() => actions.navigate('clothing-selection')}
                />
              </div>
            </div>
          </StickyBottomBar>
        </div>
      );

    // 34. Clothing Selection
    case 'clothing-selection':
      return (
        <div className="min-h-full bg-pearl-atmosphere text-[#18181A] flex flex-col">
          <MobileHeader
            title="Select Garment"
            onBack={actions.goBack}
            actions={actions}
            state={state}
            showBag={false}
          />
          <div className="flex-1 px-[18px] py-3 pb-28 space-y-4">
            {/* Active User Photo + Selected Garment Strip */}
            <div className="rounded-[24px] bg-white/75 backdrop-blur-2xl border border-white/95 p-3 flex items-center justify-between gap-2.5 shadow-[0_14px_30px_-16px_rgba(24,24,26,0.16),inset_0_1px_1px_rgba(255,255,255,0.95)] animate-dd-stagger">
              <div className="flex items-center gap-2.5 min-w-0">
                <button
                  type="button"
                  onClick={() => actions.navigate('upload-photo')}
                  aria-label="Change your photo"
                  className="relative w-12 h-14 rounded-[14px] overflow-hidden shrink-0 bg-[#ECE9E0] border-2 border-[#BA2D78]/45 group"
                >
                  <DaydreamImage
                    key={state.tryOnPhoto}
                    src={state.tryOnPhoto}
                    alt="Your photo"
                    className="w-full h-full object-cover object-top"
                  />
                  <span className="absolute inset-x-0 bottom-0 bg-[#18181A]/75 text-white text-[8px] font-medium text-center py-0.5">
                    You
                  </span>
                </button>
                <div className="w-12 h-14 rounded-[14px] overflow-hidden shrink-0 bg-[#ECE9E0] border border-white">
                  <DaydreamImage
                    src={selectedGarment.image}
                    alt={selectedGarment.name}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="min-w-0">
                  <p className="text-[10px] font-medium uppercase tracking-[0.06em] text-[#BA2D78]">
                    Apply To {hasCustomUploadedPhoto ? 'Your Photo' : 'Model'}
                  </p>
                  <p className="text-[13px] font-medium text-[#18181A] truncate mt-0.5">
                    {selectedGarment.name}
                  </p>
                  <p className="text-[11px] text-[#706E67] truncate">
                    {selectedGarment.brand} · <span className="font-dot text-[#18181A]">${selectedGarment.price}</span>
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => actions.navigate('tryon-processing')}
                aria-label={`Analyze fit and drape ${selectedGarment.name}`}
                className="dd-lime-underglow dd-lime-underglow-vivid dd-icon-orb-obsidian w-10 h-10 rounded-full text-white flex items-center justify-center shrink-0 active:scale-92 transition-transform"
              >
                <ArrowUpRight className="w-4 h-4" />
              </button>
            </div>

            {/* Category Quick Filter Pills */}
            <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
              {['All', 'Studio Fit', 'Dresses', 'Coats', 'Tailoring', 'Knitwear', 'Footwear', 'Bags'].map((cat) => {
                const active = garmentFilter === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setGarmentFilter(cat)}
                    className={`h-[34px] px-3.5 rounded-full text-[12px] whitespace-nowrap shrink-0 transition-all ${
                      active
                        ? 'bg-[#18181A] text-white font-medium shadow-xs'
                        : 'bg-white/75 backdrop-blur-md border border-white/90 text-[#706E67] hover:text-[#18181A]'
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="grid grid-cols-2 gap-3">
              {visibleTryOnProducts.map((item) => {
                const selected = selectedGarment.id === item.id;
                const isStudioLook = STUDIO_DRAPED_PRODUCT_IDS.includes(item.id);
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={selected}
                    onClick={() => {
                      actions.updateState({ tryOnGarmentId: item.id });
                      actions.showToast(`Selected ${item.name}`);
                    }}
                    className={`group rounded-[26px] p-2 text-left transition-all active:scale-[0.98] ${
                      selected
                        ? 'dd-glass-magenta text-white ring-2 ring-white/90 shadow-[0_18px_36px_-14px_rgba(186,45,120,0.45)]'
                        : 'dd-glass-card text-[#18181A] hover:bg-white/90'
                    }`}
                  >
                    <div className="aspect-[3/4] rounded-[20px] overflow-hidden relative bg-[#ECE9E0]">
                      <DaydreamImage
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                      {isStudioLook && (
                        <span className="absolute top-2.5 left-2.5 px-2 py-0.5 rounded-full dd-pill-lime text-[#18181A] text-[9.5px] font-medium shadow-xs">
                          Studio Fit
                        </span>
                      )}
                      <span
                        className={`absolute top-2.5 right-2.5 w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                          selected
                            ? 'dd-icon-orb-obsidian text-white'
                            : 'dd-icon-orb text-transparent'
                        }`}
                      >
                        <Check className="w-3.5 h-3.5" />
                      </span>
                      <span
                        className={`absolute bottom-2 left-2 px-2 py-0.5 rounded-full text-[9.5px] font-medium backdrop-blur-md ${
                          selected
                            ? 'bg-[#18181A]/85 text-white'
                            : 'bg-white/85 text-[#18181A]'
                        }`}
                      >
                        {item.category}
                      </span>
                    </div>
                    <div className="px-1.5 pt-2 pb-1">
                      <p className={`text-[10px] truncate ${selected ? 'text-white/80' : 'text-[#706E67]'}`}>
                        {item.brand}
                      </p>
                      <p className={`text-[12.5px] font-medium truncate mt-0.5 ${selected ? 'text-white' : 'text-[#18181A]'}`}>
                        {item.name}
                      </p>
                      <p className={`font-dot text-[15px] mt-0.5 ${selected ? 'text-white/95' : 'text-[#18181A]'}`}>
                        ${item.price}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>
          <StickyBottomBar>
            <PixelArrowPillCTA
              label={`Analyze & Try ${selectedGarment.name}`}
              variant="burgundy"
              onClick={() => actions.navigate('tryon-processing')}
            />
          </StickyBottomBar>
        </div>
      );

    // 35. Try-On Processing
    case 'tryon-processing':
      return (
        <div className="min-h-full bg-pearl-atmosphere text-[#18181A] flex flex-col justify-between p-[20px]">
          <div className="pt-8 text-[11px] font-normal text-[#706E67] flex justify-between items-center">
            <span>Gemini Fit &amp; Try-On</span>
            <span className="font-dot text-[16px] text-[#BA2D78]">
              {tryOnError ? 'Paused' : `${renderProgress}%`}
            </span>
          </div>

          {tryOnError ? (
            <div className="my-auto rounded-[28px] dd-glass-card p-6 text-center space-y-4 animate-dd-fade-scale">
              <div className="dd-icon-orb w-12 h-12 mx-auto rounded-full flex items-center justify-center text-[#BA2D78]">
                <AlertCircle className="w-5 h-5" />
              </div>
              <h2 className="text-[20px] font-light tracking-[-0.02em] text-[#18181A]">
                Analysis Paused
              </h2>
              <p className="text-[13px] leading-relaxed text-[#706E67]">{tryOnError}</p>
              <div className="space-y-2 pt-1">
                <button
                  type="button"
                  onClick={() => setRetrySeq((s) => s + 1)}
                  className="w-full h-[46px] rounded-full bg-[#18181A] text-white text-[13px] font-medium flex items-center justify-center gap-2 active:scale-95 transition-transform"
                >
                  <RefreshCw className="w-4 h-4" />
                  <span>Retry Fit Analysis</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    actions.updateState({ tryOnPhoto: DAYDREAM_MEDIA.tryonBase });
                    setRetrySeq((s) => s + 1);
                  }}
                  className="w-full h-[44px] rounded-full dd-pill-lime text-[12.5px] font-medium text-[#18181A] active:scale-95 transition-transform"
                >
                  Use Built-In Studio Model (Instant)
                </button>
                <button
                  type="button"
                  onClick={() => actions.navigate('clothing-selection')}
                  className="w-full h-[44px] rounded-full dd-glass-pill text-[12.5px] font-medium text-[#18181A]"
                >
                  Back to Garment Gallery
                </button>
              </div>
            </div>
          ) : (
            <div className="my-auto text-center space-y-5 animate-dd-stagger flex flex-col items-center">
              <div className="relative">
                <div className="flex items-center justify-center gap-2.5">
                  <div className="w-[136px] h-[182px] rounded-[24px] overflow-hidden relative dd-glass-card p-1">
                    <DaydreamImage
                      key={state.tryOnPhoto}
                      src={state.tryOnPhoto}
                      alt="Your portrait"
                      className="w-full h-full object-cover object-top opacity-90 rounded-[20px]"
                    />
                    <div className="absolute inset-x-2 top-1/2 h-[2px] bg-gradient-to-r from-[#BA2D78] via-white to-[#E2F17E] shadow-[0_0_14px_rgba(255,255,255,0.9)]" />
                  </div>
                  <div className="w-[136px] h-[182px] rounded-[24px] overflow-hidden relative dd-glass-card p-1">
                    <DaydreamImage
                      src={selectedGarment.image}
                      alt={selectedGarment.name}
                      className="w-full h-full object-cover object-top rounded-[20px]"
                    />
                  </div>
                </div>
                <ChromeSealBadge
                  kicker="Gemini Fit"
                  value={`${renderProgress}%`}
                  sublabel={selectedGarment.brand}
                  progressPct={renderProgress}
                  size="sm"
                  className="-mt-8 mx-auto"
                />
              </div>

              <div className="space-y-1.5">
                <h2 className="text-[23px] font-light tracking-[-0.025em] text-[#18181A]">
                  Checking fit, color &amp; silhouette…
                </h2>
                <p className="text-[12px] text-[#706E67] max-w-[280px] mx-auto">
                  Comparing {selectedGarment.colorName} {selectedGarment.category.toLowerCase()} cut against your uploaded photo
                </p>
              </div>
              <div className="h-1.5 w-60 mx-auto rounded-full bg-[#18181A]/10 overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-[#61747A] via-[#BA2D78] to-[#E2F17E] transition-all duration-500"
                  style={{ width: `${renderProgress}%` }}
                />
              </div>
            </div>
          )}

          <button
            type="button"
            onClick={() => actions.navigate('clothing-selection')}
            className="h-[46px] rounded-full dd-glass-pill text-[12.5px] font-medium text-[#18181A]"
          >
            Cancel &amp; Pick Another Dress
          </button>
        </div>
      );

    // 36. Virtual Try-On Result
    case 'virtual-tryon-result': {
      const prod = PRODUCTS.find((p) => p.id === activeRecord.productId) || selectedGarment;
      const isAnalysisOnly = activeRecord.mode === 'analysis-only';
      const fitScore = activeRecord.fitScore ?? 97;
      const suitsUser = activeRecord.suitsUser ?? true;

      return (
        <div className="min-h-full bg-pearl-atmosphere text-[#18181A] flex flex-col">
          <MobileHeader
            title="Fit & Try-On Report"
            onBack={actions.goBack}
            actions={actions}
            state={state}
            rightSlot={
              <button
                type="button"
                onClick={() => actions.navigate('before-after')}
                aria-label="Compare before and after"
                className="dd-icon-orb w-[40px] h-[40px] rounded-full flex items-center justify-center text-[#18181A] active:scale-95 transition-transform"
              >
                <Columns2 className="w-[18px] h-[18px]" />
              </button>
            }
          />
          <div className="flex-1 pb-28 space-y-4">
            <div className="px-[18px] pt-1">
              {isAnalysisOnly ? (
                <div className="space-y-2.5">
                  <div className="grid grid-cols-2 gap-2.5">
                    <div className="relative aspect-[3/4] rounded-[24px] overflow-hidden dd-glass-card p-1">
                      <DaydreamImage
                        key={activeRecord.beforeImage}
                        src={activeRecord.beforeImage}
                        alt="Your uploaded photo"
                        className="w-full h-full object-cover object-top rounded-[20px]"
                      />
                      <span className="absolute bottom-2.5 left-2.5 px-2.5 py-1 rounded-full bg-white/90 text-[10px] font-medium text-[#18181A]">
                        Your Photo
                      </span>
                    </div>
                    <div className="relative aspect-[3/4] rounded-[24px] overflow-hidden dd-glass-magenta p-1">
                      <DaydreamImage
                        src={prod.image}
                        alt={prod.name}
                        className="w-full h-full object-cover object-top rounded-[20px]"
                      />
                      <span className="absolute top-2.5 right-2.5 px-2 py-0.5 rounded-full dd-pill-lime text-[#18181A] font-dot text-[11px] font-semibold">
                        {fitScore}% Fit
                      </span>
                      <span className="absolute bottom-2.5 left-2.5 px-2.5 py-1 rounded-full bg-[#18181A]/85 text-[10px] font-medium text-white">
                        Selected Dress
                      </span>
                    </div>
                  </div>

                  {activeRecord.notice && (
                    <div className="rounded-[20px] bg-white/78 border border-[#BA2D78]/20 px-3.5 py-2.5 flex items-start gap-2.5">
                      <Sparkles className="w-4 h-4 text-[#BA2D78] shrink-0 mt-0.5" />
                      <p className="text-[11px] leading-relaxed text-[#706E67]">
                        {activeRecord.notice}
                      </p>
                    </div>
                  )}
                </div>
              ) : (
                <div className="space-y-3">
                  <div className="relative aspect-[3/4] w-full rounded-[28px] overflow-hidden dd-glass-card">
                    <DaydreamImage
                      key={activeRecord.afterImage}
                      src={activeRecord.afterImage}
                      alt={`${prod.name} virtual try-on`}
                      className="w-full h-full object-cover object-top"
                    />
                    <span className="absolute top-3 right-3 px-3 py-1 rounded-full dd-pill-lime text-[#18181A] font-dot text-[12px] font-semibold shadow-sm">
                      {fitScore}% Fit Match
                    </span>
                    <button
                      type="button"
                      onClick={() => actions.navigate('before-after')}
                      className="absolute bottom-3.5 left-3.5 h-[38px] px-4 rounded-full dd-pill-lime text-[12px] font-medium text-[#18181A] flex items-center gap-1.5 shadow-sm"
                    >
                      <Columns2 className="w-3.5 h-3.5" />
                      <span>Compare Before &amp; After</span>
                    </button>
                  </div>

                  {activeRecord.beforeImage === DAYDREAM_MEDIA.tryonBase && (
                    <div className="rounded-[22px] dd-glass-card p-3 space-y-2">
                      <div className="flex items-center justify-between px-1">
                        <p className="text-[11px] font-semibold uppercase tracking-[0.06em] text-[#BA2D78]">
                          Switch Outfit On Studio Model
                        </p>
                        <span className="font-dot text-[10.5px] text-[#706E67]">
                          {studioDrapedProducts.length} LOOKS
                        </span>
                      </div>
                      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-0.5">
                        {studioDrapedProducts.map((item) => {
                          const isCurrent = item.id === prod.id;
                          return (
                            <button
                              key={item.id}
                              type="button"
                              onClick={() => {
                                const nextRec = buildStudioModelRecord(item, state);
                                actions.updateState({
                                  tryOnGarmentId: item.id,
                                  activeTryOnId: nextRec.id,
                                  tryOnHistory: [
                                    nextRec,
                                    ...state.tryOnHistory.filter((r) => r.id !== nextRec.id),
                                  ],
                                });
                              }}
                              className={`shrink-0 w-[72px] rounded-[16px] p-1 text-left transition-all ${
                                isCurrent
                                  ? 'bg-[#18181A] text-white ring-2 ring-[#BA2D78]'
                                  : 'bg-white/80 text-[#18181A] hover:bg-white'
                              }`}
                            >
                              <div className="aspect-[3/4] rounded-[12px] overflow-hidden bg-[#ECE9E0]">
                                <DaydreamImage
                                  src={TRYON_RESULT_BY_PRODUCT[item.id] || item.image}
                                  alt={item.name}
                                  className="w-full h-full object-cover object-top"
                                />
                              </div>
                              <p className="text-[9.5px] font-medium truncate mt-1 px-0.5">
                                {item.category}
                              </p>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>

            <div className="px-[18px] space-y-3">
              {/* Primary Fit Verdict Card */}
              <div className="rounded-[24px] dd-glass-earth text-white p-4 space-y-2.5">
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/18 border border-white/25 text-[10.5px] font-medium text-white">
                    {suitsUser ? (
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#E2F17E]" />
                    ) : (
                      <AlertCircle className="w-3.5 h-3.5 text-[#E2F17E]" />
                    )}
                    <span>{suitsUser ? 'Great Match For Your Look' : 'Styling Adjustment Advised'}</span>
                  </span>
                  <span className="font-dot text-[18px] text-[#E2F17E]">{fitScore}%</span>
                </div>

                <h2 className="text-[19px] font-light tracking-[-0.02em] text-white leading-snug">
                  {activeRecord.verdictHeadline || prod.name}
                </h2>
                <p className="text-[12px] text-white/85">
                  {prod.name} · {prod.brand}
                </p>

                <div className="pt-1">
                  <GlassDotTrackGauge
                    leftValue={activeRecord.recommendedSize}
                    leftLabel="Ideal Size"
                    centerLabel={`${fitScore}% Fit`}
                    rightValue={`$${prod.price}`}
                    rightLabel="Price"
                  />
                </div>
              </div>

              {/* Detailed Gemini Style, Color & Cut Analysis Card */}
              {(activeRecord.colorHarmony || activeRecord.cutAndSilhouette || activeRecord.stylingAdvice) && (
                <div className="rounded-[24px] dd-glass-card p-4 space-y-3.5">
                  {activeRecord.colorHarmony && (
                    <div className="space-y-1">
                      <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#BA2D78]">
                        <Palette className="w-3.5 h-3.5" />
                        <span>Color &amp; Undertone Match</span>
                      </p>
                      <p className="text-[12.5px] leading-relaxed text-[#18181A]/85">
                        {activeRecord.colorHarmony}
                      </p>
                    </div>
                  )}

                  {activeRecord.cutAndSilhouette && (
                    <div className="pt-2.5 border-t border-[#18181A]/[0.07] space-y-1">
                      <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#18181A]">
                        <User className="w-3.5 h-3.5 text-[#BA2D78]" />
                        <span>Cut, Posture &amp; Fit Check</span>
                      </p>
                      <p className="text-[12.5px] leading-relaxed text-[#18181A]/85">
                        {activeRecord.cutAndSilhouette}
                      </p>
                    </div>
                  )}

                  {activeRecord.idealOccasions && activeRecord.idealOccasions.length > 0 && (
                    <div className="pt-2.5 border-t border-[#18181A]/[0.07] space-y-2">
                      <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#706E67]">
                        <Calendar className="w-3.5 h-3.5 text-[#BA2D78]" />
                        <span>Best Occasions</span>
                      </p>
                      <div className="flex flex-wrap gap-1.5">
                        {activeRecord.idealOccasions.map((occ) => (
                          <span
                            key={occ}
                            className="px-3 py-1 rounded-full bg-white/90 border border-[#18181A]/10 text-[11px] font-medium text-[#18181A]"
                          >
                            {occ}
                          </span>
                        ))}
                      </div>
                    </div>
                  )}

                  {activeRecord.stylingAdvice && (
                    <div className="pt-2.5 border-t border-[#18181A]/[0.07] space-y-1">
                      <p className="flex items-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.06em] text-[#706E67]">
                        <Sparkles className="w-3.5 h-3.5 text-[#BA2D78]" />
                        <span>Stylist Pairing Note</span>
                      </p>
                      <p className="text-[12.5px] leading-relaxed text-[#706E67]">
                        {activeRecord.stylingAdvice}
                      </p>
                    </div>
                  )}
                </div>
              )}

              <div className="flex gap-2.5">
                <button
                  type="button"
                  onClick={() => actions.navigate('clothing-selection')}
                  className="flex-1 h-[44px] rounded-full dd-glass-pill text-[12px] font-medium text-[#18181A]"
                >
                  Try Another Dress
                </button>
                <button
                  type="button"
                  onClick={() => actions.openProduct(prod.id)}
                  className="flex-1 h-[44px] rounded-full dd-glass-pill text-[12px] font-medium text-[#18181A]"
                >
                  Product Details
                </button>
              </div>
            </div>
          </div>

          <StickyBottomBar>
            <PixelArrowPillCTA
              label={`Buy Size ${activeRecord.recommendedSize} · $${prod.price}`}
              variant="burgundy"
              onClick={() => {
                actions.addToBag(prod.id, activeRecord.recommendedSize);
                actions.navigate('shopping-bag');
              }}
            />
          </StickyBottomBar>
        </div>
      );
    }

    // 37. Before & After Comparison
    case 'before-after': {
      const prod = PRODUCTS.find((p) => p.id === activeRecord.productId) || selectedGarment;
      const compareRightImage =
        activeRecord.mode === 'analysis-only' ? prod.image : activeRecord.afterImage;

      return (
        <div className="min-h-full bg-pearl-atmosphere text-[#18181A] flex flex-col">
          <MobileHeader
            title="Before & After"
            onBack={actions.goBack}
            actions={actions}
            state={state}
          />
          <div className="flex-1 px-[18px] py-3 pb-24 space-y-5">
            <p className="text-[13px] text-[#706E67]">
              {activeRecord.mode === 'analysis-only'
                ? 'Slide to compare your uploaded photo with the selected dress silhouette.'
                : 'Slide horizontally to compare your baseline silhouette with the draped atelier look.'}
            </p>

            <div className="relative aspect-[3/4] w-full rounded-[28px] overflow-hidden dd-glass-card select-none">
              <DaydreamImage
                key={compareRightImage}
                src={compareRightImage}
                alt="After styled look"
                className="w-full h-full object-cover object-top"
              />
              <div
                className="absolute inset-0 overflow-hidden"
                style={{ clipPath: `inset(0 ${100 - sliderPos}% 0 0)` }}
              >
                <DaydreamImage
                  key={activeRecord.beforeImage}
                  src={activeRecord.beforeImage}
                  alt="Before original portrait"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div
                className="absolute top-0 bottom-0 w-[2px] bg-white/95 shadow-[0_0_12px_rgba(255,255,255,0.85)]"
                style={{ left: `${sliderPos}%` }}
              >
                <span className="absolute top-1/2 -translate-x-1/2 -translate-y-1/2 w-8 h-8 rounded-full dd-pill-lime text-[#18181A] flex items-center justify-center shadow">
                  <Columns2 className="w-4 h-4" />
                </span>
              </div>
              <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-white/88 backdrop-blur-md text-[#18181A] text-[10.5px] font-medium">
                {activeRecord.beforeImage === DAYDREAM_MEDIA.tryonBase ? 'Studio Model' : 'Your Photo'}
              </span>
              <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full dd-glass-magenta text-white text-[10.5px] font-medium">
                {activeRecord.mode === 'analysis-only'
                  ? 'Selected Dress'
                  : activeRecord.beforeImage === DAYDREAM_MEDIA.tryonBase
                    ? 'Studio Look'
                    : 'AI Try-On'}
              </span>
            </div>

            <div className="rounded-[22px] dd-glass-card p-4 space-y-2">
              <div className="flex justify-between items-baseline text-[11.5px] font-normal text-[#706E67]">
                <span>{activeRecord.beforeImage === DAYDREAM_MEDIA.tryonBase ? 'Studio Model' : 'Your Photo'}</span>
                <span className="font-dot text-[15px] text-[#BA2D78]">{sliderPos}%</span>
                <span>{activeRecord.mode === 'analysis-only' ? 'Selected Dress' : 'Styled Result'}</span>
              </div>
              <input
                type="range"
                min={5}
                max={95}
                value={sliderPos}
                onChange={(e) => setSliderPos(Number(e.target.value))}
                aria-label="Comparison split slider"
                className="w-full accent-[#BA2D78]"
              />
            </div>
          </div>

          <StickyBottomBar>
            <GlassActionBarCTA
              label="Back to Fit & Style Report"
              onClick={() => actions.navigate('virtual-tryon-result')}
            />
          </StickyBottomBar>
        </div>
      );
    }

    // 38. Try-On History
    case 'tryon-history':
    default:
      return (
        <div className="min-h-full bg-pearl-atmosphere text-[#18181A] flex flex-col">
          <MobileHeader
            title="Try-On Archive"
            onBack={actions.goBack}
            actions={actions}
            state={state}
          />
          <div className="flex-1 py-3 pb-10 space-y-3">
            {state.uiState === 'empty' || state.tryOnHistory.length === 0 ? (
              <EmptyStateCard
                title="No Studio Fittings Yet"
                description="Upload a studio photo to test wool tailoring and silk dresses on your frame."
                actionLabel="Start First Fitting"
                onAction={() => {
                  actions.setUiState('default');
                  actions.navigate('upload-photo');
                }}
              />
            ) : (
              <div className="px-[18px] space-y-3">
                {state.tryOnHistory.map((rec) => {
                  const prod = PRODUCTS.find((p) => p.id === rec.productId) || PRODUCTS[0];
                  return (
                    <button
                      key={rec.id}
                      type="button"
                      onClick={() =>
                        actions.navigate('virtual-tryon-result', { activeTryOnId: rec.id })
                      }
                      className="w-full rounded-[24px] dd-glass-card p-3.5 flex items-center gap-3.5 text-left"
                    >
                      <div className="w-16 h-20 rounded-[16px] overflow-hidden shrink-0 bg-[#ECE9E0]">
                        <DaydreamImage
                          src={rec.afterImage}
                          alt={prod.name}
                          className="w-full h-full object-cover object-top"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-dot text-[11px] text-[#BA2D78]">{rec.date}</p>
                        <p className="text-[16px] font-light text-[#18181A] truncate">
                          {prod.name}
                        </p>
                        <p className="text-[12px] text-[#706E67] truncate">{rec.fitVerdict}</p>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      );
  }
};
