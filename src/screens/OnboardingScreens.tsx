import React, { useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Check,
  Eye,
  EyeOff,
  Layers,
  Lock,
  Mail,
  Palette,
  Sparkles,
  StylistPulseIcon,
  User,
  Wand2,
  WardrobeCubeIcon,
} from '../components/DaydreamIcons';
import { DAYDREAM_MEDIA } from '../data/daydreamData';
import { DaydreamImage } from '../components/DaydreamImage';
import {
  DaydreamActions,
  DaydreamAppState,
  DaydreamMonogram,
  GlassActionBarCTA,
  GlassInlinePill,
  MobileHeader,
  PixelArrowPillCTA,
  SeamlessLoopVideo,
  StickyBottomBar,
  SuccessNotice,
} from '../components/MobilePrimitives';

const STYLE_ARCHETYPES = [
  {
    name: 'Quiet Luxury',
    tag: 'Silk & Cashmere',
    desc: 'Fluid tonal layering',
    Icon: Sparkles,
    tint: 'rgba(218, 91, 150, 0.28)',
  },
  {
    name: 'Architectural Minimal',
    tag: 'Sculpted Wool',
    desc: 'Crisp linear tailoring',
    Icon: WardrobeCubeIcon,
    tint: 'rgba(97, 116, 122, 0.28)',
  },
  {
    name: 'Modern Editorial',
    tag: 'Asymmetric Drape',
    desc: 'Statement outerwear',
    Icon: Layers,
    tint: 'rgba(201, 169, 132, 0.34)',
  },
  {
    name: 'Parisian Effortless',
    tag: 'Belted Trench',
    desc: 'Loafers & soft knits',
    Icon: StylistPulseIcon,
    tint: 'rgba(226, 241, 126, 0.38)',
  },
  {
    name: 'Evening Refined',
    tag: 'Bias-Cut Satin',
    desc: 'Luminous burgundy hues',
    Icon: Wand2,
    tint: 'rgba(186, 45, 120, 0.32)',
  },
  {
    name: 'Off-Duty Tailored',
    tag: 'Fine Merino',
    desc: 'Relaxed wide trousers',
    Icon: Palette,
    tint: 'rgba(169, 125, 82, 0.30)',
  },
];

const COLOR_PALETTE_OPTIONS = [
  { name: 'Warm Ivory', hex: '#F7F4EF', border: '#D8C9B9', glow: 'rgba(232, 218, 194, 0.72)' },
  { name: 'Deep Burgundy', hex: '#8C3548', border: '#8C3548', glow: 'rgba(186, 45, 120, 0.48)' },
  { name: 'Warm Sand', hex: '#D8C9B9', border: '#C7B6A3', glow: 'rgba(211, 180, 146, 0.62)' },
  { name: 'Charcoal', hex: '#252321', border: '#484542', glow: 'rgba(97, 116, 122, 0.45)' },
  { name: 'Oatmeal', hex: '#E4DACD', border: '#C9BCA9', glow: 'rgba(226, 241, 126, 0.48)' },
  { name: 'Espresso', hex: '#4B3931', border: '#6C5348', glow: 'rgba(169, 125, 82, 0.48)' },
  { name: 'Slate Mist', hex: '#7A7D82', border: '#7A7D82', glow: 'rgba(122, 135, 146, 0.48)' },
  { name: 'Champagne', hex: '#EDE2CE', border: '#D4C5AA', glow: 'rgba(235, 215, 165, 0.65)' },
];

const ATELIER_BRANDS = [
  { name: 'Maison Aurelia', origin: 'Paris · Outerwear & Silk' },
  { name: 'Vespera Studio', origin: 'Milan · Tailoring & Slip Dresses' },
  { name: 'L’Atelier Nord', origin: 'Stockholm · Architectural Wool' },
  { name: 'Sable & Co.', origin: 'London · Grade-A Cashmere' },
  { name: 'Kallisto Paris', origin: 'Paris · Leather Footwear & Bags' },
  { name: 'Orchidée Milan', origin: 'Milan · Gabardine & Resort' },
];

const AmbientGlassBackdrop: React.FC = () => (
  <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden z-0">
    <span className="absolute top-[74px] -right-14 w-56 h-56 rounded-full bg-[#E5C5A1]/36 blur-3xl" />
    <span className="absolute top-[38%] -left-14 w-52 h-52 rounded-full bg-[#DA5B96]/20 blur-3xl" />
    <span className="absolute bottom-[14%] right-4 w-48 h-48 rounded-full bg-[#E5C5A1]/32 blur-3xl" />
  </div>
);

const OnboardingProgress: React.FC<{ step: number; total?: number }> = ({ step, total = 6 }) => (
  <div className="relative z-10 px-[18px] pt-2.5 pb-4 animate-dd-stagger">
    <div className="flex items-center justify-between text-[11px] font-normal text-[#706E67] mb-2 tabular-nums">
      <span>Style Profile Calibration</span>
      <span className="font-dot text-[14px] text-[#18181A]">
        0{step} / 0{total}
      </span>
    </div>
    <div className="h-[5px] w-full rounded-full bg-[#18181A]/[0.08] overflow-hidden">
      <div
        className="h-full rounded-full bg-gradient-to-r from-[#61747A] via-[#BA2D78] to-[#E2F17E] transition-all duration-300"
        style={{ width: `${(step / total) * 100}%` }}
      />
    </div>
  </div>
);

const SPLASH_VIDEO_SRC = '/assets/daydream_splash_street.mp4';

