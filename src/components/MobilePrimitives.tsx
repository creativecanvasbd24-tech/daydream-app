import React, { useEffect, useId, useRef, useState } from 'react';
import {
  AlertCircle,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bell,
  Check,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  ChevronsRight,
  Compass,
  Heart,
  Home,
  RefreshCw,
  Search,
  Shirt,
  ShoppingBag,
  StylistPulseIcon,
  User,
  WardrobeCubeIcon,
} from './DaydreamIcons';
import {
  AgentRule,
  BagItem,
  BottomNavTab,
  ChatMessage,
  NotificationItem,
  OrderRecord,
  OutfitLook,
  PriceAlert,
  Product,
  ScheduledEvent,
  ScreenId,
  StylePreferencesState,
  TryOnRecord,
  UiViewState,
  UserProfileState,
  WardrobeItem,
} from '../types/daydream';
import { DaydreamImage } from './DaydreamImage';

export interface DaydreamAppState {
  currentScreen: ScreenId;
  uiState: UiViewState;
  user: UserProfileState;
  stylePrefs: StylePreferencesState;
  selectedProductId: string;
  selectedOutfitId: string;
  selectedWardrobeId: string;
  selectedEventId: string;
  selectedOrderId: string;
  customSlot: 'Outerwear' | 'Top' | 'Bottom' | 'Footwear' | 'Bag';
  searchQuery: string;
  selectedCategory: string;
  selectedCollection: string;
  sortBy: 'recommended' | 'price-asc' | 'price-desc' | 'newest';
  filterMaxPrice: number;
  filterColor: string;
  filterSize: string;
  wishlistIds: string[];
  bag: BagItem[];
  promoCode: string;
  selectedAddressId: string;
  selectedDeliveryId: string;
  selectedPaymentId: string;
  outfits: OutfitLook[];
  wardrobe: WardrobeItem[];
  events: ScheduledEvent[];
  orders: OrderRecord[];
  alerts: PriceAlert[];
  notifications: NotificationItem[];
  tryOnHistory: TryOnRecord[];
  activeTryOnId: string;
  tryOnPhoto: string;
  tryOnGarmentId: string;
  agentRules: AgentRule[];
  chatMessages: ChatMessage[];
  selectedOccasion: string;
  outfitClimate: string;
  outfitStructure: string;
}

export interface DaydreamActions {
  navigate: (screen: ScreenId, patch?: Partial<DaydreamAppState>) => void;
  goBack: () => void;
  updateState: (patch: Partial<DaydreamAppState>) => void;
  showToast: (msg: string) => void;
  toggleWishlist: (productId: string) => void;
  addToBag: (productId: string, size?: string) => void;
  updateBagQty: (productId: string, size: string, delta: number) => void;
  toggleOutfitSaved: (outfitId: string) => void;
  openProduct: (productId: string) => void;
  openOutfit: (outfitId: string) => void;
  setUiState: (state: UiViewState) => void;
}

export const DaydreamMonogram: React.FC<{ className?: string }> = ({
  className = 'w-7 h-7 text-[#18181A]',
}) => (
  <svg viewBox="0 0 32 32" fill="none" className={className} aria-hidden="true">
    <path
      d="M14.5 5.5C9.53 5.5 5.5 9.53 5.5 14.5C5.5 16.95 6.48 19.17 8.07 20.79L12.35 16.51C11.82 15.98 11.5 15.27 11.5 14.5C11.5 12.84 12.84 11.5 14.5 11.5V5.5Z"
      fill="currentColor"
    />
    <path
      d="M17.5 26.5C22.47 26.5 26.5 22.47 26.5 17.5C26.5 15.05 25.52 12.83 23.93 11.21L19.65 15.49C20.18 16.02 20.5 16.73 20.5 17.5C20.5 19.16 19.16 20.5 17.5 20.5V26.5Z"
      fill="currentColor"
    />
  </svg>
);

