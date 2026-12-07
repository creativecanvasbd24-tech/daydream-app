import React, { useEffect, useMemo, useState } from 'react';
import {
  ArrowLeft,
  ArrowUpRight,
  Bookmark,
  Check,
  MessageSquare,
  RefreshCw,
  Send,
  Sliders,
  Sparkles,
  Sun,
} from '../components/DaydreamIcons';
import { PRODUCTS } from '../data/daydreamData';
import { DaydreamImage } from '../components/DaydreamImage';
import {
  BottomNav,
  ChromeSealBadge,
  DaydreamActions,
  DaydreamAppState,
  EmptyStateCard,
  GlassActionBarCTA,
  GlassDotTrackGauge,
  GlassInlinePill,
  GlassMetricCapsule,
  MobileHeader,
  PixelArrowPillCTA,
  ProductCard,
  StickyBottomBar,
} from '../components/MobilePrimitives';

const OCCASIONS = [
  { name: 'Gallery Opening', vibe: 'Sculptural ivory outerwear & oxblood accents', climate: '14°C Evening' },
  { name: 'Executive Boardroom', vibe: 'Sharp tailored wool blazer & neutral pleats', climate: '20°C Indoor' },
  { name: 'Candlelit Dinner', vibe: 'Bias-cut burgundy silk slip & gold hardware', climate: '15°C Night' },
  { name: 'Weekend Travel', vibe: 'Gabardine trench layered over grade-A cashmere', climate: '12°C Crisp' },
  { name: 'Architectural Brunch', vibe: 'Oatmeal fisherman knit & suede shoulder bag', climate: '17°C Sunlit' },
];