export const OnboardingScreens: React.FC<{
  state: DaydreamAppState;
  actions: DaydreamActions;
}> = ({ state, actions }) => {
  const [nameInput, setNameInput] = useState(state.user.name);
  const [emailInput, setEmailInput] = useState(state.user.email);
  const [passwordInput, setPasswordInput] = useState('Atelier2026!');
  const [showPass, setShowPass] = useState(false);
  const [authError, setAuthError] = useState<string | null>(null);
  const [resetSent, setResetSent] = useState(false);

  switch (state.currentScreen) {
    // 1. Splash Screen (Preserved street video & equal 56px action buttons)
    case 'splash':
      return (
        <div className="h-full min-h-full bg-[#09090B] text-white flex flex-col justify-between px-[18px] pt-[52px] pb-[28px] relative overflow-hidden">
          <SeamlessLoopVideo
            src={SPLASH_VIDEO_SRC}
            poster="/assets/daydream_splash_street_poster.jpg"
            ariaLabel="Daydream Paris boutique editorial motion film"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-0 right-0 h-[64px] z-[3] bg-gradient-to-b from-[#09090B]/40 to-transparent"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 right-0 h-[38%] z-[3] bg-gradient-to-t from-[#09090B]/90 via-[#09090B]/52 to-transparent"
          />

          <div className="relative z-10 mt-auto space-y-4">
            <div className="text-center space-y-2 animate-dd-stagger">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white/12 backdrop-blur-md border border-white/15">
                <DaydreamMonogram className="w-4 h-4 text-white" />
                <span className="text-[11px] font-medium tracking-[0.06em] text-white/90">
                  Personal AI Atelier
                </span>
              </div>
              <h1 className="text-[48px] font-semibold leading-[0.98] tracking-[-0.035em] text-white [text-shadow:0_6px_26px_rgba(0,0,0,0.48)]">
                Daydream
              </h1>
              <p className="text-[13px] text-white/80 [text-shadow:0_2px_10px_rgba(0,0,0,0.5)]">
                Curated tailoring, virtual drape &amp; wardrobe intelligence
              </p>
            </div>

            <div className="space-y-2.5 animate-dd-stagger-2">
              <PixelArrowPillCTA
                label="Enter Atelier"
                variant="burgundy"
                onClick={() => actions.navigate('welcome')}
              />
              <button
                type="button"
                onClick={() => actions.navigate('home-dashboard')}
                className="w-full h-[56px] rounded-full bg-white/14 backdrop-blur-xl border border-white/22 px-6 text-[14.5px] font-medium tracking-[-0.01em] text-white shadow-[0_14px_30px_-8px_rgba(0,0,0,0.45),inset_0_1px_1px_rgba(255,255,255,0.28)] hover:bg-white/22 active:scale-[0.98] transition-all"
              >
                Skip to Home Dashboard
              </button>
            </div>
          </div>
        </div>
      );

    // 2. Welcome Screen
    case 'welcome':
      return (
        <div className="relative flex-1 min-h-full bg-pearl-atmosphere text-[#18181A] flex flex-col justify-between overflow-hidden">
          <AmbientGlassBackdrop />

          <div className="relative z-10 px-[18px] pt-4 flex items-center justify-between animate-dd-stagger">
            <div className="flex items-center gap-2.5">
              <span className="dd-lime-underglow dd-icon-orb w-[38px] h-[38px] rounded-full flex items-center justify-center">
                <DaydreamMonogram className="w-[20px] h-[20px] text-[#18181A]" />
              </span>
              <span className="text-[20px] font-light tracking-[-0.03em] text-[#18181A]">
                Daydream
              </span>
            </div>
            <button
              type="button"
              onClick={() => actions.navigate('home-dashboard')}
              className="h-[38px] px-4 rounded-full dd-dock-glass text-[12px] font-medium text-[#18181A] hover:brightness-105 active:scale-95 transition-all"
            >
              Browse Guest
            </button>
          </div>

          <div className="relative z-10 px-[18px] pt-3 animate-dd-stagger-1">
            <div className="rounded-[30px] bg-white/56 backdrop-blur-2xl border border-white/88 p-3 flex gap-2.5 h-[268px] shadow-[0_22px_44px_-18px_rgba(24,24,26,0.16),inset_0_1.5px_2px_rgba(255,255,255,0.94)]">
              <div className="flex-[1.25] min-w-0 h-full rounded-[22px] overflow-hidden bg-[#ECE9E0]">
                <DaydreamImage
                  src={DAYDREAM_MEDIA.trenchLookbook}
                  alt="Parisian trench editorial"
                  className="w-full h-full object-cover object-top"
                />
              </div>
              <div className="flex-1 min-w-0 h-full flex flex-col gap-2.5">
                <div className="flex-1 min-h-0 rounded-[20px] overflow-hidden bg-[#ECE9E0]">
                  <DaydreamImage
                    src={DAYDREAM_MEDIA.burgundySlip}
                    alt="Burgundy silk dress"
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="shrink-0 rounded-[20px] dd-glass-magenta p-3 text-white flex flex-col justify-between">
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-dot text-[12px] text-white/95">
                      DNA 98%
                    </span>
                    <span className="w-6 h-6 rounded-full bg-white/20 border border-white/35 flex items-center justify-center shrink-0">
                      <ArrowUpRight className="w-3.5 h-3.5 text-white" />
                    </span>
                  </div>
                  <p className="text-[11.5px] font-light leading-snug tracking-[-0.015em] mt-1.5">
                    Styled for frame &amp; weather
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative z-10 px-[18px] pt-4 pb-6 space-y-4 animate-dd-stagger-2">
            <div>
              <h1 className="text-[28px] font-light leading-[1.15] tracking-[-0.03em] text-[#18181A] [text-wrap:balance]">
                Dress with <GlassInlinePill label="quiet" />{' '}
                <span className="font-medium tracking-[-0.03em]">
                  certainty,
                </span>{' '}
                every morning.
              </h1>
              <p className="mt-2 text-[13px] leading-relaxed text-[#706E67]">
                Editorial discovery, conversational AI styling, and studio-grade virtual try-on in one sunlit atelier.
              </p>
            </div>

            <div className="space-y-2.5">
              <PixelArrowPillCTA
                label="Join Atelier"
                variant="burgundy"
                onClick={() => actions.navigate('sign-up')}
              />
              <button
                type="button"
                onClick={() => actions.navigate('login')}
                className="w-full h-[56px] rounded-full dd-dock-glass p-[5px] flex items-center justify-between text-[#18181A] text-[14px] font-medium tracking-[-0.01em] hover:brightness-105 active:scale-[0.985] transition-all"
              >
                <span className="dd-lime-underglow dd-icon-orb w-[44px] h-[44px] rounded-full flex items-center justify-center text-[#18181A] shrink-0">
                  <ArrowRight className="w-4 h-4" />
                </span>
                <span className="flex-1 text-center pr-[44px]">Sign In to Existing Account</span>
              </button>
            </div>
          </div>
        </div>
      );

    // 3. Sign Up
    case 'sign-up':
      return (
        <div className="relative flex-1 min-h-full bg-pearl-atmosphere text-[#18181A] flex flex-col justify-between overflow-hidden">
          <AmbientGlassBackdrop />
          <div className="relative z-10">
            <MobileHeader
              title="Create Account"
              onBack={actions.goBack}
              actions={actions}
              state={state}
              showBag={false}
            />
            <div className="px-[18px] pt-4 space-y-5">
              <div className="animate-dd-stagger">
                <h2 className="text-[29px] font-light leading-[1.1] tracking-[-0.03em] text-[#18181A]">
                  Join the Daydream{' '}
                  <span className="font-medium">Atelier</span>
                </h2>
                <p className="mt-1.5 text-[13px] text-[#706E67]">
                  Unlock private styling sessions, virtual try-on, and price alerts.
                </p>
              </div>

              {authError && (
                <div className="rounded-[18px] dd-glass-magenta px-4 py-3 text-[12px] font-medium text-white">
                  {authError}
                </div>
              )}

              {/* True Frosted Liquid-Glass Form Panel */}
              <div className="relative rounded-[30px] bg-white/46 backdrop-blur-2xl border border-white/88 p-4 space-y-4 shadow-[0_24px_48px_-18px_rgba(24,24,26,0.16),inset_0_1.5px_2px_rgba(255,255,255,0.95)] animate-dd-stagger-1">
                <label className="block">
                  <span className="text-[11.5px] font-medium text-[#706E67] pl-1">Full Name</span>
                  <div className="relative mt-1.5 flex items-center h-[50px] rounded-full bg-white/62 backdrop-blur-xl border border-white/90 px-2 shadow-[inset_0_1px_2px_rgba(255,255,255,0.95),0_6px_14px_-8px_rgba(24,24,26,0.1)] focus-within:border-[#BA2D78]/60 transition-all">
                    <span className="dd-lime-underglow dd-icon-orb w-[34px] h-[34px] rounded-full flex items-center justify-center text-[#18181A] shrink-0">
                      <User className="w-4 h-4" />
                    </span>
                    <input
                      type="text"
                      value={nameInput}
                      onChange={(e) => {
                        setNameInput(e.target.value);
                        setAuthError(null);
                      }}
                      placeholder="Clara Vance"
                      className="flex-1 h-full bg-transparent px-3 text-[14px] text-[#18181A] placeholder:text-[#706E67] focus:outline-none"
                    />
                  </div>
                </label>

                <label className="block">
                  <span className="text-[11.5px] font-medium text-[#706E67] pl-1">Email Address</span>
                  <div className="relative mt-1.5 flex items-center h-[50px] rounded-full bg-white/62 backdrop-blur-xl border border-white/90 px-2 shadow-[inset_0_1px_2px_rgba(255,255,255,0.95),0_6px_14px_-8px_rgba(24,24,26,0.1)] focus-within:border-[#BA2D78]/60 transition-all">
                    <span className="dd-lime-underglow dd-icon-orb w-[34px] h-[34px] rounded-full flex items-center justify-center text-[#18181A] shrink-0">
                      <Mail className="w-4 h-4" />
                    </span>
                    <input
                      type="email"
                      value={emailInput}
                      onChange={(e) => {
                        setEmailInput(e.target.value);
                        setAuthError(null);
                      }}
                      placeholder="clara@daydream.atelier"
                      className="flex-1 h-full bg-transparent px-3 text-[14px] text-[#18181A] placeholder:text-[#706E67] focus:outline-none"
                    />
                  </div>
                </label>

                <div className="block">
                  <label
                    htmlFor="signup-password"
                    className="text-[11.5px] font-medium text-[#706E67] pl-1 block"
                  >
                    Password
                  </label>
                  <div className="relative mt-1.5 flex items-center h-[50px] rounded-full bg-white/62 backdrop-blur-xl border border-white/90 px-2 shadow-[inset_0_1px_2px_rgba(255,255,255,0.95),0_6px_14px_-8px_rgba(24,24,26,0.1)] focus-within:border-[#BA2D78]/60 transition-all">
                    <span className="dd-lime-underglow dd-icon-orb w-[34px] h-[34px] rounded-full flex items-center justify-center text-[#18181A] shrink-0">
                      <Lock className="w-4 h-4" />
                    </span>
                    <input
                      id="signup-password"
                      data-keyboard-mode="password"
                      type={showPass ? 'text' : 'password'}
                      value={passwordInput}
                      onChange={(e) => setPasswordInput(e.target.value)}
                      placeholder="Enter password"
                      className="flex-1 h-full bg-transparent px-3 text-[14px] text-[#18181A] placeholder:text-[#706E67] focus:outline-none"
                    />
                    <button
                      type="button"
                      onPointerDown={(e) => e.preventDefault()}
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => setShowPass((v) => !v)}
                      aria-label={showPass ? 'Hide password' : 'Show password'}
                      className="dd-icon-orb w-[34px] h-[34px] rounded-full flex items-center justify-center text-[#18181A] shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#BA2D78]/45 active:scale-95 transition-transform"
                    >
                      {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="relative z-10 px-[18px] pb-7 pt-5 space-y-3 animate-dd-stagger-2">
            <PixelArrowPillCTA
              label="Continue to Calibration"
              variant="burgundy"
              onClick={() => {
                if (!nameInput.trim() || !emailInput.includes('@')) {
                  setAuthError('Please enter your name and a valid email address.');
                  return;
                }
                actions.updateState({
                  user: { ...state.user, name: nameInput.trim(), email: emailInput.trim() },
                });
                actions.navigate('style-preferences');
              }}
            />
            <p className="text-center text-[12px] text-[#706E67]">
              Already a member?{' '}
              <button
                type="button"
                onClick={() => actions.navigate('login')}
                className="font-medium text-[#BA2D78] underline underline-offset-2"
              >
                Sign In
              </button>
            </p>
          </div>
        </div>
      );

    // 4. Login
    case 'login':
      return (
        <div className="relative flex-1 min-h-full bg-pearl-atmosphere text-[#18181A] flex flex-col justify-between overflow-hidden">
          <AmbientGlassBackdrop />
          <div className="relative z-10">
            <MobileHeader
              title="Sign In"
              onBack={actions.goBack}
              actions={actions}
              state={state}
              showBag={false}
            />
            <div className="px-[18px] pt-4 space-y-5">
              <div className="animate-dd-stagger">
                <h2 className="text-[29px] font-light leading-[1.1] tracking-[-0.03em] text-[#18181A]">
                  Welcome back,{' '}
                  <span className="font-medium">Clara.</span>
                </h2>
                <p className="mt-1.5 text-[13px] text-[#706E67]">
                  Your saved wardrobe, try-on archive, and AI stylist await.
                </p>
              </div>

              <div className="rounded-[30px] bg-white/46 backdrop-blur-2xl border border-white/88 p-4 space-y-4 shadow-[0_24px_48px_-18px_rgba(24,24,26,0.16),inset_0_1.5px_2px_rgba(255,255,255,0.95)] animate-dd-stagger-1">
                <label className="block">
                  <span className="text-[11.5px] font-medium text-[#706E67] pl-1">Email Address</span>
                  <div className="relative mt-1.5 flex items-center h-[50px] rounded-full bg-white/62 backdrop-blur-xl border border-white/90 px-2 shadow-[inset_0_1px_2px_rgba(255,255,255,0.95),0_6px_14px_-8px_rgba(24,24,26,0.1)] focus-within:border-[#BA2D78]/60 transition-all">
                    <span className="dd-lime-underglow dd-icon-orb w-[34px] h-[34px] rounded-full flex items-center justify-center text-[#18181A] shrink-0">
                      <Mail className="w-4 h-4" />
                    </span>
                    <input
                      type="email"
                      value={emailInput}
                      onChange={(e) => setEmailInput(e.target.value)}
                      className="flex-1 h-full bg-transparent px-3 text-[14px] text-[#18181A] focus:outline-none"
                    />
                  </div>
                </label>

                <div className="block">
                  <div className="flex items-center justify-between px-1">
                    <label htmlFor="login-password" className="text-[11.5px] font-medium text-[#706E67]">
                      Password
                    </label>
                    <button
                      type="button"
                      onClick={() => actions.navigate('forgot-password')}
                      className="text-[11.5px] font-medium text-[#BA2D78] hover:underline"
                    >
                      Forgot Password?
                    </button>
                  </div>
                  <div className="relative mt-1.5 flex items-center h-[50px] rounded-full bg-white/62 backdrop-blur-xl border border-white/90 px-2 shadow-[inset_0_1px_2px_rgba(255,255,255,0.95),0_6px_14px_-8px_rgba(24,24,26,0.1)] focus-within:border-[#BA2D78]/60 transition-all">
                    <span className="dd-lime-underglow dd-icon-orb w-[34px] h-[34px] rounded-full flex items-center justify-center text-[#18181A] shrink-0">
                      <Lock className="w-4 h-4" />
                    </span>
                    <input
                      id="login-password"
                      data-keyboard-mode="password"
                      type={showPass ? 'text' : 'password'}
                      value={passwordInput}
                      onChange={(e) => {
                        setPasswordInput(e.target.value);
                        setAuthError(null);
                      }}
                      placeholder="Enter password"
                      className="flex-1 h-full bg-transparent px-3 text-[14px] text-[#18181A] placeholder:text-[#706E67] focus:outline-none"
                    />
                    <button
                      type="button"
                      onPointerDown={(e) => e.preventDefault()}
                      onMouseDown={(e) => e.preventDefault()}
                      onClick={() => setShowPass((v) => !v)}
                      aria-label={showPass ? 'Hide password' : 'Show password'}
                      className="dd-icon-orb w-[34px] h-[34px] rounded-full flex items-center justify-center text-[#18181A] shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#BA2D78]/45 active:scale-95 transition-transform"
                    >
                      {showPass ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                </div>
              </div>

              {authError && (
                <div className="rounded-[18px] dd-glass-magenta px-4 py-3 text-[12px] font-medium text-white">
                  {authError}
                </div>
              )}
            </div>
          </div>

          <div className="relative z-10 px-[18px] pb-7 pt-5 space-y-2.5 animate-dd-stagger-2">
            <PixelArrowPillCTA
              label="Sign In"
              variant="burgundy"
              onClick={() => {
                if (!emailInput.includes('@') || !passwordInput.trim()) {
                  setAuthError('Enter your registered email and password to sign in.');
                  return;
                }
                setAuthError(null);
                actions.showToast('Signed in to Daydream Atelier');
                actions.navigate('home-dashboard');
              }}
            />
            <button
              type="button"
              onClick={() => actions.navigate('sign-up')}
              className="w-full h-[42px] text-[12px] font-normal text-[#706E67] hover:text-[#18181A]"
            >
              New to Daydream? Create an account
            </button>
          </div>
        </div>
      );

    // 5. Forgot Password
    case 'forgot-password':
      return (
        <div className="relative flex-1 min-h-full bg-pearl-atmosphere text-[#18181A] flex flex-col justify-between overflow-hidden">
          <AmbientGlassBackdrop />
          <div className="relative z-10">
            <MobileHeader
              title="Reset Password"
              onBack={actions.goBack}
              actions={actions}
              state={state}
              showBag={false}
            />
            <div className="px-[18px] pt-4 space-y-5">
              <div className="animate-dd-stagger">
                <h2 className="text-[29px] font-light leading-[1.1] tracking-[-0.03em] text-[#18181A]">
                  Recover{' '}
                  <span className="font-medium">access</span>
                </h2>
                <p className="mt-1.5 text-[13px] leading-relaxed text-[#706E67]">
                  Enter the email linked to your Daydream membership and we will dispatch a private reset link.
                </p>
              </div>

              <div className="rounded-[28px] bg-white/46 backdrop-blur-2xl border border-white/88 p-4 shadow-[0_24px_48px_-18px_rgba(24,24,26,0.16),inset_0_1.5px_2px_rgba(255,255,255,0.95)] animate-dd-stagger-1">
                <label className="block">
                  <span className="text-[11.5px] font-medium text-[#706E67] pl-1">Email Address</span>
                  <div className="relative mt-1.5 flex items-center h-[50px] rounded-full bg-white/62 backdrop-blur-xl border border-white/90 px-2 shadow-[inset_0_1px_2px_rgba(255,255,255,0.95)] focus-within:border-[#BA2D78]/60 transition-all">
                    <span className="dd-lime-underglow dd-icon-orb w-[34px] h-[34px] rounded-full flex items-center justify-center text-[#18181A] shrink-0">
                      <Mail className="w-4 h-4" />
                    </span>
                    <input
                      type="email"
                      value={emailInput}
                      onChange={(e) => setEmailInput(e.target.value)}
                      className="flex-1 h-full bg-transparent px-3 text-[14px] text-[#18181A] focus:outline-none"
                    />
                  </div>
                </label>
              </div>

              {resetSent && (
                <SuccessNotice
                  title="Reset Link Dispatched"
                  subtitle={`Check ${emailInput} for your secure one-tap sign-in link.`}
                />
              )}
            </div>
          </div>

          <div className="relative z-10 px-[18px] pb-7 space-y-2.5 animate-dd-stagger-2">
            <PixelArrowPillCTA
              label={resetSent ? 'Resend Link' : 'Send Recovery Link'}
              variant="burgundy"
              onClick={() => {
                if (!emailInput.includes('@')) {
                  actions.showToast('Please enter a valid email address');
                  return;
                }
                setResetSent(true);
                actions.showToast('Recovery email sent');
              }}
            />
            <button
              type="button"
              onClick={() => actions.navigate('login')}
              className="w-full h-[42px] text-[13px] font-normal text-[#706E67] hover:text-[#18181A]"
            >
              Return to Sign In
            </button>
          </div>
        </div>
      );

    // 6. Style Preferences (Redesigned Luxury Editorial 2-Col Bento Glass Moodboard)
    case 'style-preferences': {
      const toggleArchetype = (arch: string) => {
        const exists = state.stylePrefs.archetypes.includes(arch);
        const next = exists
          ? state.stylePrefs.archetypes.filter((a) => a !== arch)
          : [...state.stylePrefs.archetypes, arch];
        actions.updateState({
          stylePrefs: { ...state.stylePrefs, archetypes: next.length ? next : [arch] },
        });
      };

      return (
        <div className="relative flex-1 min-h-full bg-pearl-atmosphere text-[#18181A] flex flex-col overflow-hidden">
          <AmbientGlassBackdrop />
          <MobileHeader
            title="Style Aesthetic"
            onBack={actions.goBack}
            actions={actions}
            state={state}
            showBag={false}
          />
          <OnboardingProgress step={1} />
          <div className="relative z-10 px-[18px] pb-6 flex-1 space-y-4">
            <div className="animate-dd-stagger">
              <h2 className="text-[26px] font-light leading-[1.12] tracking-[-0.025em] text-[#18181A]">
                Which silhouettes resonate with{' '}
                <span className="font-medium">you?</span>
              </h2>
              <p className="mt-1 text-[13px] text-[#706E67]">
                Select two or more aesthetics to guide Daydream’s editorial feed.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 animate-dd-stagger-1">
              {STYLE_ARCHETYPES.map((item) => {
                const selected = state.stylePrefs.archetypes.includes(item.name);
                const IconComp = item.Icon;
                return (
                  <button
                    key={item.name}
                    type="button"
                    onClick={() => toggleArchetype(item.name)}
                    className={`relative overflow-hidden rounded-[26px] p-3.5 text-left min-h-[138px] flex flex-col justify-between transition-all active:scale-[0.98] ${
                      selected
                        ? 'dd-glass-magenta text-white shadow-[0_18px_36px_-14px_rgba(186,45,120,0.45)]'
                        : 'bg-white/52 backdrop-blur-2xl border border-white/88 text-[#18181A] shadow-[0_14px_28px_-16px_rgba(24,24,26,0.14),inset_0_1.5px_2px_rgba(255,255,255,0.94)]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-4 -bottom-4 w-24 h-24 rounded-full blur-xl"
                      style={{
                        background: selected
                          ? 'radial-gradient(circle, rgba(226,241,126,0.34) 0%, transparent 72%)'
                          : `radial-gradient(circle, ${item.tint} 0%, transparent 72%)`,
                      }}
                    />

                    <div className="relative z-10 flex items-center justify-between gap-2">
                      <span
                        className={`dd-lime-underglow w-[38px] h-[38px] rounded-full flex items-center justify-center shrink-0 ${
                          selected
                            ? 'dd-icon-orb-obsidian text-white'
                            : 'dd-icon-orb text-[#141416]'
                        }`}
                      >
                        <IconComp className="w-[18px] h-[18px]" />
                      </span>

                      <span
                        className={`w-6 h-6 rounded-full flex items-center justify-center transition-all ${
                          selected
                            ? 'dd-pill-lime text-[#18181A]'
                            : 'bg-[#18181A]/[0.06] text-transparent'
                        }`}
                      >
                        <Check className="w-3.5 h-3.5" />
                      </span>
                    </div>

                    <div className="relative z-10 pt-3">
                      <p
                        className={`text-[10px] font-medium tracking-[0.04em] uppercase ${
                          selected ? 'text-[#E2F17E]' : 'text-[#BA2D78]'
                        }`}
                      >
                        {item.tag}
                      </p>
                      <p
                        className={`font-editorial text-[16.5px] font-medium tracking-[-0.02em] leading-snug mt-0.5 ${
                          selected ? 'text-white' : 'text-[#18181A]'
                        }`}
                      >
                        {item.name}
                      </p>
                      <p
                        className={`text-[11px] leading-snug mt-1 ${
                          selected ? 'text-white/82' : 'text-[#706E67]'
                        }`}
                      >
                        {item.desc}
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <StickyBottomBar>
            <GlassActionBarCTA
              label={`Continue (${state.stylePrefs.archetypes.length} selected)`}
              onClick={() => actions.navigate('favorite-colors')}
            />
          </StickyBottomBar>
        </div>
      );
    }

    // 7. Favorite Colors (True Frosted Glass Swatch Tiles with Luminous Refraction)
    case 'favorite-colors': {
      const toggleColor = (color: string) => {
        const exists = state.stylePrefs.colors.includes(color);
        const next = exists
          ? state.stylePrefs.colors.filter((c) => c !== color)
          : [...state.stylePrefs.colors, color];
        actions.updateState({
          stylePrefs: { ...state.stylePrefs, colors: next.length ? next : [color] },
        });
      };

      return (
        <div className="relative flex-1 min-h-full bg-pearl-atmosphere text-[#18181A] flex flex-col overflow-hidden">
          <AmbientGlassBackdrop />
          <MobileHeader
            title="Tonal Palette"
            onBack={actions.goBack}
            actions={actions}
            state={state}
            showBag={false}
          />
          <OnboardingProgress step={2} />
          <div className="relative z-10 px-[18px] pb-6 flex-1 space-y-4">
            <div className="animate-dd-stagger">
              <h2 className="text-[26px] font-light leading-[1.12] tracking-[-0.025em] text-[#18181A]">
                Your signature{' '}
                <span className="font-medium">color story</span>
              </h2>
              <p className="mt-1 text-[13px] text-[#706E67]">
                Choose tones you reach for most across coats, knitwear, and evening pieces.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-3 animate-dd-stagger-1">
              {COLOR_PALETTE_OPTIONS.map((swatch) => {
                const active = state.stylePrefs.colors.includes(swatch.name);
                return (
                  <button
                    key={swatch.name}
                    type="button"
                    onClick={() => toggleColor(swatch.name)}
                    className={`relative overflow-hidden rounded-[24px] p-3.5 text-left flex flex-col justify-between min-h-[104px] transition-all active:scale-[0.98] ${
                      active
                        ? 'bg-[#18181A]/88 backdrop-blur-2xl border border-white/25 text-white shadow-[0_18px_34px_-14px_rgba(24,24,26,0.45),inset_0_1px_1.5px_rgba(255,255,255,0.2)]'
                        : 'bg-white/50 backdrop-blur-2xl border border-white/90 text-[#18181A] shadow-[0_14px_28px_-16px_rgba(24,24,26,0.14),inset_0_1.5px_2px_rgba(255,255,255,0.95)]'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute -right-3 -bottom-4 w-24 h-24 rounded-full blur-xl"
                      style={{ background: `radial-gradient(circle, ${swatch.glow} 0%, transparent 72%)` }}
                    />

                    <div className="relative z-10 flex items-center justify-between">
                      <span
                        className="w-9 h-9 rounded-full shrink-0 border shadow-[inset_0_2px_3px_rgba(255,255,255,0.6),0_6px_14px_-4px_rgba(0,0,0,0.22)]"
                        style={{ backgroundColor: swatch.hex, borderColor: swatch.border }}
                      />
                      <span
                        className={`w-6 h-6 rounded-full flex items-center justify-center transition-all ${
                          active
                            ? 'dd-lime-underglow dd-pill-lime text-[#18181A]'
                            : 'bg-[#18181A]/[0.06] text-transparent'
                        }`}
                      >
                        <Check className="w-3.5 h-3.5" />
                      </span>
                    </div>

                    <div className="relative z-10 pt-2.5 flex items-center justify-between gap-1">
                      <span
                        className={`text-[13.5px] font-normal leading-tight ${
                          active ? 'text-white' : 'text-[#18181A]'
                        }`}
                      >
                        {swatch.name}
                      </span>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          <StickyBottomBar>
            <GlassActionBarCTA
              label="Continue to Ateliers"
              onClick={() => actions.navigate('favorite-brands')}
            />
          </StickyBottomBar>
        </div>
      );
    }

    // 8. Favorite Brands
    case 'favorite-brands': {
      const toggleBrand = (brand: string) => {
        const exists = state.stylePrefs.brands.includes(brand);
        const next = exists
          ? state.stylePrefs.brands.filter((b) => b !== brand)
          : [...state.stylePrefs.brands, brand];
        actions.updateState({
          stylePrefs: { ...state.stylePrefs, brands: next.length ? next : [brand] },
        });
      };

      return (
        <div className="relative flex-1 min-h-full bg-pearl-atmosphere text-[#18181A] flex flex-col overflow-hidden">
          <AmbientGlassBackdrop />
          <MobileHeader
            title="Favorite Ateliers"
            onBack={actions.goBack}
            actions={actions}
            state={state}
            showBag={false}
          />
          <OnboardingProgress step={3} />
          <div className="relative z-10 px-[18px] pb-6 flex-1 space-y-4">
            <div className="animate-dd-stagger">
              <h2 className="text-[26px] font-light leading-[1.12] tracking-[-0.025em] text-[#18181A]">
                Houses you{' '}
                <span className="font-medium">admire</span>
              </h2>
              <p className="mt-1 text-[13px] text-[#706E67]">
                We prioritize private drops and restocks from your followed designers.
              </p>
            </div>

            <div className="space-y-2.5 animate-dd-stagger-1">
              {ATELIER_BRANDS.map((b) => {
                const active = state.stylePrefs.brands.includes(b.name);
                return (
                  <button
                    key={b.name}
                    type="button"
                    onClick={() => toggleBrand(b.name)}
                    className={`w-full rounded-[24px] px-4 py-3.5 flex items-center justify-between transition-all active:scale-[0.985] ${
                      active
                        ? 'dd-glass-magenta text-white'
                        : 'bg-white/50 backdrop-blur-2xl border border-white/88 text-[#18181A] shadow-[0_12px_26px_-16px_rgba(24,24,26,0.14),inset_0_1.5px_2px_rgba(255,255,255,0.95)]'
                    }`}
                  >
                    <div className="text-left">
                      <p className={`font-editorial text-[16.5px] font-medium tracking-[-0.02em] leading-tight ${active ? 'text-white' : 'text-[#18181A]'}`}>
                        {b.name}
                      </p>
                      <p className={`text-[11.5px] mt-1 ${active ? 'text-white/80' : 'text-[#706E67]'}`}>
                        {b.origin}
                      </p>
                    </div>
                    <span
                      className={`px-3.5 py-1.5 rounded-full text-[11.5px] font-medium transition-colors ${
                        active
                          ? 'dd-lime-underglow dd-pill-lime text-[#18181A]'
                          : 'dd-icon-orb text-[#18181A]'
                      }`}
                    >
                      {active ? 'Following' : 'Follow'}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <StickyBottomBar>
            <GlassActionBarCTA
              label="Continue to Size & Fit"
              onClick={() => actions.navigate('size-fit')}
            />
          </StickyBottomBar>
        </div>
      );
    }

    // 9. Size & Fit Preferences
    case 'size-fit':
      return (
        <div className="relative flex-1 min-h-full bg-pearl-atmosphere text-[#18181A] flex flex-col overflow-hidden">
          <AmbientGlassBackdrop />
          <MobileHeader
            title="Size & Fit"
            onBack={actions.goBack}
            actions={actions}
            state={state}
            showBag={false}
          />
          <OnboardingProgress step={4} />
          <div className="relative z-10 px-[18px] pb-6 flex-1 space-y-4">
            <div className="animate-dd-stagger">
              <h2 className="text-[26px] font-light leading-[1.12] tracking-[-0.025em] text-[#18181A]">
                Tailoring{' '}
                <span className="font-medium">calibration</span>
              </h2>
              <p className="mt-1 text-[13px] text-[#706E67]">
                Used by AI Stylist &amp; Virtual Try-On for accurate proportion predictions.
              </p>
            </div>

            <div className="rounded-[30px] bg-white/48 backdrop-blur-2xl border border-white/88 p-4 space-y-4 shadow-[0_24px_48px_-18px_rgba(24,24,26,0.16),inset_0_1.5px_2px_rgba(255,255,255,0.95)] animate-dd-stagger-1">
              <div>
                <p className="text-[12px] font-medium text-[#706E67] mb-2.5">Tops &amp; Outerwear</p>
                <div className="grid grid-cols-5 gap-2">
                  {['XS', 'S', 'M', 'L', 'XL'].map((sz) => {
                    const active = state.stylePrefs.topSize === sz;
                    return (
                      <button
                        key={sz}
                        type="button"
                        onClick={() =>
                          actions.updateState({ stylePrefs: { ...state.stylePrefs, topSize: sz } })
                        }
                        className={`h-[44px] rounded-full font-dot text-[14px] transition-all ${
                          active
                            ? 'dd-lime-underglow dd-icon-orb-obsidian text-white'
                            : 'dd-icon-orb text-[#18181A]'
                        }`}
                      >
                        {sz}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="text-[12px] font-medium text-[#706E67] mb-2.5">Trousers &amp; Skirts</p>
                <div className="grid grid-cols-5 gap-2">
                  {['24', '26', '28', '30', '32'].map((sz) => {
                    const active = state.stylePrefs.bottomSize === sz;
                    return (
                      <button
                        key={sz}
                        type="button"
                        onClick={() =>
                          actions.updateState({ stylePrefs: { ...state.stylePrefs, bottomSize: sz } })
                        }
                        className={`h-[44px] rounded-full font-dot text-[15px] transition-all ${
                          active
                            ? 'dd-lime-underglow dd-icon-orb-obsidian text-white'
                            : 'dd-icon-orb text-[#18181A]'
                        }`}
                      >
                        {sz}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="text-[12px] font-medium text-[#706E67] mb-2.5">Footwear (EU)</p>
                <div className="grid grid-cols-5 gap-2">
                  {['36', '37', '38', '39', '40'].map((sz) => {
                    const active = state.stylePrefs.shoeSize === sz;
                    return (
                      <button
                        key={sz}
                        type="button"
                        onClick={() =>
                          actions.updateState({ stylePrefs: { ...state.stylePrefs, shoeSize: sz } })
                        }
                        className={`h-[44px] rounded-full font-dot text-[15px] transition-all ${
                          active
                            ? 'dd-lime-underglow dd-icon-orb-obsidian text-white'
                            : 'dd-icon-orb text-[#18181A]'
                        }`}
                      >
                        {sz}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <p className="text-[12px] font-medium text-[#706E67] mb-2.5">Preferred Drape</p>
                <div className="grid grid-cols-3 gap-2">
                  {(['Tailored', 'Relaxed', 'Sculpted'] as const).map((fit) => {
                    const active = state.stylePrefs.fitPreference === fit;
                    return (
                      <button
                        key={fit}
                        type="button"
                        onClick={() =>
                          actions.updateState({
                            stylePrefs: { ...state.stylePrefs, fitPreference: fit },
                          })
                        }
                        className={`h-[44px] rounded-full text-[12.5px] font-medium transition-all ${
                          active
                            ? 'dd-glass-magenta text-white'
                            : 'dd-icon-orb text-[#18181A]'
                        }`}
                      >
                        {fit}
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>

          <StickyBottomBar>
            <GlassActionBarCTA
              label="Continue to Investment"
              onClick={() => actions.navigate('budget-preferences')}
            />
          </StickyBottomBar>
        </div>
      );

    // 10. Budget Preferences
    case 'budget-preferences': {
      const tiers = [
        { label: 'Accessible Atelier', min: 180, max: 450, desc: 'Fine knitwear, shirts & essentials' },
        { label: 'Contemporary Luxury', min: 350, max: 950, desc: 'Tailoring, silk slips & calfskin loafers' },
        { label: 'Collector Runways', min: 800, max: 2400, desc: 'Full-length silk coats & archival pieces' },
      ];
      return (
        <div className="relative flex-1 min-h-full bg-pearl-atmosphere text-[#18181A] flex flex-col overflow-hidden">
          <AmbientGlassBackdrop />
          <MobileHeader
            title="Investment Tier"
            onBack={actions.goBack}
            actions={actions}
            state={state}
            showBag={false}
          />
          <OnboardingProgress step={5} />
          <div className="relative z-10 px-[18px] pb-6 flex-1 space-y-4">
            <div className="animate-dd-stagger">
              <h2 className="text-[26px] font-light leading-[1.12] tracking-[-0.025em] text-[#18181A]">
                Curate within your{' '}
                <span className="font-medium">range</span>
              </h2>
              <p className="mt-1 text-[13px] text-[#706E67]">
                Adjust your comfortable investment per piece. You can change this anytime.
              </p>
            </div>

            <div className="rounded-[28px] dd-glass-earth p-5 space-y-3 text-white animate-dd-stagger-1">
              <div className="flex items-baseline justify-between">
                <span className="text-[12px] font-normal text-white/80">Per-Garment Ceiling</span>
                <span className="font-dot text-[30px] leading-none text-white">
                  ${state.stylePrefs.budgetMax}
                </span>
              </div>
              <input
                type="range"
                min={250}
                max={2000}
                step={50}
                value={state.stylePrefs.budgetMax}
                onChange={(e) =>
                  actions.updateState({
                    stylePrefs: { ...state.stylePrefs, budgetMax: Number(e.target.value) },
                  })
                }
                className="w-full accent-[#E2F17E]"
              />
              <div className="flex justify-between font-dot text-[11px] text-white/75">
                <span>$250</span>
                <span>$1,100</span>
                <span>$2,000+</span>
              </div>
            </div>

            <div className="space-y-2.5 animate-dd-stagger-2">
              {tiers.map((tier) => {
                const active = state.stylePrefs.budgetMax === tier.max;
                return (
                  <button
                    key={tier.label}
                    type="button"
                    onClick={() =>
                      actions.updateState({
                        stylePrefs: { ...state.stylePrefs, budgetMin: tier.min, budgetMax: tier.max },
                      })
                    }
                    className={`w-full rounded-[24px] p-4 text-left flex items-center justify-between transition-all ${
                      active
                        ? 'dd-glass-magenta text-white'
                        : 'bg-white/50 backdrop-blur-2xl border border-white/88 text-[#18181A] shadow-[0_12px_26px_-16px_rgba(24,24,26,0.14),inset_0_1.5px_2px_rgba(255,255,255,0.95)]'
                    }`}
                  >
                    <div>
                      <p className={`font-editorial text-[15.5px] font-medium tracking-[-0.02em] leading-tight ${active ? 'text-white' : 'text-[#18181A]'}`}>
                        {tier.label}
                      </p>
                      <p className={`text-[12px] mt-1 ${active ? 'text-white/80' : 'text-[#706E67]'}`}>
                        {tier.desc}
                      </p>
                    </div>
                    <span
                      className={`font-dot text-[13px] shrink-0 ml-3 ${
                        active ? 'text-[#E2F17E]' : 'text-[#18181A]'
                      }`}
                    >
                      ${tier.min}-${tier.max}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          <StickyBottomBar>
            <GlassActionBarCTA
              label="Review Style Summary"
              onClick={() => actions.navigate('onboarding-summary')}
            />
          </StickyBottomBar>
        </div>
      );
    }

    // 11. Onboarding Summary
    case 'onboarding-summary':
    default:
      return (
        <div className="relative flex-1 min-h-full bg-pearl-atmosphere text-[#18181A] flex flex-col overflow-hidden">
          <AmbientGlassBackdrop />
          <MobileHeader
            title="Your Style DNA"
            onBack={actions.goBack}
            actions={actions}
            state={state}
            showBag={false}
          />
          <OnboardingProgress step={6} />
          <div className="relative z-10 px-[18px] pb-6 flex-1 space-y-4">
            <div className="rounded-[28px] dd-glass-magenta text-white p-5 space-y-2.5 animate-dd-stagger">
              <div className="flex items-center gap-2 text-[11px] font-normal text-white/85">
                <span className="dd-lime-underglow dd-icon-orb-obsidian w-6 h-6 rounded-full flex items-center justify-center text-[#E2F17E]">
                  <Sparkles className="w-3.5 h-3.5" />
                </span>
                <span>Personal Atelier Ready</span>
              </div>
              <h2 className="text-[26px] font-light leading-tight tracking-[-0.025em]">
                {state.user.name}’s{' '}
                <span className="font-medium">Signature Edit</span>
              </h2>
              <p className="text-[12.5px] text-white/85">
                {state.stylePrefs.archetypes.join(' · ')}
              </p>
            </div>

            <div className="rounded-[28px] bg-white/50 backdrop-blur-2xl border border-white/88 divide-y divide-[#18181A]/[0.08] shadow-[0_20px_42px_-16px_rgba(24,24,26,0.14),inset_0_1.5px_2px_rgba(255,255,255,0.95)] animate-dd-stagger-1">
              <div className="p-4 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-[11px] font-normal text-[#706E67]">Color Story</p>
                  <p className="text-[13px] font-medium text-[#18181A] mt-0.5 truncate">
                    {state.stylePrefs.colors.join(', ')}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => actions.navigate('favorite-colors')}
                  className="text-[12px] font-medium text-[#BA2D78] shrink-0"
                >
                  Edit
                </button>
              </div>
              <div className="p-4 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-[11px] font-normal text-[#706E67]">Followed Houses</p>
                  <p className="text-[13px] font-medium text-[#18181A] mt-0.5 truncate">
                    {state.stylePrefs.brands.join(', ')}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => actions.navigate('favorite-brands')}
                  className="text-[12px] font-medium text-[#BA2D78] shrink-0"
                >
                  Edit
                </button>
              </div>
              <div className="p-4 flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-[11px] font-normal text-[#706E67]">Tailoring &amp; Sizing</p>
                  <p className="text-[13px] font-medium text-[#18181A] mt-0.5 tabular-nums">
                    Top {state.stylePrefs.topSize} · Bottom {state.stylePrefs.bottomSize} · Shoe EU{' '}
                    {state.stylePrefs.shoeSize} ({state.stylePrefs.fitPreference})
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => actions.navigate('size-fit')}
                  className="text-[12px] font-medium text-[#BA2D78] shrink-0"
                >
                  Edit
                </button>
              </div>
              <div className="p-4 flex items-center justify-between gap-2">
                <div>
                  <p className="text-[11px] font-normal text-[#706E67]">Investment Ceiling</p>
                  <p className="font-dot text-[16px] text-[#18181A] mt-0.5">
                    Up to ${state.stylePrefs.budgetMax}
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => actions.navigate('budget-preferences')}
                  className="text-[12px] font-medium text-[#BA2D78] shrink-0"
                >
                  Edit
                </button>
              </div>
            </div>
          </div>

          <StickyBottomBar>
            <PixelArrowPillCTA
              label="Launch Home Atelier"
              variant="burgundy"
              onClick={() => {
                actions.showToast('Welcome to Daydream, Clara');
                actions.navigate('home-dashboard');
              }}
            />
          </StickyBottomBar>
        </div>
      );
  }
};