export const MobileHeader: React.FC<{
  title?: string;
  serifTitle?: boolean;
  onBack?: () => void;
  actions: DaydreamActions;
  state: DaydreamAppState;
  showSearch?: boolean;
  showBag?: boolean;
  showBell?: boolean;
  rightSlot?: React.ReactNode;
}> = ({
  title = 'Daydream',
  serifTitle = false,
  onBack,
  actions,
  state,
  showSearch = false,
  showBag = true,
  showBell = false,
  rightSlot,
}) => {
  const bagCount = state.bag.reduce((sum, item) => sum + item.quantity, 0);
  const unreadCount = state.notifications.filter((n) => n.unread).length;

  return (
    <header className="sticky top-0 z-30 shrink-0 h-[60px] px-[18px] flex items-center justify-between bg-[#FAF8F2]">
      <div className="flex items-center gap-2.5 min-w-0">
        {onBack ? (
          <button
            type="button"
            onClick={onBack}
            aria-label="Go back"
            className="dd-icon-orb w-[40px] h-[40px] rounded-full flex items-center justify-center text-[#18181A] hover:brightness-105 active:scale-95 transition-all shrink-0"
          >
            <ArrowLeft className="w-[18px] h-[18px]" />
          </button>
        ) : null}
        <h1
          className={`truncate text-[#18181A] ${
            serifTitle
              ? 'font-editorial text-[20px] font-medium tracking-[-0.025em] leading-none'
              : 'text-[18px] font-light tracking-[-0.02em]'
          }`}
        >
          {title}
        </h1>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        {rightSlot}
        {showSearch && (
          <button
            type="button"
            onClick={() => actions.navigate('search')}
            aria-label="Search fashion"
            className="dd-icon-orb w-[40px] h-[40px] rounded-full flex items-center justify-center text-[#18181A] hover:brightness-105 active:scale-95 transition-all"
          >
            <Search className="w-[18px] h-[18px]" />
          </button>
        )}
        {showBell && (
          <button
            type="button"
            onClick={() => actions.navigate('notification-center')}
            aria-label="Notifications"
            className="dd-icon-orb relative w-[40px] h-[40px] rounded-full flex items-center justify-center text-[#18181A] hover:brightness-105 active:scale-95 transition-all"
          >
            <Bell className="w-[18px] h-[18px]" />
            {unreadCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[17px] h-[17px] px-1 rounded-full bg-[#BA2D78] text-white font-dot text-[10px] font-semibold flex items-center justify-center">
                {unreadCount}
              </span>
            )}
          </button>
        )}
        {showBag && (
          <button
            type="button"
            onClick={() => actions.navigate('shopping-bag')}
            aria-label="Shopping Bag"
            className="dd-icon-orb relative w-[40px] h-[40px] rounded-full flex items-center justify-center text-[#18181A] hover:brightness-105 active:scale-95 transition-all"
          >
            <ShoppingBag className="w-[18px] h-[18px]" />
            {bagCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 min-w-[17px] h-[17px] px-1 rounded-full bg-[#18181A] text-white font-dot text-[10px] font-semibold flex items-center justify-center">
                {bagCount}
              </span>
            )}
          </button>
        )}
      </div>
    </header>
  );
};

/* Dual-Deck Seamless Cross-Dissolve Loop Video (Zero Cut Seams) */
export const SeamlessLoopVideo: React.FC<{
  src: string;
  poster?: string;
  bgColor?: string;
  ariaLabel?: string;
  objectPosition?: string;
  className?: string;
}> = ({
  src,
  poster,
  bgColor = '#161416',
  ariaLabel = 'Atelier motion video',
  objectPosition = 'object-center',
  className = '',
}) => {
  const deck0Ref = useRef<HTMLVideoElement | null>(null);
  const deck1Ref = useRef<HTMLVideoElement | null>(null);
  const handoffLockRef = useRef(false);
  const timerRef = useRef<number | null>(null);
  const activeDeckRef = useRef<0 | 1>(0);

  const [topDeck, setTopDeck] = useState<0 | 1>(0);
  const [opacities, setOpacities] = useState<[number, number]>([1, 0]);

  useEffect(() => {
    const v0 = deck0Ref.current;
    const v1 = deck1Ref.current;
    activeDeckRef.current = 0;
    handoffLockRef.current = false;
    setTopDeck(0);
    setOpacities([1, 0]);

    if (v0) {
      v0.muted = true;
      v0.currentTime = 0;
      v0.play().catch(() => {});
    }
    if (v1) {
      v1.muted = true;
      v1.pause();
      v1.currentTime = 0;
    }

    return () => {
      if (timerRef.current) {
        window.clearTimeout(timerRef.current);
      }
    };
  }, [src]);

  const triggerHandoff = (fromDeck: 0 | 1) => {
    if (handoffLockRef.current || activeDeckRef.current !== fromDeck) return;
    handoffLockRef.current = true;

    const nextDeck: 0 | 1 = fromDeck === 0 ? 1 : 0;
    const prevVid = fromDeck === 0 ? deck0Ref.current : deck1Ref.current;
    const nextVid = nextDeck === 0 ? deck0Ref.current : deck1Ref.current;

    if (nextVid) {
      nextVid.muted = true;
      nextVid.currentTime = 0;
      nextVid.play().catch(() => {});
    }

    setTopDeck(nextDeck);
    window.requestAnimationFrame(() => {
      window.requestAnimationFrame(() => {
        setOpacities([1, 1]);
      });
    });

    timerRef.current = window.setTimeout(() => {
      activeDeckRef.current = nextDeck;
      setOpacities(nextDeck === 1 ? [0, 1] : [1, 0]);
      if (prevVid) {
        prevVid.pause();
        prevVid.currentTime = 0;
      }
      handoffLockRef.current = false;
    }, 950);
  };

  const handleTimeUpdate = (deck: 0 | 1) => {
    if (activeDeckRef.current !== deck || handoffLockRef.current) return;
    const vid = deck === 0 ? deck0Ref.current : deck1Ref.current;
    if (!vid || !vid.duration || Number.isNaN(vid.duration)) return;
    if (vid.duration > 2.2 && vid.currentTime >= vid.duration - 1.0) {
      triggerHandoff(deck);
    }
  };

  return (
    <div
      style={{ backgroundColor: bgColor }}
      className={`absolute inset-0 z-0 overflow-hidden ${className}`}
    >
      {poster && (
        <img
          src={poster}
          alt=""
          aria-hidden="true"
          className={`absolute inset-0 w-full h-full object-cover ${objectPosition} pointer-events-none`}
        />
      )}
      <video
        ref={deck0Ref}
        src={src}
        poster={poster}
        autoPlay
        muted
        playsInline
        preload="auto"
        onTimeUpdate={() => handleTimeUpdate(0)}
        onEnded={() => triggerHandoff(0)}
        aria-label={ariaLabel}
        style={{ transform: 'translate3d(0,0,0)' }}
        className={`absolute inset-0 w-full h-full object-cover ${objectPosition} will-change-opacity ${
          topDeck === 0
            ? 'z-[2] transition-opacity duration-[900ms] ease-out'
            : 'z-[1] transition-none'
        } ${opacities[0] === 1 ? 'opacity-100' : 'opacity-0'}`}
      />
      <video
        ref={deck1Ref}
        src={src}
        muted
        playsInline
        preload="auto"
        onTimeUpdate={() => handleTimeUpdate(1)}
        onEnded={() => triggerHandoff(1)}
        aria-hidden="true"
        style={{ transform: 'translate3d(0,0,0)' }}
        className={`absolute inset-0 w-full h-full object-cover ${objectPosition} will-change-opacity ${
          topDeck === 1
            ? 'z-[2] transition-opacity duration-[900ms] ease-out'
            : 'z-[1] transition-none'
        } ${opacities[1] === 1 ? 'opacity-100' : 'opacity-0'}`}
      />
    </div>
  );
};

