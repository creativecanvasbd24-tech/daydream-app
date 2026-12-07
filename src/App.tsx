import React, { useEffect, useMemo, useRef, useState } from 'react';
import {
  ChevronRight,
  Layers,
  Palette,
  RotateCcw,
  Search,
} from './components/DaydreamIcons';
import {
  CURATED_OUTFITS,
  DAYDREAM_MEDIA,
  INITIAL_AGENT_RULES,
  INITIAL_ALERTS,
  INITIAL_CHAT_MESSAGES,
  INITIAL_EVENTS,
  INITIAL_NOTIFICATIONS,
  INITIAL_ORDERS,
  INITIAL_TRYON_HISTORY,
  INITIAL_WARDROBE,
  PRODUCTS,
  SCREENS_INDEX,
} from './data/daydreamData';
import {
  DaydreamActions,
  DaydreamAppState,
} from './components/MobilePrimitives';
import { MobileSoftKeyboard, SoftKeyboardMode } from './components/MobileSoftKeyboard';
import { OnboardingScreens } from './screens/OnboardingScreens';
import { HomeDiscoveryScreens } from './screens/HomeDiscoveryScreens';
import { AiStylistScreens } from './screens/AiStylistScreens';
import { VirtualTryOnScreens } from './screens/VirtualTryOnScreens';
import { WardrobePlannerScreens } from './screens/WardrobePlannerScreens';
import { ShoppingCheckoutScreens } from './screens/ShoppingCheckoutScreens';
import { AgentProfileScreens } from './screens/AgentProfileScreens';
import { ScreenGroup, ScreenId, UiViewState } from './types/daydream';

const SCREEN_GROUPS: ScreenGroup[] = [
  'Onboarding',
  'Home & Discovery',
  'AI Stylist',
  'Virtual Try-On',
  'Wardrobe',
  'Outfit Planner',
  'Shopping & Checkout',
  'Agent & Profile',
];

const INITIAL_STATE: DaydreamAppState = {
  currentScreen: 'splash',
  uiState: 'default',
  user: {
    name: 'Clara Vance',
    handle: '@claravance',
    email: 'clara@daydream.atelier',
    city: 'Paris · 14°C',
    height: '173 cm / 5′8″',
    membershipTier: 'Atelier Privé Member',
    avatar: DAYDREAM_MEDIA.hero,
  },
  stylePrefs: {
    archetypes: ['Quiet Luxury', 'Architectural Minimal'],
    colors: ['Warm Ivory', 'Deep Burgundy', 'Warm Sand', 'Charcoal'],
    brands: ['Maison Aurelia', 'Vespera Studio', 'Kallisto Paris'],
    topSize: 'S',
    bottomSize: '26',
    shoeSize: '38',
    fitPreference: 'Tailored',
    budgetMin: 350,
    budgetMax: 950,
  },
  selectedProductId: PRODUCTS[0].id,
  selectedOutfitId: CURATED_OUTFITS[0].id,
  selectedWardrobeId: INITIAL_WARDROBE[0].id,
  selectedEventId: INITIAL_EVENTS[0].id,
  selectedOrderId: INITIAL_ORDERS[0].id,
  customSlot: 'Outerwear',
  searchQuery: '',
  selectedCategory: 'All',
  selectedCollection: 'All',
  sortBy: 'recommended',
  filterMaxPrice: 1400,
  filterColor: 'All',
  filterSize: 'All',
  wishlistIds: ['prod-ivory-coat', 'prod-burgundy-slip', 'prod-burgundy-loafers'],
  bag: [
    { productId: 'prod-ivory-coat', size: 'S', quantity: 1 },
    { productId: 'prod-burgundy-loafers', size: '38', quantity: 1 },
  ],
  promoCode: '',
  selectedAddressId: 'addr-1',
  selectedDeliveryId: 'del-express',
  selectedPaymentId: 'pay-apple',
  outfits: CURATED_OUTFITS,
  wardrobe: INITIAL_WARDROBE,
  events: INITIAL_EVENTS,
  orders: INITIAL_ORDERS,
  alerts: INITIAL_ALERTS,
  notifications: INITIAL_NOTIFICATIONS,
  tryOnHistory: INITIAL_TRYON_HISTORY,
  activeTryOnId: INITIAL_TRYON_HISTORY[0].id,
  tryOnPhoto: DAYDREAM_MEDIA.tryonBase,
  tryOnGarmentId: 'prod-burgundy-slip',
  agentRules: INITIAL_AGENT_RULES,
  chatMessages: INITIAL_CHAT_MESSAGES,
  selectedOccasion: 'Gallery Opening',
  outfitClimate: 'Crisp 12°C',
  outfitStructure: 'Fluid Ivory Drape (Silk Coats & Slips)',
};