export const AiStylistScreens: React.FC<{
  state: DaydreamAppState;
  actions: DaydreamActions;
}> = ({ state, actions }) => {
  const [chatInput, setChatInput] = useState('');
  const [processingStep, setProcessingStep] = useState(0);

  const activeOutfit = useMemo(
    () => state.outfits.find((o) => o.id === state.selectedOutfitId) || state.outfits[0],
    [state.outfits, state.selectedOutfitId]
  );

  useEffect(() => {
    if (state.currentScreen !== 'ai-processing') return;
    setProcessingStep(0);
    const t1 = window.setTimeout(() => setProcessingStep(1), 650);
    const t2 = window.setTimeout(() => setProcessingStep(2), 1300);
    const t3 = window.setTimeout(() => {
      actions.navigate('outfit-recommendations');
    }, 2100);
    return () => {
      window.clearTimeout(t1);
      window.clearTimeout(t2);
      window.clearTimeout(t3);
    };
  }, [state.currentScreen]);

  const sendChatMessage = (textOverride?: string) => {
    const text = (textOverride ?? chatInput).trim();
    if (!text) return;
    const userMsg = {
      id: `msg-u-${Date.now()}`,
      sender: 'user' as const,
      text,
      time: 'Now',
    };
    const q = text.toLowerCase();
    const replyOutfit =
      q.includes('dinner') || q.includes('evening') || q.includes('blazer') || q.includes('boardroom')
        ? state.outfits[1]
        : q.includes('travel') || q.includes('trench') || q.includes('rain') || q.includes('weekend')
          ? state.outfits[2]
          : state.outfits[0];
    const replyMsg = {
      id: `msg-s-${Date.now() + 1}`,
      sender: 'stylist' as const,
      text: `Curated "${replyOutfit.title}" for "${text}" — balancing ${replyOutfit.climate} layering with your ${state.stylePrefs.topSize} tailoring calibration.`,
      time: 'Now',
      recommendedOutfitId: replyOutfit.id,
    };
    actions.updateState({
      chatMessages: [...state.chatMessages, userMsg, replyMsg],
    });
    if (!textOverride) setChatInput('');
  };

  switch (state.currentScreen) {
    // 21. AI Stylist Home
    case 'ai-stylist-home':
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
                <div>
                  <p className="text-[11px] font-normal text-[#706E67]">Daydream Studio</p>
                  <h1 className="text-[18px] font-light tracking-[-0.02em] text-[#18181A]">AI Stylist</h1>
                </div>
              </div>

              <button
                type="button"
                onClick={() => actions.navigate('ai-stylist-chat')}
                className="h-[38px] px-3.5 rounded-full dd-pill-lime text-[12px] font-medium text-[#18181A] flex items-center gap-1.5 hover:brightness-105"
              >
                <MessageSquare className="w-3.5 h-3.5" />
                <span>Chat</span>
              </button>
            </header>

            <div className="px-[18px] pt-3 pb-24 space-y-4">
              {/* Slate-Caramel Studio Hero Stage + Chrome Seal */}
              <div className="rounded-[28px] dd-glass-earth text-white p-5 space-y-4 animate-dd-stagger">
                <div className="flex items-center justify-between text-[11px] font-normal text-white/85">
                  <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-white/[0.16] border border-white/25 text-white">
                    <Sparkles className="w-3 h-3 text-[#E2F17E]" />
                    <span>Studio Intelligence</span>
                  </span>
                  <span className="flex items-center gap-1 font-dot text-[13px]">
                    <Sun className="w-3.5 h-3.5 text-[#E2F17E]" />
                    <span>{state.user.city}</span>
                  </span>
                </div>
                <h2 className="text-[26px] font-light leading-[1.16] tracking-[-0.03em] text-white [text-wrap:balance]">
                  Compose a <GlassInlinePill label="tailored" /> look for today.
                </h2>
                <p className="text-[13px] text-white/80 leading-relaxed">
                  Blends your {state.wardrobe.length} owned wardrobe garments with new Atelier arrivals.
                </p>

                <GlassDotTrackGauge
                  leftValue={`${state.wardrobe.length}`}
                  leftLabel="Closet"
                  centerLabel="Transfer"
                  rightValue="98%"
                  rightLabel="Match"
                />

                <GlassActionBarCTA
                  label="Style New Look"
                  onClick={() => actions.navigate('occasion-selection')}
                />
              </div>

              {/* Dual Saturated Capsules */}
              <div className="grid grid-cols-2 gap-2.5 animate-dd-stagger-1">
                <GlassMetricCapsule
                  tone="magenta"
                  value={String(state.outfits[0].matchScore)}
                  unit="/100"
                  caption="Silhouette harmony across evening & day"
                  onClick={() => actions.openOutfit(state.outfits[0].id)}
                />
                <GlassMetricCapsule
                  tone="terracotta"
                  value={`+${state.wardrobe.length}`}
                  unit="pairs"
                  caption="Owned pieces matched with Silk Edit"
                  onClick={() => actions.navigate('ai-wardrobe-matching')}
                />
              </div>

              {/* Occasion Launches */}
              <section className="space-y-2.5 animate-dd-stagger-1">
                <div className="flex items-center justify-between px-0.5">
                  <h3 className="text-[17px] font-light tracking-[-0.02em] text-[#18181A]">
                    Style By Occasion
                  </h3>
                  <button
                    type="button"
                    onClick={() => actions.navigate('saved-outfits')}
                    className="text-[12px] font-medium text-[#BA2D78] hover:opacity-75"
                  >
                    Saved ({state.outfits.filter((o) => o.saved).length})
                  </button>
                </div>
                <div className="grid grid-cols-2 gap-2.5">
                  {OCCASIONS.slice(0, 4).map((occ) => (
                    <button
                      key={occ.name}
                      type="button"
                      onClick={() =>
                        actions.navigate('outfit-preferences', { selectedOccasion: occ.name })
                      }
                      className="rounded-[22px] dd-glass-card p-3.5 text-left hover:bg-white active:scale-[0.98] transition-all"
                    >
                      <p className="font-dot text-[11px] text-[#BA2D78]">{occ.climate}</p>
                      <p className="text-[15px] font-normal text-[#18181A] leading-tight mt-1">
                        {occ.name}
                      </p>
                      <p className="text-[11px] text-[#706E67] mt-1 line-clamp-2">{occ.vibe}</p>
                    </button>
                  ))}
                </div>
              </section>

              {/* Active Recommendation Spotlight */}
              <button
                type="button"
                onClick={() => actions.openOutfit(state.outfits[0].id)}
                className="w-full rounded-[26px] dd-glass-card p-3.5 flex items-center gap-3.5 text-left animate-dd-stagger-2"
              >
                <div className="w-[70px] h-[90px] rounded-[18px] overflow-hidden shrink-0 bg-[#ECE9E0]">
                  <DaydreamImage
                    src={state.outfits[0].heroImage}
                    alt={state.outfits[0].title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="font-dot text-[11.5px] text-[#BA2D78]">
                    {state.outfits[0].matchScore}% Match · {state.outfits[0].occasion}
                  </p>
                  <p className="text-[17px] font-light tracking-[-0.02em] text-[#18181A] leading-tight mt-0.5 truncate">
                    {state.outfits[0].title}
                  </p>
                  <p className="text-[11.5px] text-[#706E67] mt-1">
                    5 pieces · Inspect or try virtually
                  </p>
                </div>
                <span className="dd-lime-underglow dd-lime-underglow-vivid dd-icon-orb-obsidian w-9 h-9 rounded-full text-white flex items-center justify-center shrink-0">
                  <ArrowUpRight className="w-4 h-4" />
                </span>
              </button>
            </div>
          </div>
          <BottomNav activeTab="stylist" actions={actions} />
        </div>
      );

    // 22. AI Stylist Chat
    case 'ai-stylist-chat':
      return (
        <div className="min-h-full bg-pearl-atmosphere text-[#18181A] flex flex-col">
          <MobileHeader
            title="Atelier Stylist Chat"
            onBack={actions.goBack}
            actions={actions}
            state={state}
          />
          <div className="flex-1 px-[18px] py-3 space-y-4 overflow-y-auto">
            {state.chatMessages.map((msg) => {
              const linkedLook = msg.recommendedOutfitId
                ? state.outfits.find((o) => o.id === msg.recommendedOutfitId)
                : null;
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col animate-dd-stagger ${
                    msg.sender === 'user' ? 'items-end' : 'items-start'
                  }`}
                >
                  <div
                    className={`max-w-[85%] rounded-[22px] px-4 py-3 text-[13px] leading-relaxed ${
                      msg.sender === 'user'
                        ? 'dd-glass-magenta text-white'
                        : 'dd-glass-card text-[#18181A]'
                    }`}
                  >
                    {msg.text}
                  </div>
                  {linkedLook && (
                    <button
                      type="button"
                      onClick={() => actions.openOutfit(linkedLook.id)}
                      className="mt-2 w-[85%] rounded-[22px] dd-glass-earth p-3 flex items-center gap-3 text-left text-white"
                    >
                      <div className="w-14 h-18 rounded-[14px] overflow-hidden shrink-0 bg-white/15">
                        <DaydreamImage
                          src={linkedLook.heroImage}
                          alt={linkedLook.title}
                          className="w-full h-full object-cover"
                        />
                      </div>
                      <div className="min-w-0 flex-1">
                        <p className="font-dot text-[11px] text-[#E2F17E]">
                          Look Proposal · {linkedLook.matchScore}%
                        </p>
                        <p className="text-[15.5px] font-light text-white truncate">
                          {linkedLook.title}
                        </p>
                        <p className="text-[11px] text-white/80">Tap to inspect &amp; try on</p>
                      </div>
                    </button>
                  )}
                  <span className="text-[10px] text-[#706E67] mt-1 px-2">{msg.time}</span>
                </div>
              );
            })}

            <div className="flex flex-wrap gap-2 pt-1">
              {['Evening gallery dinner', 'Pair my oatmeal cashmere', 'Rainy Paris travel'].map(
                (prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => sendChatMessage(prompt)}
                    className="h-[34px] px-3.5 rounded-full dd-glass-pill text-[11.5px] font-normal text-[#18181A] hover:bg-white"
                  >
                    {prompt}
                  </button>
                )
              )}
            </div>
          </div>

          <div className="sticky bottom-0 bg-[#FAF8F2]/90 backdrop-blur-2xl border-t border-[#18181A]/[0.08] p-3 px-[18px]">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendChatMessage();
              }}
              className="flex gap-2"
            >
              <input
                type="text"
                value={chatInput}
                onChange={(e) => setChatInput(e.target.value)}
                placeholder="Ask for silhouettes, colors, or dress codes..."
                className="flex-1 h-[46px] rounded-full bg-[#ECE9E0]/85 border border-[#18181A]/10 px-4 text-[13px] text-[#18181A] placeholder:text-[#706E67] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#BA2D78]/35"
              />
              <button
                type="submit"
                aria-label="Send message"
                className="dd-lime-underglow dd-lime-underglow-vivid dd-icon-orb-obsidian w-[46px] h-[46px] rounded-full text-white flex items-center justify-center shrink-0 active:scale-95 transition-transform"
              >
                <Send className="w-4 h-4" />
              </button>
            </form>
          </div>
        </div>
      );

    // 23. Occasion Selection
    case 'occasion-selection':
      return (
        <div className="min-h-full bg-pearl-atmosphere text-[#18181A] flex flex-col">
          <MobileHeader
            title="Select Occasion"
            onBack={actions.goBack}
            actions={actions}
            state={state}
          />
          <div className="flex-1 px-[18px] py-3 pb-24 space-y-4">
            <div className="animate-dd-stagger">
              <h2 className="text-[26px] font-light leading-[1.12] tracking-[-0.025em] text-[#18181A]">
                Where are we dressing you for?
              </h2>
              <p className="text-[13px] text-[#706E67] mt-1">
                Context sets fabric weight, heel height, and coat formality.
              </p>
            </div>
            <div className="space-y-2.5 animate-dd-stagger-1">
              {OCCASIONS.map((occ) => {
                const active = state.selectedOccasion === occ.name;
                return (
                  <button
                    key={occ.name}
                    type="button"
                    onClick={() => actions.updateState({ selectedOccasion: occ.name })}
                    className={`w-full rounded-[22px] p-4 text-left flex items-center justify-between transition-all ${
                      active
                        ? 'dd-glass-magenta text-white'
                        : 'dd-glass-card text-[#18181A]'
                    }`}
                  >
                    <div>
                      <p className={`font-dot text-[11px] ${active ? 'text-[#E2F17E]' : 'text-[#BA2D78]'}`}>
                        {occ.climate}
                      </p>
                      <p className={`text-[17px] font-light mt-0.5 ${active ? 'text-white' : 'text-[#18181A]'}`}>
                        {occ.name}
                      </p>
                      <p className={`text-[12px] mt-0.5 ${active ? 'text-white/80' : 'text-[#706E67]'}`}>
                        {occ.vibe}
                      </p>
                    </div>
                    <span
                      className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 ${
                        active ? 'dd-pill-lime text-[#18181A]' : 'bg-[#18181A]/[0.06] text-transparent'
                      }`}
                    >
                      <Check className="w-3.5 h-3.5 stroke-[2.2]" />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
          <StickyBottomBar>
            <GlassActionBarCTA
              label="Tune Outfit Preferences"
              onClick={() => actions.navigate('outfit-preferences')}
            />
          </StickyBottomBar>
        </div>
      );

    // 24. Outfit Preferences
    case 'outfit-preferences':
      return (
        <div className="min-h-full bg-pearl-atmosphere text-[#18181A] flex flex-col">
          <MobileHeader
            title="Outfit Preferences"
            onBack={actions.goBack}
            actions={actions}
            state={state}
          />
          <div className="flex-1 px-[18px] py-3 pb-24 space-y-5">
            <div className="animate-dd-stagger">
              <p className="text-[11.5px] font-medium text-[#BA2D78]">
                {state.selectedOccasion}
              </p>
              <h2 className="text-[26px] font-light leading-[1.12] tracking-[-0.025em] text-[#18181A] mt-0.5">
                Refine fabric &amp; silhouette
              </h2>
            </div>

            <div className="rounded-[26px] dd-glass-card p-4 space-y-4 animate-dd-stagger-1">
              <div>
                <p className="text-[12px] font-medium text-[#706E67] mb-2">Climate Weight</p>
                <div className="grid grid-cols-3 gap-2">
                  {['Crisp 12°C', 'Mild 18°C', 'Warm 24°C'].map((cl) => (
                    <button
                      key={cl}
                      type="button"
                      onClick={() => actions.updateState({ outfitClimate: cl })}
                      className={`h-[42px] rounded-full text-[12px] font-medium transition-all ${
                        state.outfitClimate === cl
                          ? 'bg-[#18181A] text-white'
                          : 'bg-white/80 border border-[#18181A]/10 text-[#18181A]'
                      }`}
                    >
                      {cl}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-[12px] font-medium text-[#706E67] mb-2">Silhouette Focus</p>
                <div className="space-y-2">
                  {[
                    'Architectural Tailoring (Blazers & Pleats)',
                    'Fluid Ivory Drape (Silk Coats & Slips)',
                    'Hybrid Closet + New Atelier Pieces',
                  ].map((st) => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => actions.updateState({ outfitStructure: st })}
                      className={`w-full rounded-[16px] px-4 py-3.5 text-left text-[13px] font-normal flex items-center justify-between transition-all ${
                        state.outfitStructure === st
                          ? 'dd-glass-earth text-white'
                          : 'bg-white/80 border border-[#18181A]/10 text-[#18181A]'
                      }`}
                    >
                      <span>{st}</span>
                      {state.outfitStructure === st && <Check className="w-4 h-4 shrink-0" />}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <StickyBottomBar>
            <PixelArrowPillCTA
              label="Synthesize Outfits"
              variant="burgundy"
              onClick={() => actions.navigate('ai-processing')}
            />
          </StickyBottomBar>
        </div>
      );

    // 25. AI Processing (Liquid Chrome Scalloped Badge Centerpiece)
    case 'ai-processing': {
      const steps = [
        'Reading Warm Ivory & Burgundy palette weights',
        'Matching size S proportions across 6 ateliers',
        'Composing 3 complete editorial looks',
      ];
      return (
        <div className="min-h-full bg-pearl-atmosphere text-[#18181A] flex flex-col justify-between p-[20px]">
          <div className="pt-8 flex items-center justify-between text-[11px] font-normal text-[#706E67]">
            <span>Daydream Stylist</span>
            <span className="text-[#BA2D78] font-medium">{state.selectedOccasion}</span>
          </div>

          <div className="my-auto text-center space-y-6 animate-dd-stagger flex flex-col items-center">
            <ChromeSealBadge
              kicker="Synthesizing"
              value={`${(processingStep + 1) * 33}%`}
              sublabel={state.selectedOccasion}
              progressPct={(processingStep + 1) * 33}
            />
            <div>
              <h2 className="text-[28px] font-light tracking-[-0.03em] leading-tight text-[#18181A]">
                Composing your edit…
              </h2>
              <p className="text-[13px] text-[#706E67] mt-2">{state.outfitStructure}</p>
            </div>

            <div className="max-w-[290px] w-full mx-auto space-y-2.5 text-left">
              {steps.map((label, idx) => (
                <div
                  key={label}
                  className={`flex items-center gap-2.5 text-[12px] transition-opacity ${
                    processingStep >= idx ? 'opacity-100 text-[#18181A]' : 'opacity-40 text-[#706E67]'
                  }`}
                >
                  <span
                    className={`w-5 h-5 rounded-full flex items-center justify-center shrink-0 ${
                      processingStep >= idx ? 'dd-pill-lime text-[#18181A]' : 'border border-[#18181A]/25'
                    }`}
                  >
                    {processingStep >= idx && <Check className="w-3 h-3" />}
                  </span>
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>

          <GlassActionBarCTA
            label="View Looks Now"
            onClick={() => actions.navigate('outfit-recommendations')}
          />
        </div>
      );
    }

    // 26. Outfit Recommendations
    case 'outfit-recommendations':
      return (
        <div className="min-h-full bg-pearl-atmosphere text-[#18181A] flex flex-col">
          <MobileHeader
            title="Curated Looks"
            onBack={actions.goBack}
            actions={actions}
            state={state}
          />
          <div className="flex-1 px-[18px] py-3 pb-24 space-y-4">
            <div className="flex items-center justify-between animate-dd-stagger">
              <p className="text-[12.5px] text-[#706E67]">
                3 looks tailored for{' '}
                <span className="font-medium text-[#18181A]">{state.selectedOccasion}</span>
              </p>
              <button
                type="button"
                onClick={() => actions.navigate('ai-processing')}
                className="text-[12px] font-medium text-[#BA2D78] flex items-center gap-1"
              >
                <RefreshCw className="w-3.5 h-3.5" />
                <span>Refresh</span>
              </button>
            </div>

            <div className="space-y-4 animate-dd-stagger-1">
              {state.outfits.map((look) => (
                <div
                  key={look.id}
                  className="rounded-[28px] dd-glass-card overflow-hidden"
                >
                  <div className="relative h-[305px]">
                    <DaydreamImage
                      src={look.heroImage}
                      alt={look.title}
                      className="w-full h-full object-cover object-top"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                    <button
                      type="button"
                      onClick={() => actions.toggleOutfitSaved(look.id)}
                      aria-label="Save outfit"
                      className={`absolute top-3 right-3 z-10 w-10 h-10 rounded-full flex items-center justify-center shadow-sm active:scale-95 transition-transform ${
                        look.saved ? 'dd-icon-orb-obsidian text-[#E2F17E]' : 'dd-icon-orb text-[#18181A]'
                      }`}
                    >
                      <Bookmark className={`w-4 h-4 ${look.saved ? 'fill-[#E2F17E] text-[#E2F17E]' : ''}`} />
                    </button>
                    <div className="absolute bottom-3 left-4 right-4 text-white">
                      <p className="font-dot text-[11.5px] text-[#E2F17E]">
                        {look.matchScore}% Style Match · {look.climate}
                      </p>
                      <h3 className="text-[22px] font-light tracking-[-0.02em] leading-tight">
                        {look.title}
                      </h3>
                    </div>
                  </div>
                  <div className="p-4 space-y-3">
                    <p className="text-[12.5px] leading-relaxed text-[#706E67]">
                      {look.stylistNote}
                    </p>
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={() => actions.openOutfit(look.id)}
                        className="flex-1 h-[44px] rounded-full dd-glass-magenta text-white text-[12.5px] font-medium"
                      >
                        Inspect 5 Pieces
                      </button>
                      <button
                        type="button"
                        onClick={() =>
                          actions.navigate('outfit-customization', { selectedOutfitId: look.id })
                        }
                        className="h-[44px] px-4 rounded-full dd-glass-pill text-[12.5px] font-normal text-[#18181A]"
                      >
                        Customize
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <BottomNav activeTab="stylist" actions={actions} />
        </div>
      );

    // 27. Outfit Details
    case 'outfit-details': {
      const lookProducts = activeOutfit.slots.map((s) => ({
        slot: s.slot,
        product: PRODUCTS.find((p) => p.id === s.productId) || PRODUCTS[0],
      }));
      const totalLookPrice = lookProducts.reduce((sum, x) => sum + x.product.price, 0);

      return (
        <div className="min-h-full bg-pearl-atmosphere text-[#18181A] flex flex-col">
          <MobileHeader
            title={activeOutfit.title}
            onBack={actions.goBack}
            actions={actions}
            state={state}
            rightSlot={
              <button
                type="button"
                onClick={() => actions.toggleOutfitSaved(activeOutfit.id)}
                aria-label="Save outfit"
                className={`dd-lime-underglow w-[40px] h-[40px] rounded-full flex items-center justify-center active:scale-95 transition-transform ${
                  activeOutfit.saved ? 'dd-icon-orb-obsidian text-[#E2F17E]' : 'dd-icon-orb text-[#18181A]'
                }`}
              >
                <Bookmark className={`w-[18px] h-[18px] ${activeOutfit.saved ? 'fill-[#E2F17E] text-[#E2F17E]' : ''}`} />
              </button>
            }
          />
          <div className="flex-1 pb-24 space-y-4">
            <div className="px-[18px] pt-1">
              <div className="relative h-[400px] rounded-[28px] overflow-hidden dd-glass-card">
                <DaydreamImage
                  src={activeOutfit.heroImage}
                  alt={activeOutfit.title}
                  className="w-full h-full object-cover object-top"
                />
                <button
                  type="button"
                  onClick={() =>
                    actions.navigate('tryon-processing', {
                      tryOnGarmentId: lookProducts[0].product.id,
                    })
                  }
                  className="dd-dock-glass absolute bottom-3.5 right-3.5 h-[44px] pl-1.5 pr-4 rounded-full text-[12px] font-medium text-[#18181A] flex items-center gap-2 shadow-lg active:scale-95 transition-transform"
                >
                  <span className="dd-lime-underglow dd-lime-underglow-vivid dd-icon-orb-obsidian w-[34px] h-[34px] rounded-full text-white flex items-center justify-center shrink-0">
                    <Sparkles className="w-4 h-4" />
                  </span>
                  <span>Try Complete Look</span>
                </button>
              </div>
            </div>

            <div className="px-[18px] space-y-4">
              <div className="rounded-[24px] dd-glass-earth text-white p-4 space-y-3">
                <div>
                  <p className="font-dot text-[11.5px] text-white/90">
                    {activeOutfit.occasion} · {activeOutfit.climate}
                  </p>
                  <p className="text-[13px] text-white/88 mt-1">{activeOutfit.stylistNote}</p>
                </div>
                <GlassDotTrackGauge
                  leftValue={`${activeOutfit.matchScore}%`}
                  leftLabel="Style DNA"
                  centerLabel="5 Pieces"
                  rightValue={`$${totalLookPrice.toLocaleString()}`}
                  rightLabel="Complete"
                />
              </div>

              <div className="flex items-center justify-between pt-1">
                <h3 className="text-[18px] font-light tracking-[-0.02em] text-[#18181A]">
                  Included Pieces
                </h3>
                <button
                  type="button"
                  onClick={() => actions.navigate('outfit-customization')}
                  className="text-[12px] font-medium text-[#BA2D78] flex items-center gap-1"
                >
                  <Sliders className="w-3.5 h-3.5" />
                  <span>Swap Pieces</span>
                </button>
              </div>

              <div className="space-y-2.5">
                {lookProducts.map(({ slot, product }) => (
                  <button
                    key={`${slot}-${product.id}`}
                    type="button"
                    onClick={() => actions.openProduct(product.id)}
                    className="w-full rounded-[22px] dd-glass-card p-3 flex items-center gap-3 text-left"
                  >
                    <div className="w-14 h-16 rounded-[14px] overflow-hidden shrink-0 bg-[#ECE9E0]">
                      <DaydreamImage
                        src={product.image}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[10.5px] font-medium text-[#BA2D78]">
                        {slot} · {product.brand}
                      </p>
                      <p className="text-[13.5px] font-normal text-[#18181A] truncate">
                        {product.name}
                      </p>
                      <p className="font-dot text-[14px] text-[#706E67] mt-0.5">
                        ${product.price}
                      </p>
                    </div>
                    <span className="dd-lime-underglow dd-icon-orb w-8 h-8 rounded-full flex items-center justify-center shrink-0">
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#18181A]" />
                    </span>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <StickyBottomBar>
            <PixelArrowPillCTA
              label={`Add All 5 Pieces · $${totalLookPrice.toLocaleString()}`}
              variant="burgundy"
              onClick={() => {
                lookProducts.forEach(({ product }) => actions.addToBag(product.id, product.sizes[0]));
                actions.navigate('shopping-bag');
              }}
            />
          </StickyBottomBar>
        </div>
      );
    }

    // 28. Outfit Customization
    case 'outfit-customization':
      return (
        <div className="min-h-full bg-pearl-atmosphere text-[#18181A] flex flex-col">
          <MobileHeader
            title="Customize Look"
            onBack={actions.goBack}
            actions={actions}
            state={state}
          />
          <div className="flex-1 px-[18px] py-3 pb-24 space-y-4">
            <p className="text-[13px] text-[#706E67]">
              Tap any garment slot below to swap silhouettes while preserving tonal harmony.
            </p>
            <div className="space-y-3">
              {activeOutfit.slots.map(({ slot, productId }) => {
                const prod = PRODUCTS.find((p) => p.id === productId) || PRODUCTS[0];
                return (
                  <div
                    key={slot}
                    className="rounded-[24px] dd-glass-card p-3.5 flex items-center gap-3.5"
                  >
                    <div className="w-16 h-20 rounded-[16px] overflow-hidden shrink-0 bg-[#ECE9E0]">
                      <DaydreamImage
                        src={prod.image}
                        alt={prod.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[10.5px] font-medium text-[#BA2D78]">{slot}</p>
                      <p className="text-[14px] font-normal text-[#18181A] truncate">
                        {prod.name}
                      </p>
                      <p className="text-[12px] text-[#706E67] tabular-nums">
                        {prod.brand} · <span className="font-dot">${prod.price}</span>
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => actions.navigate('replace-clothing', { customSlot: slot })}
                      className="h-[36px] px-4 rounded-full dd-glass-pill text-[12px] font-medium text-[#18181A] hover:bg-white transition-colors shrink-0"
                    >
                      Replace
                    </button>
                  </div>
                );
              })}
            </div>
          </div>

          <StickyBottomBar>
            <GlassActionBarCTA
              label="Apply Customized Look"
              onClick={() => {
                actions.showToast('Customized look saved');
                actions.navigate('outfit-details');
              }}
            />
          </StickyBottomBar>
        </div>
      );

    // 29. Replace Clothing
    case 'replace-clothing':
      return (
        <div className="min-h-full bg-pearl-atmosphere text-[#18181A] flex flex-col">
          <MobileHeader
            title={`Replace ${state.customSlot}`}
            onBack={actions.goBack}
            actions={actions}
            state={state}
          />
          <div className="flex-1 px-[18px] py-3 pb-10 space-y-4">
            <p className="text-[13px] text-[#706E67]">
              Select an alternative garment to slot into {activeOutfit.title}.
            </p>
            <div className="grid grid-cols-2 gap-3">
              {PRODUCTS.map((prod) => (
                <div key={prod.id} className="space-y-2">
                  <ProductCard
                    product={prod}
                    isWishlisted={state.wishlistIds.includes(prod.id)}
                    onSelect={() => {
                      const updatedOutfits = state.outfits.map((o) =>
                        o.id === activeOutfit.id
                          ? {
                              ...o,
                              slots: o.slots.map((s) =>
                                s.slot === state.customSlot ? { ...s, productId: prod.id } : s
                              ),
                            }
                          : o
                      );
                      actions.updateState({ outfits: updatedOutfits });
                      actions.showToast(`Updated ${state.customSlot} slot`);
                      actions.navigate('outfit-customization');
                    }}
                    onToggleWishlist={() => actions.toggleWishlist(prod.id)}
                  />
                </div>
              ))}
            </div>
          </div>
        </div>
      );

    // 30. Saved Outfits
    case 'saved-outfits':
    default: {
      const saved = state.outfits.filter((o) => o.saved);
      return (
        <div className="min-h-full bg-pearl-atmosphere text-[#18181A] flex flex-col">
          <MobileHeader
            title="Saved Outfits"
            onBack={actions.goBack}
            actions={actions}
            state={state}
          />
          <div className="flex-1 py-3 pb-24">
            {state.uiState === 'empty' || saved.length === 0 ? (
              <EmptyStateCard
                title="No Saved Looks Yet"
                description="Bookmark curated looks from AI Stylist to build your personal seasonal lookbook."
                actionLabel="Generate New Looks"
                onAction={() => {
                  actions.setUiState('default');
                  actions.navigate('occasion-selection');
                }}
              />
            ) : (
              <div className="px-[18px] grid grid-cols-2 gap-3">
                {saved.map((look) => (
                  <button
                    key={look.id}
                    type="button"
                    onClick={() => actions.openOutfit(look.id)}
                    className="rounded-[24px] dd-glass-card p-2 text-left"
                  >
                    <div className="aspect-[3/4] rounded-[18px] overflow-hidden bg-[#ECE9E0]">
                      <DaydreamImage
                        src={look.heroImage}
                        alt={look.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="px-1.5 pt-2.5 pb-1">
                      <p className="text-[10.5px] font-medium text-[#BA2D78]">{look.occasion}</p>
                      <p className="text-[14px] font-normal text-[#18181A] leading-tight mt-0.5 line-clamp-1">
                        {look.title}
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
          <BottomNav activeTab="stylist" actions={actions} />
        </div>
      );
    }
  }
};