/* Floating Sculpted Glass Dock Matching Inspiration (Obsidian Active Orb + Frosted Orbs + Vivid Lime Liquid Under-Glow) */
export const BottomNav: React.FC<{
  activeTab: BottomNavTab;
  actions: DaydreamActions;
}> = ({ activeTab, actions }) => {
  const items: { id: BottomNavTab; label: string; screen: ScreenId; Icon: React.FC<{ className?: string }> }[] = [
    { id: 'home', label: 'Home', screen: 'home-dashboard', Icon: Home },
    { id: 'explore', label: 'Explore', screen: 'explore-fashion', Icon: Compass },
    { id: 'stylist', label: 'Stylist', screen: 'ai-stylist-home', Icon: StylistPulseIcon },
    { id: 'wardrobe', label: 'Wardrobe', screen: 'my-wardrobe', Icon: WardrobeCubeIcon },
    { id: 'profile', label: 'Profile', screen: 'my-profile', Icon: User },
  ];

  return (
    <div className="sticky bottom-3 z-30 flex justify-center pb-1 pointer-events-none">
      <nav
        aria-label="Primary navigation"
        className="pointer-events-auto dd-dock-glass inline-flex items-center gap-[8px] h-[64px] p-[6px] rounded-full"
      >
        {items.map(({ id, label, screen, Icon }) => {
          const isActive = activeTab === id;
          return (
            <button
              key={id}
              type="button"
              onClick={() => actions.navigate(screen)}
              aria-label={label}
              className={`relative w-[52px] h-[52px] rounded-full flex items-center justify-center transition-all duration-200 active:scale-92 ${
                isActive
                  ? 'dd-icon-orb-obsidian text-white'
                  : 'dd-icon-orb text-[#141416] hover:brightness-105'
              }`}
            >
              <Icon className="w-[21px] h-[21px]" />
            </button>
          );
        })}
      </nav>
    </div>
  );
};

/* Interactive Swipe-or-Tap Start Pill CTA */
export const SwipeStartButton: React.FC<{
  label?: string;
  onComplete: () => void;
}> = ({ label = 'Start', onComplete }) => {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const [dragPct, setDragPct] = useState(0);
  const [dragging, setDragging] = useState(false);
  const completedRef = useRef(false);

  const triggerComplete = () => {
    if (completedRef.current) return;
    completedRef.current = true;
    setDragPct(100);
    window.setTimeout(() => {
      onComplete();
    }, 240);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging || !trackRef.current || completedRef.current) return;
    const rect = trackRef.current.getBoundingClientRect();
    const maxTravel = Math.max(1, rect.width - 52);
    const offset = Math.min(maxTravel, Math.max(0, e.clientX - rect.left - 26));
    const pct = (offset / maxTravel) * 100;
    setDragPct(pct);
    if (pct >= 72) {
      setDragging(false);
      triggerComplete();
    }
  };

  const handlePointerUp = () => {
    if (!dragging) return;
    setDragging(false);
    if (!completedRef.current) {
      if (dragPct > 55) {
        triggerComplete();
      } else {
        setDragPct(0);
      }
    }
  };

  return (
    <div
      ref={trackRef}
      role="button"
      tabIndex={0}
      aria-label={`${label} — slide or tap to enter`}
      onClick={() => {
        if (!dragging && dragPct < 10) {
          triggerComplete();
        }
      }}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          triggerComplete();
        }
      }}
      onPointerDown={(e) => {
        e.currentTarget.setPointerCapture(e.pointerId);
        setDragging(true);
      }}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      className="relative w-full h-[56px] rounded-full bg-[#18181A] border border-[#18181A]/15 p-[5px] flex items-center justify-between cursor-pointer select-none shadow-[0_14px_30px_-10px_rgba(24,24,26,0.35)] active:scale-[0.985] transition-transform"
    >
      <div
        className="w-[46px] h-[46px] rounded-full dd-pill-lime text-[#18181A] flex items-center justify-center shadow-md z-10 shrink-0 transition-transform duration-200 ease-out"
        style={{
          transform: `translate3d(${dragPct * 2.55}px, 0, 0)`,
        }}
      >
        <ChevronRight className="w-[18px] h-[18px] stroke-[2.2]" />
      </div>

      <span className="absolute inset-0 flex items-center justify-center text-[14px] font-medium tracking-[-0.01em] text-white pointer-events-none">
        {label}
      </span>

      <span className="pr-4 text-white/55 pointer-events-none">
        <ChevronRight className="w-4 h-4 stroke-[1.75]" />
      </span>
    </div>
  );
};