export default function App() {
  const [state, setState] = useState<DaydreamAppState>(INITIAL_STATE);
  const [history, setHistory] = useState<ScreenId[]>([]);
  const [toast, setToast] = useState<string | null>(null);
  const [studioTab, setStudioTab] = useState<'flows' | 'design'>('flows');
  const [activeGroup, setActiveGroup] = useState<ScreenGroup | 'All'>('All');
  const [screenSearch, setScreenSearch] = useState('');
  const [mobileDirectoryOpen, setMobileDirectoryOpen] = useState(false);
  const [deviceScale, setDeviceScale] = useState(1);
  const [transitionKind, setTransitionKind] = useState<
    'none' | 'radial-wipe' | 'card-expand' | 'slide-forward' | 'slide-back'
  >('none');
  const [transitionSeq, setTransitionSeq] = useState(0);
  const [keyboardOpen, setKeyboardOpen] = useState(false);
  const [keyboardMode, setKeyboardMode] = useState<SoftKeyboardMode>('text');
  const [keyboardLabel, setKeyboardLabel] = useState<string | undefined>(undefined);
  const viewportScrollRef = useRef<HTMLDivElement | null>(null);
  const activeInputRef = useRef<HTMLInputElement | HTMLTextAreaElement | null>(null);
  const blurTimerRef = useRef<number | null>(null);

  useEffect(() => {
    setKeyboardOpen(false);
    activeInputRef.current = null;
    if (viewportScrollRef.current) {
      viewportScrollRef.current.scrollTop = 0;
    }
  }, [state.currentScreen]);

  const setNativeInputValue = (el: HTMLInputElement | HTMLTextAreaElement, value: string) => {
    const proto =
      el instanceof HTMLTextAreaElement
        ? HTMLTextAreaElement.prototype
        : HTMLInputElement.prototype;
    const descriptor = Object.getOwnPropertyDescriptor(proto, 'value');
    if (descriptor?.set) {
      descriptor.set.call(el, value);
      el.dispatchEvent(new Event('input', { bubbles: true }));
    }
  };

  const handleSoftKeyPress = (text: string) => {
    const el = activeInputRef.current;
    if (!el || !document.contains(el)) return;
    let nextValue = el.value + text;
    let nextCaret: number | null = null;
    try {
      const start = el.selectionStart;
      const end = el.selectionEnd;
      if (typeof start === 'number' && typeof end === 'number') {
        nextValue = el.value.slice(0, start) + text + el.value.slice(end);
        nextCaret = start + text.length;
      }
    } catch {
      // email inputs do not expose selectionStart in Chromium
    }
    setNativeInputValue(el, nextValue);
    if (nextCaret !== null) {
      try {
        el.setSelectionRange(nextCaret, nextCaret);
      } catch {
        // ignore if unsupported
      }
    }
  };

  const handleSoftBackspace = () => {
    const el = activeInputRef.current;
    if (!el || !document.contains(el)) return;
    let nextValue = el.value.slice(0, -1);
    let nextCaret: number | null = null;
    try {
      const start = el.selectionStart;
      const end = el.selectionEnd;
      if (typeof start === 'number' && typeof end === 'number') {
        if (end > start) {
          nextValue = el.value.slice(0, start) + el.value.slice(end);
          nextCaret = start;
        } else if (start > 0) {
          nextValue = el.value.slice(0, start - 1) + el.value.slice(end);
          nextCaret = start - 1;
        } else {
          return;
        }
      }
    } catch {
      // fallback for email inputs
    }
    setNativeInputValue(el, nextValue);
    if (nextCaret !== null) {
      try {
        el.setSelectionRange(nextCaret, nextCaret);
      } catch {
        // ignore
      }
    }
  };

  const handleDismissKeyboard = () => {
    activeInputRef.current?.blur();
    activeInputRef.current = null;
    setKeyboardOpen(false);
  };

  const handleViewportFocusCapture = (e: React.FocusEvent<HTMLDivElement>) => {
    const target = e.target;
    if (!(target instanceof HTMLInputElement || target instanceof HTMLTextAreaElement)) {
      return;
    }
    if (target instanceof HTMLInputElement) {
      const ignored = ['range', 'checkbox', 'radio', 'file', 'button', 'submit', 'reset', 'color', 'hidden'];
      if (ignored.includes(target.type) || target.readOnly || target.disabled) return;
    } else if (target.readOnly || target.disabled) {
      return;
    }

    if (blurTimerRef.current) {
      window.clearTimeout(blurTimerRef.current);
      blurTimerRef.current = null;
    }

    activeInputRef.current = target;
    const dataMode = target.dataset.keyboardMode;
    const mode: SoftKeyboardMode =
      dataMode === 'password' || (target instanceof HTMLInputElement && target.type === 'password')
        ? 'password'
        : target instanceof HTMLInputElement && target.type === 'email'
          ? 'email'
          : 'text';
    setKeyboardMode(mode);

    const containerLabel =
      target.closest('div.block, label')?.querySelector('label, span')?.textContent?.trim() ||
      target.getAttribute('aria-label') ||
      target.placeholder ||
      undefined;
    setKeyboardLabel(containerLabel);
    setKeyboardOpen(true);

    window.setTimeout(() => {
      if (document.contains(target)) {
        target.scrollIntoView({ block: 'center', behavior: 'smooth' });
      }
    }, 80);
  };

  const handleViewportBlurCapture = () => {
    if (blurTimerRef.current) {
      window.clearTimeout(blurTimerRef.current);
    }
    blurTimerRef.current = window.setTimeout(() => {
      const active = document.activeElement;
      const stillInInput =
        (active instanceof HTMLInputElement || active instanceof HTMLTextAreaElement) &&
        viewportScrollRef.current?.contains(active);
      if (!stillInInput) {
        setKeyboardOpen(false);
        activeInputRef.current = null;
      }
    }, 80);
  };

  React.useEffect(() => {
    const updateScale = () => {
      const vw = window.innerWidth;
      const vh = window.innerHeight;
      // Full squared Galaxy S24 Ultra chassis is 416px wide x 875px tall; keep 36px vertical & 24px horizontal breathing room
      const scaleH = (vh - 36) / 875;
      const scaleW = (vw - 24) / 428;
      setDeviceScale(Math.min(1, Math.max(0.45, Math.min(scaleH, scaleW))));
    };
    updateScale();
    window.addEventListener('resize', updateScale);
    return () => window.removeEventListener('resize', updateScale);
  }, []);

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((prev) => (prev === msg ? null : prev));
    }, 2200);
  };

  const DARK_SCREENS: ScreenId[] = ['splash'];

  const actions: DaydreamActions = useMemo(
    () => ({
      navigate: (screen, patch) => {
        setState((prev) => {
          setHistory((h) => [...h.slice(-24), prev.currentScreen]);
          const wasDark = DARK_SCREENS.includes(prev.currentScreen);
          const willBeDark = DARK_SCREENS.includes(screen);
          if (wasDark !== willBeDark && (screen === 'splash' || screen === 'welcome')) {
            setTransitionKind('radial-wipe');
          } else if (screen === 'product-details' || screen === 'outfit-details') {
            setTransitionKind('card-expand');
          } else {
            setTransitionKind('slide-forward');
          }
          setTransitionSeq((s) => s + 1);
          return {
            ...prev,
            ...(patch || {}),
            currentScreen: screen,
            uiState: 'default',
          };
        });
      },
      goBack: () => {
        setHistory((h) => {
          setTransitionKind('slide-back');
          setTransitionSeq((s) => s + 1);
          if (h.length === 0) {
            setState((prev) => ({ ...prev, currentScreen: 'home-dashboard', uiState: 'default' }));
            return h;
          }
          const previous = h[h.length - 1];
          setState((prev) => ({ ...prev, currentScreen: previous, uiState: 'default' }));
          return h.slice(0, -1);
        });
      },
      updateState: (patch) => {
        setState((prev) => ({ ...prev, ...patch }));
      },
      showToast,
      toggleWishlist: (productId) => {
        setState((prev) => {
          const exists = prev.wishlistIds.includes(productId);
          const next = exists
            ? prev.wishlistIds.filter((id) => id !== productId)
            : [...prev.wishlistIds, productId];
          showToast(exists ? 'Removed from Wishlist' : 'Saved to Wishlist');
          return { ...prev, wishlistIds: next };
        });
      },
      addToBag: (productId, size = 'S') => {
        setState((prev) => {
          const idx = prev.bag.findIndex((b) => b.productId === productId && b.size === size);
          const nextBag =
            idx >= 0
              ? prev.bag.map((b, i) => (i === idx ? { ...b, quantity: b.quantity + 1 } : b))
              : [...prev.bag, { productId, size, quantity: 1 }];
          const prod = PRODUCTS.find((p) => p.id === productId);
          showToast(`Added ${prod?.name || 'piece'} (${size}) to Bag`);
          return { ...prev, bag: nextBag };
        });
      },
      updateBagQty: (productId, size, delta) => {
        setState((prev) => {
          const nextBag = prev.bag
            .map((b) =>
              b.productId === productId && b.size === size
                ? { ...b, quantity: b.quantity + delta }
                : b
            )
            .filter((b) => b.quantity > 0);
          return { ...prev, bag: nextBag };
        });
      },
      toggleOutfitSaved: (outfitId) => {
        setState((prev) => ({
          ...prev,
          outfits: prev.outfits.map((o) => (o.id === outfitId ? { ...o, saved: !o.saved } : o)),
        }));
        showToast('Updated saved outfits');
      },
      openProduct: (productId) => {
        setTransitionKind('card-expand');
        setTransitionSeq((s) => s + 1);
        setState((prev) => {
          setHistory((h) => [...h.slice(-24), prev.currentScreen]);
          return { ...prev, selectedProductId: productId, currentScreen: 'product-details', uiState: 'default' };
        });
      },
      openOutfit: (outfitId) => {
        setTransitionKind('card-expand');
        setTransitionSeq((s) => s + 1);
        setState((prev) => {
          setHistory((h) => [...h.slice(-24), prev.currentScreen]);
          return { ...prev, selectedOutfitId: outfitId, currentScreen: 'outfit-details', uiState: 'default' };
        });
      },
      setUiState: (uiState: UiViewState) => {
        setState((prev) => ({ ...prev, uiState }));
      },
    }),
    []
  );

  const activeScreenMeta = useMemo(
    () => SCREENS_INDEX.find((s) => s.id === state.currentScreen) || SCREENS_INDEX[1],
    [state.currentScreen]
  );

  const filteredDirectoryScreens = useMemo(() => {
    const q = screenSearch.trim().toLowerCase();
    return SCREENS_INDEX.filter((s) => {
      if (activeGroup !== 'All' && s.group !== activeGroup) return false;
      if (!q) return true;
      return (
        s.title.toLowerCase().includes(q) ||
        s.group.toLowerCase().includes(q) ||
        String(s.number).includes(q)
      );
    });
  }, [activeGroup, screenSearch]);

  const renderActiveMobileScreen = () => {
    if (activeScreenMeta.group === 'Onboarding') {
      return <OnboardingScreens state={state} actions={actions} />;
    }
    if (activeScreenMeta.group === 'Home & Discovery') {
      return <HomeDiscoveryScreens state={state} actions={actions} />;
    }
    if (activeScreenMeta.group === 'AI Stylist') {
      return <AiStylistScreens state={state} actions={actions} />;
    }
    if (activeScreenMeta.group === 'Virtual Try-On') {
      return <VirtualTryOnScreens state={state} actions={actions} />;
    }
    if (activeScreenMeta.group === 'Wardrobe' || activeScreenMeta.group === 'Outfit Planner') {
      return <WardrobePlannerScreens state={state} actions={actions} />;
    }
    if (activeScreenMeta.group === 'Shopping & Checkout') {
      return <ShoppingCheckoutScreens state={state} actions={actions} />;
    }
    return <AgentProfileScreens state={state} actions={actions} />;
  };

  const screenMotionClass =
    transitionKind === 'radial-wipe'
      ? 'animate-dd-wipe'
      : transitionKind === 'card-expand'
        ? 'animate-dd-expand'
        : transitionKind === 'slide-back'
          ? 'animate-dd-back'
          : transitionKind === 'slide-forward'
            ? 'animate-dd-forward'
            : '';

  return (
    <div
      className="min-h-screen w-full flex items-center justify-center relative overflow-hidden select-none"
      style={{
        background:
          'radial-gradient(circle at 50% 44%, #2A2628 0%, #161416 52%, #0B0A0C 100%)',
      }}
    >
      {/* Subtle Ambient Titanium Rim Glow Behind Centered Device */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] h-[920px] rounded-full blur-3xl opacity-35"
        style={{ background: 'radial-gradient(ellipse at center, rgba(216, 201, 185, 0.28) 0%, transparent 68%)' }}
      />

      {/* Ambient Studio Floor Contact Shadow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-5 left-1/2 -translate-x-1/2 w-[380px] h-[30px] rounded-full blur-2xl opacity-75"
        style={{ background: 'radial-gradient(ellipse at center, #000000 0%, transparent 72%)' }}
      />

      {/* Discreet Corner Screen Navigator Trigger (Does not disturb centered device) */}
      <button
        type="button"
        onClick={() => setMobileDirectoryOpen(true)}
        className="fixed top-4 right-4 z-30 h-9 px-3.5 rounded-full bg-[#1F1C1E]/85 backdrop-blur-md border border-[#D8C9B9]/35 text-[12px] font-medium text-[#F7F4EF] flex items-center gap-2 shadow-lg hover:border-[#8C3548] transition-colors"
      >
        <Layers className="w-3.5 h-3.5 text-[#D8C9B9]" />
        <span className="tabular-nums">
          {String(activeScreenMeta.number).padStart(2, '0')} / 68 · {activeScreenMeta.title}
        </span>
      </button>

      {/* Straight-On Centered Squared Samsung Galaxy S24 Ultra Mockup (100% visible, zero cropping) */}
      <main
        aria-label="Samsung Galaxy S24 Ultra Daydream device mockup"
        className="relative flex items-center justify-center"
        style={{
          width: `${Math.round(416 * deviceScale)}px`,
          height: `${Math.round(875 * deviceScale)}px`,
        }}
      >
        <div
          className="relative origin-center"
          style={{
            width: '416px',
            height: '875px',
            transform: `scale(${deviceScale})`,
          }}
        >
          {/* S24 Ultra Right-Side-Only Titanium Hardware Buttons (Left edge stays clean & smooth) */}
          {/* Elongated Volume Rocker */}
          <div
            aria-hidden="true"
            className="absolute -right-[3.5px] top-[168px] w-[4px] h-[94px] rounded-r-[1.5px]"
            style={{
              background: 'linear-gradient(180deg, #F0EAE0 0%, #9E958A 48%, #DDD5C9 100%)',
              boxShadow: '2px 0 6px rgba(0,0,0,0.65)',
            }}
          />
          {/* Side / Power Key */}
          <div
            aria-hidden="true"
            className="absolute -right-[3.5px] top-[288px] w-[4px] h-[48px] rounded-r-[1.5px]"
            style={{
              background: 'linear-gradient(180deg, #F0EAE0 0%, #9E958A 48%, #DDD5C9 100%)',
              boxShadow: '2px 0 6px rgba(0,0,0,0.65)',
            }}
          />

          {/* Signature Razor-Sharp Squared-Off Grade-2 Titanium Chassis */}
          <div
            className="w-full h-full rounded-[4px] p-[5px] relative"
            style={{
              background:
                'linear-gradient(135deg, #EDE7DC 0%, #A89F94 18%, #F4EFE6 34%, #80786E 54%, #DED7CB 76%, #999085 100%)',
              boxShadow:
                '0 40px 90px -15px rgba(0, 0, 0, 0.85), 0 18px 36px -10px rgba(0, 0, 0, 0.65), 0 0 0 1px rgba(255,255,255,0.14), inset 0 1px 1px rgba(255,255,255,0.75), inset 0 -1px 2px rgba(25,23,21,0.45)',
            }}
          >
            {/* Titanium Frame Antenna Seams */}
            <div aria-hidden="true" className="absolute left-0 top-[58px] w-[5px] h-[2.5px] bg-[#554F47]/75" />
            <div aria-hidden="true" className="absolute right-0 top-[58px] w-[5px] h-[2.5px] bg-[#554F47]/75" />
            <div aria-hidden="true" className="absolute left-0 bottom-[58px] w-[5px] h-[2.5px] bg-[#554F47]/75" />
            <div aria-hidden="true" className="absolute right-0 bottom-[58px] w-[5px] h-[2.5px] bg-[#554F47]/75" />
            {/* Discreet Bottom-Left S Pen Bay Chamfer Hint */}
            <div aria-hidden="true" className="absolute bottom-0 left-[38px] w-[24px] h-[2.5px] bg-[#3E3933]/85" />

            {/* Ultra-Thin Symmetrical Squared Matte Black Bezel */}
            <div
              className="w-full h-full rounded-[2px] bg-[#070709] p-[6.5px] relative flex flex-col"
              style={{
                boxShadow:
                  'inset 0 0 0 1px rgba(255,255,255,0.08), inset 0 0 6px rgba(0,0,0,0.95)',
              }}
            >
              {/* Flush Micro-Slit Top Speaker */}
              <div
                aria-hidden="true"
                className="absolute top-[2.5px] left-1/2 -translate-x-1/2 w-[68px] h-[1.5px] rounded-full bg-[#1E1E22]"
              />

              {/* Exact 393 x 852 Sharp Squared Flat Dynamic AMOLED 2X Display Viewport */}
              <div className="w-[393px] h-[852px] rounded-[1px] overflow-hidden flex flex-col relative select-text bg-[#FAF8F2]">
                {/* One UI Status Bar + Centered Infinity-O Punch-Hole Camera */}
                <div
                  className={`h-[38px] px-5 flex items-center justify-between shrink-0 z-40 select-none ${
                    state.currentScreen === 'splash'
                      ? 'absolute top-0 left-0 right-0 bg-transparent text-[#F7F7FA] [text-shadow:0_1px_6px_rgba(0,0,0,0.55)]'
                      : 'relative bg-[#FAF8F2] text-[#18181A]'
                  }`}
                >
                  <span className="text-[13px] font-semibold tracking-[-0.01em] tabular-nums w-[60px]">
                    11:30
                  </span>

                  {/* S24 Ultra Centered Infinity-O Punch-Hole Selfie Camera */}
                  <div
                    aria-hidden="true"
                    className="w-[12px] h-[12px] rounded-full bg-[#050507] flex items-center justify-center shadow-[0_0_0_1px_rgba(24,24,26,0.14),inset_0_0_2px_rgba(0,0,0,0.9)]"
                  >
                    <span
                      className="w-[7px] h-[7px] rounded-full flex items-center justify-center"
                      style={{
                        background:
                          'radial-gradient(circle at 35% 35%, #324675 0%, #0E1526 58%, #040508 100%)',
                      }}
                    >
                      <span className="w-[2px] h-[2px] rounded-full bg-[#7FA0E6]/65 -translate-x-[1px] -translate-y-[1px]" />
                    </span>
                  </div>

                  {/* 5G, Signal, Wi-Fi & Battery Status Icons */}
                  <div className="flex items-center justify-end gap-1.5 w-[78px]">
                    <span className="text-[10px] font-bold tracking-tight">5G</span>
                    {/* Signal Bars */}
                    <svg width="13" height="10" viewBox="0 0 16 11" fill="currentColor" aria-hidden="true">
                      <rect x="0.5" y="7" width="2.4" height="3.5" rx="0.6" />
                      <rect x="4.5" y="5" width="2.4" height="5.5" rx="0.6" />
                      <rect x="8.5" y="2.8" width="2.4" height="7.7" rx="0.6" />
                      <rect x="12.5" y="0.5" width="2.4" height="10" rx="0.6" />
                    </svg>
                    {/* Wi-Fi */}
                    <svg width="12" height="10" viewBox="0 0 14 11" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" aria-hidden="true">
                      <path d="M1.2 3.6C4.4 0.7 9.6 0.7 12.8 3.6" />
                      <path d="M3.4 6.2C5.4 4.4 8.6 4.4 10.6 6.2" />
                      <circle cx="7" cy="9.2" r="1.1" fill="currentColor" stroke="none" />
                    </svg>
                    {/* Samsung Style Compact Battery */}
                    <div className="flex items-center">
                      <div className="w-[10px] h-[12px] rounded-[2px] border border-current/55 p-[1.2px] flex flex-col justify-end relative">
                        <div className="w-full h-[78%] rounded-[0.8px] bg-current" />
                      </div>
                    </div>
                  </div>
                </div>

                {/* Animated App Screen Transition Viewport */}
                <div
                  ref={viewportScrollRef}
                  onFocusCapture={handleViewportFocusCapture}
                  onBlurCapture={handleViewportBlurCapture}
                  className="flex-1 overflow-y-auto no-scrollbar relative flex flex-col"
                >
                  <div
                    key={`${state.currentScreen}-${transitionSeq}`}
                    onAnimationEnd={(e) => {
                      if (e.target === e.currentTarget) {
                        setTransitionKind('none');
                      }
                    }}
                    className={`min-h-full shrink-0 flex flex-col ${
                      state.currentScreen === 'splash' ? 'h-full' : ''
                    } ${screenMotionClass}`}
                  >
                    {renderActiveMobileScreen()}
                  </div>
                </div>

                <MobileSoftKeyboard
                  open={keyboardOpen}
                  mode={keyboardMode}
                  fieldLabel={keyboardLabel}
                  onKeyPress={handleSoftKeyPress}
                  onBackspace={handleSoftBackspace}
                  onDone={handleDismissKeyboard}
                  onDismiss={handleDismissKeyboard}
                />

                {/* One UI Navigation Gesture Handle */}
                <div
                  className={`h-[16px] flex items-center justify-center shrink-0 ${
                    state.currentScreen === 'splash'
                      ? 'absolute bottom-0 left-0 right-0 z-40 bg-transparent pointer-events-none'
                      : 'bg-[#F2EFE6]'
                  }`}
                >
                  <span
                    className={`w-[116px] h-[3.5px] rounded-full ${
                      state.currentScreen === 'splash' ? 'bg-white/40' : 'bg-[#18181A]/25'
                    }`}
                  />
                </div>

                {/* In-Device Toast Notification */}
                {toast && (
                  <div
                    role="status"
                    className="absolute top-12 left-5 right-5 z-50 rounded-full dd-glass-pill text-[#18181A] px-4 py-2.5 text-[12px] font-medium shadow-lg text-center"
                  >
                    {toast}
                  </div>
                )}

                {/* Subtle Gorilla Glass Armor Low-Reflectance Sheen */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 rounded-[1px] z-50"
                  style={{
                    background:
                      'linear-gradient(125deg, rgba(255,255,255,0.06) 0%, rgba(255,255,255,0.015) 28%, transparent 45%, transparent 84%, rgba(255,255,255,0.03) 100%)',
                  }}
                />
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Slide-Over 68-Screen Navigator & Design System Drawer */}
      {mobileDirectoryOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-xs flex justify-end"
          onClick={() => setMobileDirectoryOpen(false)}
        >
          <aside
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-[540px] h-full bg-[#FAF8F2] text-[#18181A] border-l border-[#18181A]/10 flex flex-col overflow-hidden shadow-2xl"
          >
            {/* Active Screen Spec Header */}
            <div className="p-5 border-b border-[#18181A]/8 bg-[#F4F0E6] flex items-start justify-between gap-4">
              <div>
                <div className="flex items-center gap-2 text-[12px] text-[#BA2D78] font-medium tabular-nums">
                  <span className="font-dot">{String(activeScreenMeta.number).padStart(2, '0')} / 68</span>
                  <span aria-hidden="true">·</span>
                  <span>{activeScreenMeta.group}</span>
                </div>
                <h2 className="font-editorial text-[28px] font-light text-[#18181A] leading-tight mt-0.5">
                  {activeScreenMeta.title}
                </h2>
                <p className="text-[12px] text-[#706E67] mt-1">{activeScreenMeta.purpose}</p>
              </div>
              <button
                type="button"
                onClick={() => setMobileDirectoryOpen(false)}
                className="h-8 px-3 rounded-full border border-[#18181A]/15 bg-white text-[12px] font-medium text-[#18181A] hover:border-[#18181A]/35"
              >
                Close
              </button>
            </div>

            <div className="px-5 pt-3 flex items-center justify-between gap-2 border-b border-[#18181A]/8 pb-3 bg-[#F4F0E6]">
              <div className="inline-flex rounded-full bg-[#E6E2D8] p-1">
                <button
                  type="button"
                  onClick={() => setStudioTab('flows')}
                  className={`h-8 px-3.5 rounded-full text-[12px] font-medium flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                    studioTab === 'flows'
                      ? 'bg-white text-[#18181A] shadow-xs'
                      : 'text-[#706E67] hover:text-[#18181A]'
                  }`}
                >
                  <Layers className="w-3.5 h-3.5" />
                  <span>68 Screens</span>
                </button>
                <button
                  type="button"
                  onClick={() => setStudioTab('design')}
                  className={`h-8 px-3.5 rounded-full text-[12px] font-medium flex items-center gap-1.5 transition-colors whitespace-nowrap ${
                    studioTab === 'design'
                      ? 'bg-white text-[#18181A] shadow-xs'
                      : 'text-[#706E67] hover:text-[#18181A]'
                  }`}
                >
                  <Palette className="w-3.5 h-3.5" />
                  <span>Design System</span>
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  setState(INITIAL_STATE);
                  setHistory([]);
                  showToast('Prototype state reset');
                }}
                className="h-8 px-3 rounded-full border border-[#18181A]/12 bg-white text-[11px] font-medium text-[#18181A] flex items-center gap-1.5 hover:border-[#18181A]/35"
              >
                <RotateCcw className="w-3 h-3" />
                <span>Reset</span>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 bg-pearl-atmosphere">
              {studioTab === 'flows' ? (
                <div className="space-y-4">
                  <div className="relative">
                    <Search className="w-4 h-4 text-[#706E67] absolute left-3.5 top-1/2 -translate-y-1/2" />
                    <input
                      type="search"
                      value={screenSearch}
                      onChange={(e) => setScreenSearch(e.target.value)}
                      placeholder="Jump to any of 68 screens..."
                      className="w-full h-10 rounded-full border border-[#18181A]/10 bg-[#EAE6DC]/80 pl-10 pr-3.5 text-[13px] text-[#18181A] placeholder:text-[#706E67] focus:border-[#BA2D78] focus:bg-white focus:outline-none"
                    />
                  </div>

                  <div className="flex items-center gap-1.5 flex-wrap">
                    <span className="text-[11px] font-medium text-[#706E67] mr-1">UI State:</span>
                    {(['default', 'loading', 'empty', 'error'] as UiViewState[]).map((st) => (
                      <button
                        key={st}
                        type="button"
                        onClick={() => actions.setUiState(st)}
                        className={`h-7 px-3 rounded-full text-[11px] font-medium capitalize transition-colors ${
                          state.uiState === st
                            ? 'bg-[#18181A] text-white'
                            : 'bg-white/80 border border-[#18181A]/10 text-[#706E67]'
                        }`}
                      >
                        {st}
                      </button>
                    ))}
                  </div>

                  <div className="flex flex-wrap gap-1.5">
                    {(['All', ...SCREEN_GROUPS] as const).map((grp) => (
                      <button
                        key={grp}
                        type="button"
                        onClick={() => setActiveGroup(grp)}
                        className={`h-8 px-3 rounded-full text-[12px] font-medium transition-colors whitespace-nowrap ${
                          activeGroup === grp
                            ? 'bg-[#BA2D78] text-white'
                            : 'bg-white/80 border border-[#18181A]/10 text-[#706E67] hover:text-[#18181A]'
                        }`}
                      >
                        {grp}
                      </button>
                    ))}
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {filteredDirectoryScreens.map((scr) => {
                      const isCurrent = scr.id === state.currentScreen;
                      return (
                        <button
                          key={scr.id}
                          type="button"
                          onClick={() => {
                            actions.navigate(scr.id);
                            setMobileDirectoryOpen(false);
                          }}
                          className={`rounded-[16px] border px-3.5 py-2.5 text-left flex items-center justify-between gap-2 transition-colors ${
                            isCurrent
                              ? 'border-[#BA2D78] bg-[#BA2D78]/10'
                              : 'border-[#18181A]/8 bg-white/80 hover:bg-white'
                          }`}
                        >
                          <div className="min-w-0">
                            <div className="flex items-center gap-1.5 text-[11px] text-[#706E67] tabular-nums">
                              <span className={`font-dot ${isCurrent ? 'text-[#BA2D78] font-bold' : ''}`}>
                                {String(scr.number).padStart(2, '0')}
                              </span>
                              <span aria-hidden="true">·</span>
                              <span className="truncate">{scr.group}</span>
                            </div>
                            <p className="text-[13px] font-medium text-[#18181A] truncate">
                              {scr.title}
                            </p>
                          </div>
                          <ChevronRight
                            className={`w-4 h-4 shrink-0 ${
                              isCurrent ? 'text-[#BA2D78]' : 'text-[#706E67]/50'
                            }`}
                          />
                        </button>
                      );
                    })}
                  </div>
                </div>
              ) : (
                <div className="space-y-5">
                  <div>
                    <h3 className="text-[12px] font-semibold uppercase tracking-[0.12em] text-[#706E67] mb-3">
                      Color System
                    </h3>
                    <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                      {[
                        { name: 'Cream Silk', hex: '#FAF8F2', role: 'Primary Canvas' },
                        { name: 'Obsidian Ink', hex: '#18181A', role: 'Editorial Type' },
                        { name: 'Berry Magenta', hex: '#BA2D78', role: 'Hero Glass Cards' },
                        { name: 'Slate Caramel', hex: '#728084', role: 'Silk Gradient Glass' },
                        { name: 'Acid Lime', hex: '#E2F17E', role: 'Action Capsules' },
                        { name: 'Mercury Chrome', hex: '#34363E', role: 'Scalloped Seal' },
                      ].map((tok) => (
                        <div
                          key={tok.hex}
                          className="rounded-[18px] dd-glass-card p-2.5"
                        >
                          <div
                            className="h-10 rounded-[12px] border border-[#18181A]/10"
                            style={{ backgroundColor: tok.hex }}
                          />
                          <p className="text-[12px] font-medium text-[#18181A] mt-2">{tok.name}</p>
                          <p className="font-mono text-[10px] text-[#706E67]">{tok.hex}</p>
                          <p className="text-[10px] text-[#BA2D78] font-medium mt-0.5">{tok.role}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="rounded-[22px] dd-glass-card p-4 space-y-2">
                    <p className="text-[11px] uppercase tracking-[0.12em] text-[#706E67] font-semibold">
                      Editorial &amp; Dot-Matrix Typography
                    </p>
                    <p className="font-editorial text-[26px] font-light leading-none text-[#18181A]">
                      Plus Jakarta Sans
                    </p>
                    <p className="font-dot text-[28px] leading-none text-[#18181A]">
                      15 · $16.25 · BP300
                    </p>
                    <p className="text-[12px] text-[#706E67]">
                      Warm Cream Silk canvas with Doto perforated numerals inside Samsung Galaxy S24 Ultra (393 × 852).
                    </p>
                  </div>
                </div>
              )}
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}