/* Interactive Morphing Add-to-Bag CTA */
export const MorphAddToBagCTA: React.FC<{
  added: boolean;
  onAdd: () => void;
  onGoToBag?: () => void;
}> = ({ added, onAdd, onGoToBag }) => {
  if (added) {
    return (
      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={onGoToBag || onAdd}
          className="flex-1 h-[54px] rounded-full dd-pill-lime text-[#18181A] text-[14px] font-medium flex items-center justify-center gap-2 shadow-sm animate-dd-fade-scale active:scale-[0.98] transition-all"
        >
          <Check className="w-4 h-4 stroke-[2.2]" />
          <span>Added to bag</span>
        </button>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-2.5">
      <button
        type="button"
        onClick={onAdd}
        aria-label="Quick add to bag"
        className="w-[54px] h-[54px] rounded-full dd-pill-lime text-[#18181A] flex items-center justify-center shrink-0 active:scale-92 transition-transform"
      >
        <Check className="w-[18px] h-[18px] stroke-[2.2]" />
      </button>
      <button
        type="button"
        onClick={onAdd}
        className="flex-1 h-[54px] rounded-full dd-glass-magenta text-white px-5 text-[14px] font-medium flex items-center justify-between hover:brightness-105 active:scale-[0.985] transition-all"
      >
        <span>Add to bag</span>
        <ChevronRight className="w-4 h-4 text-white/85 stroke-[1.8]" />
      </button>
    </div>
  );
};

/* Floating Glass Action Capsule */
export const FloatingActionPill: React.FC<{
  label: string;
  onBack?: () => void;
  onAction: () => void;
}> = ({ label, onBack, onAction }) => (
  <div className="sticky bottom-3 z-30 px-[36px] pb-1 pointer-events-none">
    <div className="pointer-events-auto dd-dock-glass h-[54px] rounded-full px-1.5 flex items-center justify-between">
      <button
        type="button"
        onClick={onBack}
        aria-label="Previous"
        className="dd-icon-orb w-[42px] h-[42px] rounded-full flex items-center justify-center text-[#18181A] active:scale-92 transition-transform"
      >
        <ChevronLeft className="w-4 h-4" />
      </button>
      <button
        type="button"
        onClick={onAction}
        className="flex-1 h-full px-3 text-[13px] font-medium text-[#18181A] flex items-center justify-center active:scale-95 transition-transform"
      >
        {label}
      </button>
      <button
        type="button"
        onClick={onAction}
        aria-label={label}
        className="dd-icon-orb-obsidian w-[42px] h-[42px] rounded-full flex items-center justify-center text-white active:scale-92 transition-transform"
      >
        <ChevronsRight className="w-4 h-4" />
      </button>
    </div>
  </div>
);

/* Signature 3D Obsidian Pill CTA with Animated 5x5 LED Pixel Arrow Badge */
const PIXEL_ARROW_CELLS = new Set([
  '0-2',
  '1-3',
  '2-0',
  '2-1',
  '2-2',
  '2-3',
  '2-4',
  '3-3',
  '4-2',
]);

export const PixelArrowPillCTA: React.FC<{
  label: string;
  onClick: () => void;
  variant?: 'burgundy' | 'solar';
  fullWidth?: boolean;
  disabled?: boolean;
  className?: string;
}> = ({
  label,
  onClick,
  variant = 'burgundy',
  fullWidth = true,
  disabled = false,
  className = '',
}) => {
  const badgeTone =
    variant === 'solar'
      ? 'bg-gradient-to-b from-[#E2F17E] via-[#D2E361] to-[#B2C345] shadow-[0_6px_16px_-2px_rgba(180,198,65,0.45),inset_0_1px_1px_rgba(255,255,255,0.75)]'
      : 'bg-gradient-to-b from-[#DA5B96] via-[#BA2D78] to-[#8F255E] shadow-[0_6px_16px_-2px_rgba(186,45,120,0.48),inset_0_1px_1px_rgba(255,255,255,0.45)]';

  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      className={`group relative h-[56px] rounded-full bg-gradient-to-b from-[#262629] via-[#18181A] to-[#0E0E10] border border-white/15 p-[6px] flex items-center justify-between shadow-[0_14px_28px_-10px_rgba(24,24,26,0.38),inset_0_1px_1px_rgba(255,255,255,0.22)] hover:brightness-110 active:scale-[0.98] transition-all disabled:opacity-50 ${
        fullWidth ? 'w-full' : 'inline-flex pr-6 gap-3.5'
      } ${className}`}
    >
      <span
        aria-hidden="true"
        className={`w-[44px] h-[44px] rounded-full shrink-0 flex items-center justify-center border border-white/25 ${badgeTone}`}
      >
        <span className="grid grid-cols-5 gap-[2px] w-[23px] h-[23px]">
          {Array.from({ length: 25 }, (_, idx) => {
            const row = Math.floor(idx / 5);
            const col = idx % 5;
            const isArrow = PIXEL_ARROW_CELLS.has(`${row}-${col}`);
            return (
              <span
                key={`${row}-${col}`}
                style={isArrow ? { animationDelay: `${col * 115}ms` } : undefined}
                className={`block w-full h-full rounded-[1px] ${
                  isArrow
                    ? variant === 'solar'
                      ? 'bg-[#18181A] animate-dd-matrix-dot'
                      : 'bg-white shadow-[0_0_4px_rgba(255,255,255,0.85)] animate-dd-matrix-dot'
                    : variant === 'solar'
                      ? 'bg-[#18181A]/18'
                      : 'bg-white/22'
                }`}
              />
            );
          })}
        </span>
      </span>

      <span
        className={`min-w-0 truncate px-2 text-[14px] font-medium tracking-[-0.01em] text-white ${
          fullWidth ? 'flex-1 text-center pr-[38px]' : ''
        }`}
      >
        {label}
      </span>
    </button>
  );
};

export const StickyBottomBar: React.FC<{
  children: React.ReactNode;
}> = ({ children }) => (
  <div className="sticky bottom-0 z-20 px-[18px] py-3 bg-gradient-to-t from-[#FAF8F2] via-[#FAF8F2]/94 to-[#FAF8F2]/0 pointer-events-none">
    <div className="pointer-events-auto">{children}</div>
  </div>
);

/* Liquid Chrome / Mercury Scalloped Wave Seal Badge (Matching Center Hero Seal in Reference Image) */
export const ChromeSealBadge: React.FC<{
  kicker?: string;
  value: string;
  sublabel: string;
  progressPct?: number;
  size?: 'sm' | 'md';
  onClick?: () => void;
  className?: string;
}> = ({
  kicker = 'Style DNA',
  value,
  sublabel,
  progressPct = 78,
  size = 'md',
  onClick,
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');
  const bodyGradId = `ddChromeBody-${uid}`;
  const rimGradId = `ddChromeRim-${uid}`;
  const isSm = size === 'sm';
  const isLongVal = value.length >= 5;

  return (
    <button
      type="button"
      onClick={onClick}
      className={`relative shrink-0 flex flex-col items-center justify-center text-white select-none active:scale-95 transition-transform ${
        isSm ? 'w-[132px] h-[132px]' : 'w-[174px] h-[174px]'
      } ${className}`}
    >
      <svg
        viewBox="0 0 200 200"
        aria-hidden="true"
        className="absolute inset-0 w-full h-full drop-shadow-[0_18px_28px_rgba(24,24,26,0.22)]"
      >
        <defs>
          <radialGradient id={bodyGradId} cx="50%" cy="48%" r="54%">
            <stop offset="0%" stopColor="#1A1B20" />
            <stop offset="62%" stopColor="#2A2D34" />
            <stop offset="84%" stopColor="#8A8E98" />
            <stop offset="100%" stopColor="#ECEEF2" />
          </radialGradient>
          <linearGradient id={rimGradId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.92" />
            <stop offset="35%" stopColor="#8F949E" stopOpacity="0.6" />
            <stop offset="70%" stopColor="#26282E" stopOpacity="0.7" />
            <stop offset="100%" stopColor="#F5F6F8" stopOpacity="0.95" />
          </linearGradient>
        </defs>
        {/* 12-lobe organic scalloped wave outline */}
        <path
          d="M100,10 C110,10 116,17 125,18 C134,19 143,14 151,19 C159,24 160,34 167,40 C174,46 184,46 187,55 C190,64 183,73 185,82 C187,91 196,96 194,106 C192,116 183,119 180,128 C177,137 183,147 177,154 C171,161 161,159 154,166 C147,173 147,183 138,186 C129,189 120,182 111,184 C102,186 96,195 87,193 C78,191 74,182 65,179 C56,176 47,182 40,176 C33,170 35,160 28,153 C21,146 11,146 8,137 C5,128 12,119 10,110 C8,101 -1,95 2,85 C5,75 14,72 17,63 C20,54 14,44 20,37 C26,30 36,32 43,25 C50,18 50,8 59,5 C68,2 77,9 86,7 C91,6 95,10 100,10 Z"
          fill={`url(#${bodyGradId})`}
          stroke={`url(#${rimGradId})`}
          strokeWidth="2"
        />
        {/* Specular liquid mercury highlights */}
        <ellipse cx="64" cy="40" rx="16" ry="7" transform="rotate(-24 64 40)" fill="white" opacity="0.22" />
        <ellipse cx="138" cy="156" rx="14" ry="6" transform="rotate(-28 138 156)" fill="white" opacity="0.28" />
      </svg>

      <div className={`relative z-10 flex flex-col items-center text-center ${isSm ? 'px-3' : 'px-4'}`}>
        <span className={`${isSm ? 'text-[8.5px]' : 'text-[10px]'} font-normal tracking-[-0.01em] text-white/78`}>
          {kicker}
        </span>
        <span
          className={`font-dot leading-none text-white drop-shadow-[0_2px_8px_rgba(0,0,0,0.45)] ${
            isSm
              ? isLongVal
                ? 'text-[19px] mt-1'
                : 'text-[23px] mt-1'
              : isLongVal
                ? 'text-[25px] mt-1.5'
                : 'text-[31px] mt-1.5'
          }`}
        >
          {value}
        </span>
        <span
          className={`${
            isSm ? 'text-[8px] max-w-[82px] mt-1' : 'text-[9.5px] max-w-[116px] mt-1.5'
          } text-white/76 truncate`}
        >
          {sublabel}
        </span>
        <div className={`${isSm ? 'w-[54px] mt-1.5' : 'w-[76px] mt-2'} relative`}>
          <div className="h-[1.5px] w-full bg-white/30 rounded-full overflow-hidden">
            <div
              className="h-full bg-white rounded-full"
              style={{ width: `${Math.min(100, Math.max(8, progressPct))}%` }}
            />
          </div>
          <span
            className="block w-0 h-0 border-l-[3px] border-r-[3px] border-t-[4px] border-l-transparent border-r-transparent border-t-white -translate-x-1/2 mt-0.5"
            style={{ marginLeft: `${Math.min(95, Math.max(5, progressPct))}%` }}
          />
        </div>
      </div>
    </button>
  );
};

/* Reference-Matched Saturated Glass Metric Capsule (Magenta Berry / Slate Caramel / Amber / Smoked Pearl) */
export const GlassMetricCapsule: React.FC<{
  value: string;
  unit?: string;
  caption: string;
  tone?: 'magenta' | 'earth' | 'amber' | 'terracotta' | 'cobalt' | 'plum' | 'smoked';
  onClick?: () => void;
}> = ({ value, unit, caption, tone = 'magenta', onClick }) => {
  const isLightSurface = tone === 'smoked';
  const toneClass =
    tone === 'magenta' || tone === 'plum'
      ? 'dd-glass-magenta text-white'
      : tone === 'earth' || tone === 'cobalt'
        ? 'dd-glass-earth text-white'
        : tone === 'amber'
          ? 'dd-glass-amber text-white'
          : tone === 'terracotta'
            ? 'dd-glass-terracotta text-white'
            : 'dd-glass-card text-[#18181A]';

  return (
    <button
      type="button"
      onClick={onClick}
      className={`relative overflow-hidden rounded-[26px] ${toneClass} p-3.5 text-left flex flex-col justify-between min-h-[124px] active:scale-[0.98] transition-transform`}
    >
      {/* Subtle Dotted Orbital Arc Motif Matching Reference Card */}
      <svg
        aria-hidden="true"
        viewBox="0 0 64 64"
        className="pointer-events-none absolute -right-1 top-1/2 -translate-y-1/2 w-[56px] h-[56px] opacity-85"
      >
        <circle
          cx="34"
          cy="32"
          r="20"
          fill="none"
          stroke={isLightSurface ? 'rgba(24,24,26,0.22)' : 'rgba(255,255,255,0.45)'}
          strokeWidth="1.2"
          strokeDasharray="2 3.5"
        />
        <circle
          cx="24"
          cy="32"
          r="11"
          fill="none"
          stroke={isLightSurface ? 'rgba(24,24,26,0.3)' : 'rgba(255,255,255,0.55)'}
          strokeWidth="1"
        />
      </svg>

      <div className="relative z-10 flex items-baseline gap-1 tabular-nums">
        <span
          className={`font-dot text-[28px] leading-none ${
            isLightSurface ? 'text-[#18181A]' : 'text-white'
          }`}
        >
          {value}
        </span>
        {unit && (
          <span
            className={`text-[12px] font-light ${
              isLightSurface ? 'text-[#706E67]' : 'text-white/75'
            }`}
          >
            {unit}
          </span>
        )}
      </div>

      <p
        className={`relative z-10 text-[11.5px] font-normal leading-snug pr-6 mt-2 ${
          isLightSurface ? 'text-[#706E67]' : 'text-white/85'
        }`}
      >
        {caption}
      </p>
    </button>
  );
};

/* Reference-Matched Venn Orbital Dotted Gauge & Dashed Transfer Connector */
export const GlassDotTrackGauge: React.FC<{
  leftValue: string;
  leftLabel: string;
  centerLabel: string;
  rightValue: string;
  rightLabel: string;
  darkText?: boolean;
}> = ({ leftValue, leftLabel, centerLabel, rightValue, rightLabel, darkText = false }) => (
  <div className="space-y-2">
    {/* Orbital Venn Rings with Clean Dashed Connector Between Nodes */}
    <div className="relative h-[42px] flex items-center justify-center gap-1.5">
      <div
        className={`w-[36px] h-[36px] rounded-full border shrink-0 ${
          darkText ? 'border-[#18181A]/25' : 'border-white/55'
        } flex items-center justify-center`}
      >
        <div
          className={`w-[20px] h-[20px] rounded-full border border-dotted ${
            darkText ? 'border-[#18181A]/25' : 'border-white/50'
          }`}
        />
      </div>
      <div className="flex items-center shrink-0" aria-hidden="true">
        <span
          className={`w-[22px] border-t border-dashed ${
            darkText ? 'border-[#18181A]/45' : 'border-white/80'
          }`}
        />
        <span
          className={`w-1.5 h-1.5 rounded-full ${
            darkText ? 'bg-[#18181A]/60' : 'bg-white/90'
          }`}
        />
      </div>
      <div
        className={`min-w-[68px] h-[38px] rounded-full border border-dotted ${
          darkText ? 'border-[#18181A]/28 bg-[#18181A]/[0.04]' : 'border-white/55 bg-white/[0.14]'
        } flex items-center justify-center px-3`}
      >
        <span
          className={`text-[10.5px] font-normal tracking-[-0.01em] whitespace-nowrap ${
            darkText ? 'text-[#18181A]' : 'text-white'
          }`}
        >
          {centerLabel}
        </span>
      </div>
    </div>

    {/* Nested Frosted Spec Bar with Center Horizontal Tick */}
    <div
      className={`rounded-[16px] px-3.5 py-2 flex items-center justify-between gap-2 ${
        darkText
          ? 'bg-white/75 border border-[#18181A]/[0.08]'
          : 'bg-white/[0.16] border border-white/25'
      }`}
    >
      <div className="shrink-0">
        <p className={`text-[10px] ${darkText ? 'text-[#706E67]' : 'text-white/72'}`}>{leftLabel}</p>
        <p className={`font-dot text-[17px] leading-none mt-0.5 ${darkText ? 'text-[#18181A]' : 'text-white'}`}>
          {leftValue}
        </p>
      </div>

      <span
        aria-hidden="true"
        className={`w-3.5 h-[1.5px] rounded-full ${darkText ? 'bg-[#18181A]/45' : 'bg-white/80'}`}
      />

      <div className="shrink-0 text-right">
        <p className={`text-[10px] ${darkText ? 'text-[#706E67]' : 'text-white/72'}`}>{rightLabel}</p>
        <p className={`font-dot text-[17px] leading-none mt-0.5 ${darkText ? 'text-[#18181A]' : 'text-white'}`}>
          {rightValue}
        </p>
      </div>
    </div>
  </div>
);

/* Frosted Cream / Acid-Lime Bottom Pill CTA */
export const GlassActionBarCTA: React.FC<{
  label: string;
  onClick: () => void;
  className?: string;
}> = ({ label, onClick, className = '' }) => (
  <button
    type="button"
    onClick={onClick}
    className={`w-full h-[54px] rounded-full dd-dock-glass p-[5px] flex items-center justify-between hover:brightness-105 active:scale-[0.985] transition-all ${className}`}
  >
    <span className="dd-icon-orb w-[44px] h-[44px] rounded-full text-[#18181A] flex items-center justify-center shrink-0">
      <ArrowRight className="w-[18px] h-[18px]" />
    </span>
    <span className="text-[13.5px] font-medium tracking-[-0.01em] text-[#18181A] truncate px-2">
      {label}
    </span>
    <span className="pr-3.5 flex items-center gap-1 shrink-0" aria-hidden="true">
      <span className="w-1 h-1 rounded-full bg-[#18181A]/25" />
      <span className="w-1 h-1 rounded-full bg-[#18181A]/50" />
      <span className="w-1 h-1 rounded-full bg-[#18181A]" />
    </span>
  </button>
);

/* Inline Frosted Pearl Headline Pill */
export const GlassInlinePill: React.FC<{
  label: string;
}> = ({ label }) => (
  <span className="inline-flex items-center gap-1.5 align-middle mx-1 px-3 py-1 rounded-full dd-glass-pill text-[14px] font-normal tracking-[-0.01em] text-[#18181A]">
    <span className="w-3.5 h-3.5 rounded-full bg-gradient-to-tr from-[#BA2D78] via-[#D3B492] to-[#E2F17E] inline-block shadow-xs" />
    <span>{label}</span>
  </span>
);

export const ProductCard: React.FC<{
  product: Product;
  isWishlisted: boolean;
  onSelect: () => void;
  onToggleWishlist: () => void;
  glass?: boolean;
}> = ({ product, isWishlisted, onSelect, onToggleWishlist }) => (
  <article className="group relative h-full flex flex-col rounded-[28px] dd-glass-card overflow-hidden p-2">
    <div className="relative aspect-[3/3.9] w-full shrink-0 overflow-hidden rounded-[22px] bg-[#ECE9E0]">
      <button
        type="button"
        onClick={onSelect}
        className="w-full h-full block text-left focus-visible:outline-2 focus-visible:outline-[#18181A]"
      >
        <DaydreamImage
          src={product.image}
          alt={product.name}
          fallbackLabel={product.name}
          className="w-full h-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.04]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#18181A]/28 via-transparent to-transparent"
        />
      </button>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation();
          onToggleWishlist();
        }}
        aria-label={isWishlisted ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
        className={`absolute top-2.5 right-2.5 w-[36px] h-[36px] rounded-full flex items-center justify-center shadow-xs active:scale-90 transition-transform ${
          isWishlisted ? 'dd-icon-orb-obsidian text-white' : 'dd-icon-orb text-[#18181A]'
        }`}
      >
        <Heart
          className={`w-4 h-4 ${
            isWishlisted ? 'fill-[#BA2D78] text-[#BA2D78]' : ''
          }`}
        />
      </button>

      {/* Subtle Color Swatch Glass Dot */}
      <span
        aria-hidden="true"
        className="absolute bottom-2.5 left-2.5 h-6 px-2 rounded-full bg-white/82 backdrop-blur-md border border-white/90 inline-flex items-center gap-1.5"
      >
        <span
          className="w-2.5 h-2.5 rounded-full border border-black/15"
          style={{ backgroundColor: product.colorHex }}
        />
        <span className="text-[9.5px] font-medium text-[#18181A] truncate max-w-[78px]">
          {product.category}
        </span>
      </span>
    </div>

    {/* Sculpted Frosted Analytics-Inspired Info Tile */}
    <button
      type="button"
      onClick={onSelect}
      className="relative mt-2 flex-1 w-full flex flex-col justify-between rounded-[20px] p-2.5 text-left overflow-hidden bg-gradient-to-br from-white/90 via-[#F8F4EC]/85 to-[#EFE6D8]/85 border border-white/90 shadow-[inset_0_1px_1px_rgba(255,255,255,0.95)] focus-visible:outline-2 focus-visible:outline-[#18181A]"
    >
      <span
        aria-hidden="true"
        className="pointer-events-none absolute -right-4 -bottom-5 w-20 h-20 rounded-full opacity-55 blur-md"
        style={{
          background: `radial-gradient(circle, ${product.colorHex}45 0%, rgba(211,180,146,0.28) 55%, transparent 75%)`,
        }}
      />
      <div className="relative z-10 w-full flex items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <span className="block text-[10px] font-medium tracking-[0.02em] text-[#706E67] truncate">
            {product.brand}
          </span>
          <span className="line-clamp-2 min-h-[36px] text-[13px] font-normal text-[#18181A] leading-[18px] tracking-[-0.015em] mt-0.5">
            {product.name}
          </span>
        </div>
        <span className="dd-icon-orb w-[28px] h-[28px] rounded-full flex items-center justify-center text-[#18181A] shrink-0">
          <ArrowUpRight className="w-3.5 h-3.5" />
        </span>
      </div>

      <div className="relative z-10 w-full flex items-baseline justify-between pt-2 tabular-nums">
        <div className="flex items-baseline gap-1.5">
          <span className="font-dot text-[17px] leading-none text-[#18181A]">
            ${product.price}
          </span>
          {product.originalPrice && (
            <span className="text-[10.5px] text-[#706E67] line-through">
              ${product.originalPrice}
            </span>
          )}
        </div>
        <span className="text-[10px] font-medium text-[#BA2D78]">
          {product.rating.toFixed(1)}★
        </span>
      </div>
    </button>
  </article>
);

export const LoadingSkeletonView: React.FC<{ label?: string }> = ({
  label = 'Curating your editorial selection...',
}) => (
  <div className="px-[18px] py-6 space-y-4 animate-pulse">
    <div className="h-5 w-44 rounded-full bg-[#18181A]/[0.08]" />
    <div className="h-[220px] w-full rounded-[28px] dd-glass-card" />
    <div className="grid grid-cols-2 gap-3">
      <div className="rounded-[24px] dd-glass-card p-3 space-y-2.5">
        <div className="aspect-[3/4] rounded-[18px] bg-[#18181A]/[0.06]" />
        <div className="h-3 w-20 rounded-full bg-[#18181A]/[0.08]" />
        <div className="h-3.5 w-28 rounded-full bg-[#18181A]/[0.06]" />
      </div>
      <div className="rounded-[24px] dd-glass-card p-3 space-y-2.5">
        <div className="aspect-[3/4] rounded-[18px] bg-[#18181A]/[0.06]" />
        <div className="h-3 w-20 rounded-full bg-[#18181A]/[0.08]" />
        <div className="h-3.5 w-28 rounded-full bg-[#18181A]/[0.06]" />
      </div>
    </div>
    <p className="text-center text-[12px] text-[#706E67]">{label}</p>
  </div>
);

export const EmptyStateCard: React.FC<{
  title: string;
  description: string;
  actionLabel: string;
  onAction: () => void;
}> = ({ title, description, actionLabel, onAction }) => (
  <div className="mx-[18px] my-6 rounded-[28px] dd-glass-card p-6 text-center space-y-3">
    <div className="dd-icon-orb w-12 h-12 mx-auto rounded-full flex items-center justify-center text-[#18181A]">
      <Shirt className="w-5 h-5" />
    </div>
    <h2 className="text-[20px] font-light tracking-[-0.02em] text-[#18181A] leading-tight">
      {title}
    </h2>
    <p className="text-[13px] leading-relaxed text-[#706E67]">{description}</p>
    <button
      type="button"
      onClick={onAction}
      className="mt-2 inline-flex h-[46px] items-center justify-center rounded-full bg-[#18181A] px-7 text-[13px] font-medium text-white hover:opacity-90 active:scale-95 transition-all"
    >
      {actionLabel}
    </button>
  </div>
);

export const ErrorStateCard: React.FC<{
  title?: string;
  description?: string;
  onRetry: () => void;
}> = ({
  title = 'Connection Interrupted',
  description = 'We could not refresh this look right now. Your saved pieces and bag remain safe.',
  onRetry,
}) => (
  <div className="mx-[18px] my-6 rounded-[28px] dd-glass-card p-6 text-center space-y-3">
    <div className="dd-icon-orb w-12 h-12 mx-auto rounded-full flex items-center justify-center text-[#BA2D78]">
      <AlertCircle className="w-5 h-5" />
    </div>
    <h2 className="text-[20px] font-light tracking-[-0.02em] text-[#18181A]">{title}</h2>
    <p className="text-[13px] leading-relaxed text-[#706E67]">{description}</p>
    <button
      type="button"
      onClick={onRetry}
      className="inline-flex h-[46px] items-center justify-center gap-2 rounded-full bg-[#18181A] px-6 text-[13px] font-medium text-white hover:opacity-90 active:scale-95 transition-all"
    >
      <RefreshCw className="w-4 h-4" />
      <span>Retry Connection</span>
    </button>
  </div>
);

export const SuccessNotice: React.FC<{ title: string; subtitle: string }> = ({
  title,
  subtitle,
}) => (
  <div className="rounded-[22px] dd-glass-card p-4 flex items-start gap-3">
    <span className="dd-icon-orb w-8 h-8 rounded-full flex items-center justify-center text-[#BA2D78] shrink-0">
      <CheckCircle2 className="w-4 h-4" />
    </span>
    <div className="min-w-0">
      <p className="text-[13px] font-medium text-[#18181A]">{title}</p>
      <p className="text-[12px] text-[#706E67] mt-0.5">{subtitle}</p>
    </div>
  </div>
);
