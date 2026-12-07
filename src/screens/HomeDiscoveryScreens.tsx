import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Bell,
  Calendar,
  Camera,
  Check,
  Heart,
  MessageSquare,
  Minus,
  Plus,
  Search,
  SlidersHorizontal,
  Sparkles,
  Star,
} from '../components/DaydreamIcons';
import { DAYDREAM_MEDIA, PRODUCTS, UNSPLASH_FASHION } from '../data/daydreamData';
import { DaydreamImage } from '../components/DaydreamImage';
import {
  BottomNav,
  ChromeSealBadge,
  DaydreamActions,
  DaydreamAppState,
  DaydreamMonogram,
  EmptyStateCard,
  ErrorStateCard,
  FloatingActionPill,
  GlassActionBarCTA,
  GlassDotTrackGauge,
  GlassMetricCapsule,
  LoadingSkeletonView,
  MobileHeader,
  MorphAddToBagCTA,
  PixelArrowPillCTA,
  ProductCard,
  SeamlessLoopVideo,
  StickyBottomBar,
} from '../components/MobilePrimitives';

const ATELIER_CARD_VIDEO_SRC = '/assets/daydream_atelier_card.mp4';
const ATELIER_CARD_POSTER_SRC = '/assets/daydream_atelier_card_poster.jpg';

const CATEGORIES = [
  { name: 'All', count: PRODUCTS.length, image: DAYDREAM_MEDIA.hero },
  {
    name: 'Dresses',
    count: PRODUCTS.filter((p) => p.category === 'Dresses').length,
    image: UNSPLASH_FASHION.scarletGown,
  },
  {
    name: 'Coats',
    count: PRODUCTS.filter((p) => p.category === 'Coats').length,
    image: UNSPLASH_FASHION.milanoOvercoat,
  },
  {
    name: 'Tailoring',
    count: PRODUCTS.filter((p) => p.category === 'Tailoring').length,
    image: UNSPLASH_FASHION.windowpaneSet,
  },
  {
    name: 'Knitwear',
    count: PRODUCTS.filter((p) => p.category === 'Knitwear').length,
    image: DAYDREAM_MEDIA.cashmereKnit,
  },
  {
    name: 'Footwear',
    count: PRODUCTS.filter((p) => p.category === 'Footwear').length,
    image: UNSPLASH_FASHION.botanicalHeels,
  },
  {
    name: 'Bags',
    count: PRODUCTS.filter((p) => p.category === 'Bags').length,
    image: UNSPLASH_FASHION.crimsonBag,
  },
];

const COLLECTIONS = [
  {
    name: 'Autumn Atelier',
    subtitle: 'Warm ivory silk coats, burnished oxblood calfskin & architectural lines.',
    pieces: `${PRODUCTS.filter((p) => p.collection === 'Autumn Atelier').length} Pieces`,
    image: DAYDREAM_MEDIA.hero,
  },
  {
    name: 'Midnight Couture',
    subtitle: 'Scarlet duchess satin gowns, hand-beaded silhouettes & evening drama.',
    pieces: `${PRODUCTS.filter((p) => p.collection === 'Midnight Couture').length} Pieces`,
    image: UNSPLASH_FASHION.scarletGown,
  },
  {
    name: 'Riviera Resort',
    subtitle: 'Sunlit botanical silk wraps, scalloped eyelet & effortless coastal dresses.',
    pieces: `${PRODUCTS.filter((p) => p.collection === 'Riviera Resort').length} Pieces`,
    image: UNSPLASH_FASHION.rivieraWrap,
  },
  {
    name: 'Milano Atelier',
    subtitle: 'Powder-blue double-faced wool coats, lacquered bags & satin stilettos.',
    pieces: `${PRODUCTS.filter((p) => p.collection === 'Milano Atelier').length} Pieces`,
    image: UNSPLASH_FASHION.milanoOvercoat,
  },
  {
    name: 'Evening Silk',
    subtitle: 'Sculpted off-shoulder silhouettes, bias-cut charmeuse & candlelight poise.',
    pieces: `${PRODUCTS.filter((p) => p.collection === 'Evening Silk').length} Pieces`,
    image: UNSPLASH_FASHION.plumCocktail,
  },
  {
    name: 'Parisian Poise',
    subtitle: 'Left-bank windowpane checks, striped silk shirting & crisp pleated skirts.',
    pieces: `${PRODUCTS.filter((p) => p.collection === 'Parisian Poise').length} Pieces`,
    image: UNSPLASH_FASHION.windowpaneSet,
  },
  {
    name: 'Architectural Wool',
    subtitle: 'Sculpted horn-button blazers & wide-leg pleats spun in Northern Italy.',
    pieces: `${PRODUCTS.filter((p) => p.collection === 'Architectural Wool').length} Pieces`,
    image: DAYDREAM_MEDIA.camelBlazer,
  },
  {
    name: 'Quiet Luxury',
    subtitle: 'Grade-A oatmeal cashmere, velvet suede bags & unhurried everyday elegance.',
    pieces: `${PRODUCTS.filter((p) => p.collection === 'Quiet Luxury').length} Pieces`,
    image: DAYDREAM_MEDIA.cashmereKnit,
  },
];

export const HomeDiscoveryScreens: React.FC<{
  state: DaydreamAppState;
  actions: DaydreamActions;
}> = ({ state, actions }) => {
  const [selectedSize, setSelectedSize] = useState<string>('S');
  const [selectedSwatchByProduct, setSelectedSwatchByProduct] = useState<Record<string, string>>(
    {}
  );
  const [justAddedId, setJustAddedId] = useState<string | null>(null);
  const [homeTab, setHomeTab] = useState<'curated' | 'atelier'>('curated');
  const [curatedCollection, setCuratedCollection] = useState<string>('All');

  const product = useMemo(
    () => PRODUCTS.find((p) => p.id === state.selectedProductId) || PRODUCTS[0],
    [state.selectedProductId]
  );

  const bagCount = useMemo(
    () => state.bag.reduce((sum, item) => sum + item.quantity, 0),
    [state.bag]
  );

  const unreadCount = useMemo(
    () => state.notifications.filter((n) => n.unread).length,
    [state.notifications]
  );

  const filteredProducts = useMemo(() => {
    return PRODUCTS.filter((p) => {
      if (state.selectedCategory !== 'All' && p.category !== state.selectedCategory) return false;
      if (state.selectedCollection !== 'All' && p.collection !== state.selectedCollection)
        return false;
      if (p.price > state.filterMaxPrice) return false;
      if (
        state.filterColor !== 'All' &&
        !p.colorName.toLowerCase().includes(state.filterColor.toLowerCase())
      ) {
        return false;
      }
      if (state.filterSize !== 'All' && !p.sizes.includes(state.filterSize)) return false;
      if (state.searchQuery.trim()) {
        const q = state.searchQuery.toLowerCase();
        return (
          p.name.toLowerCase().includes(q) ||
          p.brand.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q) ||
          p.colorName.toLowerCase().includes(q)
        );
      }
      return true;
    }).sort((a, b) => {
      if (state.sortBy === 'price-asc') return a.price - b.price;
      if (state.sortBy === 'price-desc') return b.price - a.price;
      return 0;
    });
  }, [
    state.filterColor,
    state.filterMaxPrice,
    state.filterSize,
    state.searchQuery,
    state.selectedCategory,
    state.selectedCollection,
    state.sortBy,
  ]);

  if (
    state.uiState === 'loading' &&
    ['home-dashboard', 'explore-fashion', 'search-results'].includes(state.currentScreen)
  ) {
    return (
      <div className="min-h-full bg-pearl-atmosphere flex flex-col justify-between">
        <div>
          <MobileHeader title="Daydream" actions={actions} state={state} showSearch showBell />
          <LoadingSkeletonView label="Refreshing editorial atelier feed..." />
        </div>
        <BottomNav activeTab="home" actions={actions} />
      </div>
    );
  }

  if (
    state.uiState === 'error' &&
    ['home-dashboard', 'explore-fashion', 'search-results'].includes(state.currentScreen)
  ) {
    return (
      <div className="min-h-full bg-pearl-atmosphere flex flex-col justify-between">
        <div>
          <MobileHeader title="Daydream" actions={actions} state={state} showSearch showBell />
          <ErrorStateCard onRetry={() => actions.setUiState('default')} />
        </div>
        <BottomNav activeTab="home" actions={actions} />
      </div>
    );
  }

  switch (state.currentScreen) {
    // 12. Home Dashboard (Warm Cream Silk + Dot-Matrix KPIs + Berry-Magenta & Slate-Caramel Glass + Preserved Atelier Video)
    case 'home-dashboard': {
      const todayOutfit = state.outfits[0];
      const triggeredAlerts = state.alerts.filter((a) => a.triggered).length;

      return (
        <div className="min-h-full bg-pearl-atmosphere text-[#18181A] flex flex-col">
          {/* Seamless Silk Header */}
          <header className="sticky top-0 z-20 shrink-0 px-[18px] pt-2.5 pb-2.5 flex items-center justify-between bg-[#FAF8F2]">
            <button
              type="button"
              onClick={() => actions.navigate('splash')}
              aria-label="Daydream Atelier Splash"
              className="flex items-center gap-2.5 text-[#18181A] hover:opacity-80 active:scale-95 transition-all"
            >
              <span className="dd-lime-underglow dd-icon-orb w-[40px] h-[40px] rounded-full flex items-center justify-center">
                <DaydreamMonogram className="w-[20px] h-[20px] text-[#18181A]" />
              </span>
              <span className="text-[20px] font-light tracking-[-0.03em] text-[#18181A]">
                Daydream
              </span>
            </button>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => actions.navigate('search')}
                aria-label="Search pieces"
                className="dd-lime-underglow dd-icon-orb w-[40px] h-[40px] rounded-full flex items-center justify-center text-[#18181A] hover:brightness-105 active:scale-95 transition-all"
              >
                <Search className="w-[17px] h-[17px]" />
              </button>
              <button
                type="button"
                onClick={() => actions.navigate('notification-center')}
                aria-label="Notifications"
                className="dd-lime-underglow dd-icon-orb relative w-[40px] h-[40px] rounded-full flex items-center justify-center text-[#18181A] hover:brightness-105 active:scale-95 transition-all"
              >
                <Bell className="w-[17px] h-[17px]" />
                {unreadCount > 0 && (
                  <span className="absolute -top-0.5 -right-0.5 min-w-[16px] h-[16px] px-1 rounded-full bg-[#BA2D78] text-white font-dot text-[9.5px] flex items-center justify-center">
                    {unreadCount}
                  </span>
                )}
              </button>
              <button
                type="button"
                onClick={() => actions.navigate('my-profile')}
                aria-label="Open profile"
                className="dd-lime-underglow relative w-[40px] h-[40px] rounded-full p-[2px] bg-white border border-white/90 shadow-xs active:scale-95 transition-transform"
              >
                <DaydreamImage
                  src={state.user.avatar}
                  alt={state.user.name}
                  className="w-full h-full rounded-full object-cover object-top"
                />
                {bagCount > 0 && (
                  <span className="absolute -bottom-0.5 -right-0.5 min-w-[16px] h-[16px] px-1 rounded-full bg-[#18181A] text-white font-dot text-[9px] flex items-center justify-center border border-[#FAF8F2]">
                    {bagCount}
                  </span>
                )}
              </button>
            </div>
          </header>

          <div className="flex-1 px-[18px] pt-3.5 pb-24 space-y-4">
            {/* Reference-Matched Top Inline Dot-Matrix Stat Strip + Segmented Toggle */}
            <div className="flex items-end justify-between gap-3 animate-dd-stagger">
              <div className="flex items-center gap-5">
                <button
                  type="button"
                  onClick={() => actions.navigate('my-wardrobe')}
                  className="text-left group"
                >
                  <p className="text-[10.5px] text-[#706E67] font-normal">Wardrobe</p>
                  <p className="font-dot text-[27px] leading-none text-[#18181A] mt-1 group-hover:text-[#BA2D78] transition-colors">
                    {String(state.wardrobe.length + PRODUCTS.length).padStart(2, '0')}
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => actions.navigate('saved-outfits')}
                  className="text-left group"
                >
                  <p className="text-[10.5px] text-[#706E67] font-normal">Looks</p>
                  <p className="font-dot text-[27px] leading-none text-[#18181A] mt-1 group-hover:text-[#BA2D78] transition-colors">
                    {String(state.outfits.length).padStart(2, '0')}
                  </p>
                </button>
                <button
                  type="button"
                  onClick={() => actions.navigate('price-alerts')}
                  className="text-left group"
                >
                  <p className="text-[10.5px] text-[#706E67] font-normal">Drops</p>
                  <p className="font-dot text-[27px] leading-none text-[#18181A] mt-1 group-hover:text-[#BA2D78] transition-colors">
                    {String(triggeredAlerts || 2).padStart(2, '0')}
                  </p>
                </button>
              </div>

              <div className="inline-flex items-center p-1 rounded-full bg-[#ECE9E0]/90 border border-white/80 shrink-0">
                <button
                  type="button"
                  onClick={() => setHomeTab('curated')}
                  className={`h-[30px] px-3 rounded-full text-[11px] font-medium transition-all ${
                    homeTab === 'curated'
                      ? 'bg-white text-[#18181A] shadow-xs'
                      : 'text-[#706E67]'
                  }`}
                >
                  For You
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setHomeTab('atelier');
                    actions.navigate('explore-fashion');
                  }}
                  className={`h-[30px] px-3 rounded-full text-[11px] font-medium transition-all ${
                    homeTab === 'atelier'
                      ? 'bg-white text-[#18181A] shadow-xs'
                      : 'text-[#706E67]'
                  }`}
                >
                  Items
                </button>
              </div>
            </div>

            {/* Berry-Magenta Highlight Card + Dual Vertical Pill Capsules (Matching Reference Image Right Cluster) */}
            <div className="flex items-stretch gap-2.5 animate-dd-stagger-1">
              <button
                type="button"
                onClick={() => actions.openOutfit(todayOutfit.id)}
                className="flex-1 min-w-0 rounded-[26px] dd-glass-magenta p-4 text-left text-white flex flex-col justify-between shadow-lg active:scale-[0.985] transition-transform"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[16px] font-light tracking-[-0.02em] truncate">
                    {todayOutfit.title}
                  </span>
                  <ArrowUpRight className="w-4 h-4 text-white/85 shrink-0" />
                </div>

                {/* Nested Frosted Spec Strip with Center Horizontal Dash */}
                <div className="mt-3.5 rounded-[16px] bg-white/[0.15] border border-white/25 px-3 py-2 flex items-center justify-between">
                  <div>
                    <p className="text-[9.5px] text-white/75">Style SKU</p>
                    <p className="font-dot text-[17px] leading-none text-white mt-0.5">
                      DD{todayOutfit.matchScore}
                    </p>
                  </div>
                  <span aria-hidden="true" className="w-3 h-[1.5px] rounded-full bg-white/85" />
                  <div className="text-right">
                    <p className="text-[9.5px] text-white/75">Look Total</p>
                    <p className="font-dot text-[17px] leading-none text-white mt-0.5">
                      $890
                    </p>
                  </div>
                </div>
              </button>

              {/* Tall Vertical Pill Action Capsules (Frosted Pearl + Deep Obsidian) */}
              <div className="flex items-stretch gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => actions.navigate('ai-stylist-chat')}
                  aria-label="Open AI Stylist Chat"
                  className="dd-icon-orb w-[46px] rounded-full flex items-center justify-center text-[#18181A] hover:brightness-105 active:scale-95 transition-all"
                >
                  <MessageSquare className="w-[18px] h-[18px]" />
                </button>
                <button
                  type="button"
                  onClick={() => actions.navigate('virtual-tryon-intro')}
                  aria-label="Launch Virtual Try-On"
                  className="dd-icon-orb-obsidian w-[46px] rounded-full flex items-center justify-center text-white hover:brightness-110 active:scale-95 transition-all"
                >
                  <Camera className="w-[18px] h-[18px]" />
                </button>
              </div>
            </div>

            {/* Signature Main Card: Your Atelier WITH Preserved Boutique Motion Video + Silk/Magenta/Chrome Glass Overlays */}
            <section className="relative overflow-hidden rounded-[30px] border border-[#18181A]/10 p-4 shadow-[0_22px_48px_-18px_rgba(24,24,26,0.22)] animate-dd-stagger-1 bg-[#EAE3D5]">
              {/* Preserved Boutique Motion Video Background */}
              <div aria-hidden="true" className="absolute inset-0 z-0 pointer-events-none">
                <SeamlessLoopVideo
                  src={ATELIER_CARD_VIDEO_SRC}
                  poster={ATELIER_CARD_POSTER_SRC}
                  bgColor="#E5DDD0"
                  ariaLabel="Daydream boutique showcase film"
                  objectPosition="object-[50%_20%]"
                />
                {/* Balanced Silk-Slate Translucent Scrim Keeping Video Clearly Visible */}
                <div className="absolute inset-0 bg-gradient-to-b from-[#FAF8F2]/36 via-transparent to-[#2D2A27]/58 z-[3]" />
              </div>

              <div className="relative z-10 space-y-3.5">
                {/* Top Strip: Curators + Chrome Scalloped Seal Badge */}
                <div className="flex items-start justify-between gap-2">
                  <div className="space-y-2.5">
                    <div className="flex items-center -space-x-2">
                      {[
                        DAYDREAM_MEDIA.hero,
                        DAYDREAM_MEDIA.trenchLookbook,
                        DAYDREAM_MEDIA.burgundySlip,
                      ].map((img, i) => (
                        <div
                          key={i}
                          className="w-[34px] h-[34px] rounded-full border-2 border-white overflow-hidden bg-white shadow-sm"
                        >
                          <DaydreamImage
                            src={img}
                            alt={`Curator ${i + 1}`}
                            className="w-full h-full object-cover"
                          />
                        </div>
                      ))}
                      <span className="w-[34px] h-[34px] rounded-full border-2 border-white bg-[#FAF8F2]/85 backdrop-blur-md font-dot text-[11px] text-[#18181A] flex items-center justify-center">
                        +{state.wardrobe.length}
                      </span>
                    </div>

                    {/* Editorial Frosted Warm Silk Header Plate Over Preserved Video */}
                    <div className="rounded-[22px] bg-[#FAF8F2]/76 backdrop-blur-[14px] border border-white/90 px-4 py-3 shadow-[0_12px_28px_-12px_rgba(24,24,26,0.22),inset_0_1px_1px_rgba(255,255,255,0.95)]">
                      <p className="flex items-center gap-1.5 text-[10px] tracking-[0.06em] uppercase text-[#706E67]">
                        <span
                          aria-hidden="true"
                          className="w-1.5 h-1.5 rounded-full bg-[#BA2D78]"
                        />
                        <span>
                          Updated <span className="font-dot text-[#BA2D78]">4m</span> ago
                        </span>
                      </p>
                      <h2 className="text-[22px] font-light tracking-[-0.025em] text-[#18181A] leading-none mt-1.5">
                        Your{' '}
                        <span className="font-medium tracking-[-0.03em] leading-none">
                          Atelier
                        </span>
                      </h2>
                    </div>
                  </div>

                  {/* Liquid Chrome / Mercury Scalloped Medallion */}
                  <ChromeSealBadge
                    kicker="Style DNA"
                    value={`${todayOutfit.matchScore}%`}
                    sublabel={`${state.wardrobe.length + PRODUCTS.length} Atelier Pieces`}
                    progressPct={todayOutfit.matchScore}
                    size="sm"
                    onClick={() => actions.navigate('ai-stylist-home')}
                  />
                </div>

                {/* Translucent Slate-Caramel Orbital Transfer Panel Over Video */}
                <div className="rounded-[24px] bg-[#61747A]/62 backdrop-blur-[10px] border border-white/40 p-3.5 text-white shadow-md">
                  <div className="flex items-center justify-between mb-1.5">
                    <span className="text-[13px] font-light">Atelier Fit &amp; Curation</span>
                    <button
                      type="button"
                      onClick={() => actions.navigate('filter-sort')}
                      className="text-[10.5px] text-white/80 hover:text-white flex items-center gap-1"
                    >
                      <SlidersHorizontal className="w-3 h-3" />
                      <span>Tune</span>
                    </button>
                  </div>
                  <GlassDotTrackGauge
                    leftValue={`DD-${todayOutfit.matchScore}`}
                    leftLabel="DNA Code"
                    centerLabel="Transfer"
                    rightValue="14°C"
                    rightLabel={state.user.city.split('·')[0].trim()}
                  />
                </div>

                {/* Signature Pixel Arrow Pill CTA */}
                <PixelArrowPillCTA
                  label="Open Virtual Fitting"
                  variant="burgundy"
                  onClick={() => actions.navigate('virtual-tryon-intro')}
                />
              </div>
            </section>

            {/* Dual Reference-Matched Saturated Glass Capsules (Slate-Caramel & Terracotta) */}
            <div className="grid grid-cols-2 gap-2.5 animate-dd-stagger-2">
              <GlassMetricCapsule
                tone="earth"
                value={String(todayOutfit.matchScore)}
                unit="%"
                caption={`Style Match · ${todayOutfit.title}`}
                onClick={() => actions.openOutfit(todayOutfit.id)}
              />
              <GlassMetricCapsule
                tone="terracotta"
                value={`+${triggeredAlerts || 2}`}
                unit="drops"
                caption={`Active Alerts · ${state.user.city.split('·')[0].trim()}`}
                onClick={() => actions.navigate('shopping-agent')}
              />
            </div>

            {/* Compact Frosted Pearl Wardrobe Planner Strip */}
            <section className="rounded-[24px] dd-glass-card p-3.5 flex items-center justify-between gap-3 animate-dd-stagger-2">
              <button
                type="button"
                onClick={() => actions.navigate('outfit-planner')}
                className="flex items-center gap-3 min-w-0 text-left"
              >
                <span className="dd-icon-orb-obsidian w-[42px] h-[42px] rounded-full text-white flex items-center justify-center shrink-0">
                  <Calendar className="w-[18px] h-[18px]" />
                </span>
                <div className="min-w-0">
                  <p className="text-[13.5px] font-medium text-[#18181A] truncate">
                    Wardrobe Planner
                  </p>
                  <p className="text-[11px] text-[#706E67] truncate">
                    {state.events.length} looks scheduled · {state.user.city}
                  </p>
                </div>
              </button>

              <div className="flex items-center gap-2 shrink-0">
                <button
                  type="button"
                  onClick={() => actions.navigate('ai-stylist-chat')}
                  aria-label="AI Stylist Chat"
                  className="dd-icon-orb w-[38px] h-[38px] rounded-full flex items-center justify-center text-[#18181A] hover:brightness-105 active:scale-95 transition-all"
                >
                  <Sparkles className="w-4 h-4 text-[#BA2D78]" />
                </button>
                <button
                  type="button"
                  onClick={() => actions.navigate('wishlist')}
                  aria-label="Wishlist"
                  className="dd-icon-orb w-[38px] h-[38px] rounded-full flex items-center justify-center text-[#18181A] hover:brightness-105 active:scale-95 transition-all"
                >
                  <Heart className="w-4 h-4 text-[#BA2D78]" />
                </button>
              </div>
            </section>

            {/* Curated Edit Grid with Collection Switcher */}
            <section className="space-y-3 pt-1 animate-dd-stagger-3">
              <div className="flex items-center justify-between">
                <h2 className="text-[18px] font-light tracking-[-0.02em] text-[#18181A]">
                  Curated For You
                </h2>
                <div className="flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => actions.navigate('trending-collections')}
                    className="text-[12px] font-medium text-[#706E67] hover:text-[#18181A] transition-colors"
                  >
                    Collections ({COLLECTIONS.length})
                  </button>
                  <button
                    type="button"
                    onClick={() => actions.navigate('explore-fashion')}
                    className="text-[12px] font-medium text-[#BA2D78] hover:opacity-75 transition-opacity"
                  >
                    Explore All ({PRODUCTS.length})
                  </button>
                </div>
              </div>

              <div className="flex items-center gap-2 overflow-x-auto no-scrollbar pb-0.5">
                {['All', ...COLLECTIONS.map((c) => c.name)].map((colName) => {
                  const active = curatedCollection === colName;
                  return (
                    <button
                      key={colName}
                      type="button"
                      onClick={() => setCuratedCollection(colName)}
                      className={`h-[30px] px-3 rounded-full text-[11.5px] font-medium shrink-0 transition-all ${
                        active
                          ? 'bg-[#18181A] text-white shadow-xs'
                          : 'bg-white/80 border border-[#18181A]/10 text-[#18181A]/80 hover:bg-white'
                      }`}
                    >
                      {colName}
                    </button>
                  );
                })}
              </div>

              <div className="grid grid-cols-2 gap-3">
                {(curatedCollection === 'All'
                  ? [
                      PRODUCTS[0],
                      PRODUCTS[8],
                      PRODUCTS[9],
                      PRODUCTS[10],
                      PRODUCTS[11],
                      PRODUCTS[12],
                      PRODUCTS[15],
                      PRODUCTS[18],
                    ].filter(Boolean)
                  : PRODUCTS.filter((p) => p.collection === curatedCollection)
                ).map((item) => (
                  <ProductCard
                    key={item.id}
                    product={item}
                    isWishlisted={state.wishlistIds.includes(item.id)}
                    onSelect={() => actions.openProduct(item.id)}
                    onToggleWishlist={() => actions.toggleWishlist(item.id)}
                  />
                ))}
              </div>
            </section>
          </div>

          <BottomNav activeTab="home" actions={actions} />
        </div>
      );
    }

    // 13. Explore Fashion
    case 'explore-fashion':
      return (
        <div className="min-h-full bg-pearl-atmosphere text-[#18181A] flex flex-col">
          <MobileHeader title="Explore Atelier" actions={actions} state={state} showSearch />
          <div className="flex-1 pb-24 space-y-5">
            <div className="px-[18px] pt-2 flex items-center gap-2 overflow-x-auto no-scrollbar animate-dd-stagger">
              <button
                type="button"
                onClick={() => actions.navigate('fashion-categories')}
                className="h-[36px] px-4 rounded-full dd-glass-pill text-[12px] font-normal text-[#18181A] shrink-0"
              >
                Categories
              </button>
              <button
                type="button"
                onClick={() => actions.navigate('trending-collections')}
                className="h-[36px] px-4 rounded-full dd-glass-pill text-[12px] font-normal text-[#18181A] shrink-0"
              >
                Collections
              </button>
              <button
                type="button"
                onClick={() => actions.navigate('filter-sort')}
                className="h-[36px] px-4 rounded-full dd-pill-lime text-[12px] font-medium text-[#18181A] flex items-center gap-1.5 ml-auto shrink-0"
              >
                <SlidersHorizontal className="w-3.5 h-3.5" />
                <span>Filter</span>
              </button>
            </div>

            {/* Asymmetric Silk Bento Lookbook Showcase */}
            <div className="px-[18px] animate-dd-stagger-1">
              <div className="rounded-[28px] dd-glass-card p-2.5 flex gap-2.5 h-[264px]">
                <button
                  type="button"
                  onClick={() => actions.openProduct('prod-gabardine-trench')}
                  className="flex-[1.25] min-w-0 h-full rounded-[20px] overflow-hidden relative text-left bg-[#ECE9E0]"
                >
                  <DaydreamImage
                    src={DAYDREAM_MEDIA.trenchLookbook}
                    alt="Parisian trench story"
                    className="w-full h-full object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                  <span className="absolute top-2.5 left-2.5 px-2.5 py-1 rounded-full bg-white/90 text-[#18181A] font-dot text-[10px]">
                    04
                  </span>
                  <div className="absolute bottom-3 left-3 right-3 text-white">
                    <p className="text-[16px] font-light leading-tight tracking-[-0.02em]">
                      Limestone Gallery
                    </p>
                    <p className="text-[11px] text-white/80 mt-0.5">Maison Aurelia</p>
                  </div>
                </button>
                <div className="flex-1 min-w-0 h-full flex flex-col gap-2.5">
                  <button
                    type="button"
                    onClick={() => actions.openProduct('prod-camel-blazer')}
                    className="flex-1 min-h-0 rounded-[18px] overflow-hidden relative text-left bg-[#ECE9E0]"
                  >
                    <DaydreamImage
                      src={DAYDREAM_MEDIA.camelBlazer}
                      alt="Wool blazer"
                      className="w-full h-full object-cover object-top"
                    />
                  </button>
                  <button
                    type="button"
                    onClick={() => actions.openProduct('prod-burgundy-loafers')}
                    className="h-[104px] shrink-0 rounded-[18px] overflow-hidden relative text-left bg-[#ECE9E0]"
                  >
                    <DaydreamImage
                      src={DAYDREAM_MEDIA.leatherLoafers}
                      alt="Oxblood loafers"
                      className="w-full h-full object-cover object-center"
                    />
                  </button>
                </div>
              </div>
            </div>

            <section className="px-[18px] space-y-3 animate-dd-stagger-2">
              <div className="flex items-center justify-between">
                <h2 className="text-[18px] font-light tracking-[-0.02em] text-[#18181A]">
                  New Arrivals
                </h2>
                <span className="font-dot text-[13px] text-[#706E67]">
                  {PRODUCTS.length} pcs
                </span>
              </div>
              <div className="grid grid-cols-2 gap-3">
                {PRODUCTS.map((item) => (
                  <ProductCard
                    key={item.id}
                    product={item}
                    isWishlisted={state.wishlistIds.includes(item.id)}
                    onSelect={() => actions.openProduct(item.id)}
                    onToggleWishlist={() => actions.toggleWishlist(item.id)}
                  />
                ))}
              </div>
            </section>
          </div>

          <FloatingActionPill
            label={bagCount > 0 ? `Go to bag (${bagCount})` : 'AI Stylist Studio'}
            onBack={actions.goBack}
            onAction={() =>
              actions.navigate(bagCount > 0 ? 'shopping-bag' : 'ai-stylist-home')
            }
          />
        </div>
      );

    // 14. Fashion Categories
    case 'fashion-categories':
      return (
        <div className="min-h-full bg-pearl-atmosphere text-[#18181A] flex flex-col">
          <MobileHeader
            title="Categories"
            onBack={actions.goBack}
            actions={actions}
            state={state}
            showSearch
          />
          <div className="flex-1 px-[18px] py-3 pb-24 space-y-3">
            <p className="text-[13px] text-[#706E67] animate-dd-stagger">
              Select a garment discipline to browse curated atelier releases.
            </p>
            <div className="space-y-2.5 animate-dd-stagger-1">
              {CATEGORIES.map((cat) => (
                <button
                  key={cat.name}
                  type="button"
                  onClick={() =>
                    actions.navigate('search-results', {
                      selectedCategory: cat.name,
                      selectedCollection: 'All',
                      searchQuery: '',
                    })
                  }
                  className="w-full h-[84px] rounded-[24px] dd-glass-card overflow-hidden flex items-center justify-between pr-4 hover:bg-white active:scale-[0.985] transition-all"
                >
                  <div className="flex items-center gap-3.5 h-full">
                    <div className="w-[74px] h-full bg-[#ECE9E0] shrink-0">
                      <DaydreamImage
                        src={cat.image}
                        alt={cat.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="text-left">
                      <p className="text-[18px] font-light tracking-[-0.02em] text-[#18181A]">
                        {cat.name}
                      </p>
                      <p className="font-dot text-[12px] text-[#706E67]">
                        {cat.count} pieces
                      </p>
                    </div>
                  </div>
                  <span className="dd-icon-orb w-9 h-9 rounded-full flex items-center justify-center text-[#18181A]">
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </button>
              ))}
            </div>
          </div>
          <BottomNav activeTab="explore" actions={actions} />
        </div>
      );

    // 15. Trending Collections
    case 'trending-collections':
      return (
        <div className="min-h-full bg-pearl-atmosphere text-[#18181A] flex flex-col">
          <MobileHeader
            title="Trending Collections"
            onBack={actions.goBack}
            actions={actions}
            state={state}
            showSearch
          />
          <div className="flex-1 px-[18px] py-3 pb-24 space-y-3.5 animate-dd-stagger">
            {COLLECTIONS.map((col, idx) => (
              <button
                key={col.name}
                type="button"
                onClick={() =>
                  actions.navigate('search-results', {
                    selectedCollection: col.name,
                    selectedCategory: 'All',
                    searchQuery: '',
                  })
                }
                className="w-full rounded-[26px] overflow-hidden dd-glass-card text-left group"
              >
                <div className="relative h-[230px] overflow-hidden bg-[#ECE9E0]">
                  <DaydreamImage
                    src={col.image}
                    alt={col.name}
                    className="w-full h-full object-cover object-top transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4 flex items-end justify-between text-white">
                    <div>
                      <p className="font-dot text-[11px] text-white/85">
                        0{idx + 1} · {col.pieces}
                      </p>
                      <h2 className="text-[22px] font-light tracking-[-0.02em] leading-tight">
                        {col.name}
                      </h2>
                    </div>
                    <span className="dd-icon-orb-obsidian w-9 h-9 rounded-full text-white flex items-center justify-center shadow-sm">
                      <ArrowUpRight className="w-4 h-4" />
                    </span>
                  </div>
                </div>
                <p className="p-3.5 text-[12.5px] text-[#706E67] leading-relaxed">
                  {col.subtitle}
                </p>
              </button>
            ))}
          </div>
          <BottomNav activeTab="explore" actions={actions} />
        </div>
      );

    // 16. Search
    case 'search': {
      const quickTerms = ['Silk Coat', 'Burgundy Slip', 'Cashmere', 'Loafers', 'Blazer', 'Trench'];
      return (
        <div className="min-h-full bg-pearl-atmosphere text-[#18181A] flex flex-col">
          <MobileHeader
            title="Search Atelier"
            onBack={actions.goBack}
            actions={actions}
            state={state}
          />
          <div className="flex-1 px-[18px] py-3 pb-24 space-y-6">
            <form
              onSubmit={(e) => {
                e.preventDefault();
                actions.navigate('search-results', {
                  selectedCategory: 'All',
                  selectedCollection: 'All',
                });
              }}
              className="flex gap-2 animate-dd-stagger"
            >
              <input
                type="search"
                value={state.searchQuery}
                onChange={(e) => actions.updateState({ searchQuery: e.target.value })}
                placeholder="Search coats, silk, Maison Aurelia..."
                autoFocus
                className="flex-1 h-[48px] rounded-full bg-[#ECE9E0]/85 border border-[#18181A]/10 px-4 text-[13.5px] text-[#18181A] placeholder:text-[#706E67] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#BA2D78]/35"
              />
              <button
                type="submit"
                className="h-[48px] px-5 rounded-full dd-pill-lime text-[#18181A] text-[13px] font-medium"
              >
                Go
              </button>
            </form>

            <div className="animate-dd-stagger-1">
              <p className="text-[11.5px] font-medium text-[#706E67] mb-2.5">
                Trending Silhouettes
              </p>
              <div className="flex flex-wrap gap-2">
                {quickTerms.map((term) => (
                  <button
                    key={term}
                    type="button"
                    onClick={() =>
                      actions.navigate('search-results', {
                        searchQuery: term,
                        selectedCategory: 'All',
                        selectedCollection: 'All',
                      })
                    }
                    className="h-[36px] px-4 rounded-full dd-glass-pill text-[12px] font-normal text-[#18181A] hover:bg-white"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>

            <div className="animate-dd-stagger-2">
              <p className="text-[11.5px] font-medium text-[#706E67] mb-2.5">
                Recommended For Your Style DNA
              </p>
              <div className="grid grid-cols-2 gap-3">
                {PRODUCTS.slice(0, 2).map((item) => (
                  <ProductCard
                    key={item.id}
                    product={item}
                    isWishlisted={state.wishlistIds.includes(item.id)}
                    onSelect={() => actions.openProduct(item.id)}
                    onToggleWishlist={() => actions.toggleWishlist(item.id)}
                  />
                ))}
              </div>
            </div>
          </div>
          <BottomNav activeTab="explore" actions={actions} />
        </div>
      );
    }

    // 17. Search Results
    case 'search-results':
      return (
        <div className="min-h-full bg-pearl-atmosphere text-[#18181A] flex flex-col">
          <MobileHeader
            title={
              state.selectedCollection !== 'All'
                ? state.selectedCollection
                : state.selectedCategory !== 'All'
                ? state.selectedCategory
                : state.searchQuery || 'All Pieces'
            }
            onBack={actions.goBack}
            actions={actions}
            state={state}
            showSearch
          />
          <div className="flex-1 pb-24">
            <div className="px-[18px] py-2.5 flex items-center justify-between">
              <span className="font-dot text-[13px] text-[#706E67]">
                {filteredProducts.length} pieces
              </span>
              <div className="flex items-center gap-2">
                {(state.selectedCategory !== 'All' ||
                  state.selectedCollection !== 'All' ||
                  state.searchQuery) && (
                  <button
                    type="button"
                    onClick={() =>
                      actions.updateState({
                        selectedCategory: 'All',
                        selectedCollection: 'All',
                        searchQuery: '',
                        filterColor: 'All',
                        filterSize: 'All',
                        filterMaxPrice: 1400,
                      })
                    }
                    className="text-[12px] text-[#BA2D78] font-medium"
                  >
                    Reset
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => actions.navigate('filter-sort')}
                  className="h-[34px] px-3.5 rounded-full dd-glass-pill text-[12px] font-normal text-[#18181A] flex items-center gap-1.5"
                >
                  <SlidersHorizontal className="w-3.5 h-3.5" />
                  <span>Filter &amp; Sort</span>
                </button>
              </div>
            </div>

            {state.uiState === 'empty' || filteredProducts.length === 0 ? (
              <EmptyStateCard
                title="No Matching Pieces"
                description="Try widening your color, size, or price ceiling to reveal more atelier garments."
                actionLabel="Reset All Filters"
                onAction={() => {
                  actions.setUiState('default');
                  actions.updateState({
                    selectedCategory: 'All',
                    selectedCollection: 'All',
                    searchQuery: '',
                    filterColor: 'All',
                    filterSize: 'All',
                    filterMaxPrice: 1400,
                  });
                }}
              />
            ) : (
              <div className="px-[18px] pt-2 grid grid-cols-2 gap-3">
                {filteredProducts.map((item) => (
                  <ProductCard
                    key={item.id}
                    product={item}
                    isWishlisted={state.wishlistIds.includes(item.id)}
                    onSelect={() => actions.openProduct(item.id)}
                    onToggleWishlist={() => actions.toggleWishlist(item.id)}
                  />
                ))}
              </div>
            )}
          </div>
          <BottomNav activeTab="explore" actions={actions} />
        </div>
      );

    // 18. Filter & Sort
    case 'filter-sort':
      return (
        <div className="min-h-full bg-pearl-atmosphere text-[#18181A] flex flex-col">
          <MobileHeader
            title="Filter & Sort"
            onBack={actions.goBack}
            actions={actions}
            state={state}
            showBag={false}
          />
          <div className="flex-1 px-[18px] py-3 pb-24 space-y-5">
            <div className="rounded-[26px] dd-glass-card p-4 space-y-3 animate-dd-stagger">
              <p className="text-[12px] font-medium text-[#706E67]">Sort By</p>
              <div className="grid grid-cols-2 gap-2">
                {(
                  [
                    { id: 'recommended', label: 'AI Recommended' },
                    { id: 'newest', label: 'Newest Arrivals' },
                    { id: 'price-asc', label: 'Price: Low to High' },
                    { id: 'price-desc', label: 'Price: High to Low' },
                  ] as const
                ).map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => actions.updateState({ sortBy: opt.id })}
                    className={`h-[42px] px-3.5 rounded-[14px] text-[12px] font-medium text-left flex items-center justify-between transition-all ${
                      state.sortBy === opt.id
                        ? 'dd-glass-earth text-white'
                        : 'bg-white/80 text-[#18181A] border border-[#18181A]/10'
                    }`}
                  >
                    <span className="truncate">{opt.label}</span>
                    {state.sortBy === opt.id && <Check className="w-3.5 h-3.5 shrink-0" />}
                  </button>
                ))}
              </div>
            </div>

            <div className="rounded-[26px] dd-glass-card p-4 space-y-2.5 animate-dd-stagger-1">
              <div className="flex justify-between items-baseline text-[12px] font-medium text-[#706E67]">
                <span>Maximum Price</span>
                <span className="font-dot text-[18px] text-[#BA2D78]">
                  ${state.filterMaxPrice}
                </span>
              </div>
              <input
                type="range"
                min={350}
                max={1400}
                step={50}
                value={state.filterMaxPrice}
                onChange={(e) => actions.updateState({ filterMaxPrice: Number(e.target.value) })}
                className="w-full accent-[#BA2D78]"
              />
            </div>

            <div className="rounded-[26px] dd-glass-card p-4 space-y-4 animate-dd-stagger-2">
              <div>
                <p className="text-[12px] font-medium text-[#706E67] mb-2">Category</p>
                <div className="flex flex-wrap gap-2">
                  {CATEGORIES.map((c) => (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => actions.updateState({ selectedCategory: c.name })}
                      className={`h-[34px] px-3.5 rounded-full text-[12px] font-medium transition-colors ${
                        state.selectedCategory === c.name
                          ? 'bg-[#18181A] text-white'
                          : 'bg-white/80 border border-[#18181A]/10 text-[#18181A]'
                      }`}
                    >
                      {c.name}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <p className="text-[12px] font-medium text-[#706E67] mb-2">Color Story</p>
                <div className="flex flex-wrap gap-2">
                  {['All', 'Ivory', 'Burgundy', 'Crimson', 'Scarlet', 'Plum', 'Blue', 'Sand', 'Obsidian'].map((col) => (
                    <button
                      key={col}
                      type="button"
                      onClick={() => actions.updateState({ filterColor: col })}
                      className={`h-[34px] px-3.5 rounded-full text-[12px] font-medium transition-colors ${
                        state.filterColor === col
                          ? 'dd-glass-magenta text-white'
                          : 'bg-white/80 border border-[#18181A]/10 text-[#18181A]'
                      }`}
                    >
                      {col}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <StickyBottomBar>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() =>
                  actions.updateState({
                    selectedCategory: 'All',
                    filterColor: 'All',
                    filterSize: 'All',
                    filterMaxPrice: 1400,
                    sortBy: 'recommended',
                  })
                }
                className="h-[52px] px-5 rounded-full dd-glass-pill text-[13px] font-medium text-[#18181A]"
              >
                Clear
              </button>
              <div className="flex-1">
                <GlassActionBarCTA
                  label={`Show ${filteredProducts.length} Results`}
                  onClick={() => actions.navigate('search-results')}
                />
              </div>
            </div>
          </StickyBottomBar>
        </div>
      );

    // 19. Product Details
    case 'product-details': {
      const wishlisted = state.wishlistIds.includes(product.id);
      const variants = product.colorVariants?.length
        ? product.colorVariants
        : [{ label: product.colorName, hex: product.colorHex, image: product.image }];
      const selectedColorLabel = selectedSwatchByProduct[product.id] || variants[0].label;
      const activeVariant =
        variants.find((v) => v.label === selectedColorLabel) || variants[0];
      const activeSize = product.sizes.includes(selectedSize) ? selectedSize : product.sizes[0];
      const activeSizeIndex = Math.max(0, product.sizes.indexOf(activeSize));
      const cycleSize = (delta: number) => {
        const nextIdx = (activeSizeIndex + delta + product.sizes.length) % product.sizes.length;
        setSelectedSize(product.sizes[nextIdx]);
        setJustAddedId(null);
      };
      const isAdded = justAddedId === product.id;

      return (
        <div className="min-h-full bg-pearl-atmosphere text-[#18181A] flex flex-col">
          <MobileHeader
            title={product.brand}
            serifTitle={false}
            onBack={actions.goBack}
            actions={actions}
            state={state}
            rightSlot={
              <button
                type="button"
                onClick={() => actions.toggleWishlist(product.id)}
                aria-label="Toggle wishlist"
                className={`w-[40px] h-[40px] rounded-full flex items-center justify-center active:scale-95 transition-transform ${
                  wishlisted ? 'dd-icon-orb-obsidian text-white' : 'dd-icon-orb text-[#18181A]'
                }`}
              >
                <Heart
                  className={`w-[18px] h-[18px] ${
                    wishlisted ? 'fill-[#BA2D78] text-[#BA2D78]' : 'text-[#18181A]'
                  }`}
                />
              </button>
            }
          />

          <div className="flex-1 pb-24 space-y-5">
            <div className="px-[18px] pt-2">
              <div className="relative h-[395px] rounded-[28px] dd-glass-card overflow-hidden">
                {product.editorialTag && (
                  <span className="absolute top-3.5 left-3.5 z-10 px-3 py-1 rounded-full bg-white/88 backdrop-blur-md border border-[#18181A]/10 text-[11px] font-medium text-[#18181A] shadow-xs">
                    {product.editorialTag}
                  </span>
                )}

                <DaydreamImage
                  key={activeVariant.image}
                  src={activeVariant.image}
                  alt={`${product.name} — ${activeVariant.label}`}
                  className="w-full h-full object-cover object-top"
                />

                <div className="absolute bottom-3.5 left-3.5 right-3.5 flex items-center justify-between z-10">
                  <div className="h-[36px] px-2 rounded-full bg-white/85 backdrop-blur-xl border border-[#18181A]/10 flex items-center gap-1.5 shadow-sm">
                    {variants.map((sw) => {
                      const active = activeVariant.label === sw.label;
                      return (
                        <button
                          key={sw.label}
                          type="button"
                          onClick={() =>
                            setSelectedSwatchByProduct((prev) => ({
                              ...prev,
                              [product.id]: sw.label,
                            }))
                          }
                          aria-label={sw.label}
                          title={sw.label}
                          className={`w-[22px] h-[22px] rounded-full border border-[#18181A]/15 transition-transform ${
                            active ? 'ring-2 ring-[#18181A] ring-offset-1 scale-110' : 'opacity-80 hover:opacity-100'
                          }`}
                          style={{ backgroundColor: sw.hex }}
                        />
                      );
                    })}
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      actions.navigate('clothing-selection', { tryOnGarmentId: product.id })
                    }
                    className="h-[36px] px-3.5 rounded-full dd-pill-lime text-[11.5px] font-medium text-[#18181A] flex items-center gap-1.5 shadow-sm hover:brightness-105 active:scale-95 transition-all"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Try On</span>
                  </button>
                </div>
              </div>
            </div>

            <div className="px-[18px] space-y-4">
              <div>
                <div className="flex items-center justify-between text-[11.5px] text-[#706E67]">
                  <span className="font-medium text-[#BA2D78]">{product.collection}</span>
                  <button
                    type="button"
                    onClick={() => actions.navigate('product-reviews')}
                    className="flex items-center gap-1 text-[#18181A] font-medium"
                  >
                    <Star className="w-3.5 h-3.5 fill-[#C79A6B] text-[#C79A6B]" />
                    <span className="font-dot text-[13px]">{product.rating}</span>
                    <span className="text-[#706E67] underline underline-offset-2">
                      ({product.reviewCount})
                    </span>
                  </button>
                </div>
                <h2 className="text-[24px] font-light leading-[1.14] tracking-[-0.025em] text-[#18181A] mt-1">
                  {product.name}
                </h2>
              </div>

              <div className="rounded-[24px] dd-glass-magenta text-white p-3.5 flex items-center justify-between">
                <div>
                  <p className="text-[11px] font-normal text-white/80 mb-1.5">
                    Size ({activeVariant.label})
                  </p>
                  <div className="inline-flex items-center h-[42px] rounded-full bg-white/[0.18] border border-white/30 px-1.5 gap-2">
                    <button
                      type="button"
                      onClick={() => cycleSize(-1)}
                      aria-label="Previous size"
                      className="w-[32px] h-[32px] rounded-full bg-white flex items-center justify-center text-[#18181A] active:scale-90 transition-transform"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="min-w-[32px] text-center font-dot text-[15px] text-white">
                      {activeSize}
                    </span>
                    <button
                      type="button"
                      onClick={() => cycleSize(1)}
                      aria-label="Next size"
                      className="w-[32px] h-[32px] rounded-full bg-white flex items-center justify-center text-[#18181A] active:scale-90 transition-transform"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="text-right tabular-nums">
                  <p className="text-[11px] font-normal text-white/80">Total Price</p>
                  <p className="font-dot text-[30px] leading-none text-white mt-1">
                    ${product.price}
                  </p>
                </div>
              </div>

              <div className="rounded-[24px] dd-glass-card p-4 space-y-2.5">
                <p className="text-[13px] leading-relaxed text-[#18181A]/85">
                  {product.description}
                </p>
                <div className="pt-2.5 border-t border-[#18181A]/[0.08] flex items-center justify-between text-[11.5px] text-[#706E67]">
                  <span>{product.fabric}</span>
                  <button
                    type="button"
                    onClick={() => {
                      const exists = state.alerts.some((a) => a.productId === product.id);
                      if (!exists) {
                        const targetPrice = Math.round(product.price * 0.85);
                        actions.updateState({
                          alerts: [
                            {
                              id: `alt-${Date.now()}`,
                              productId: product.id,
                              targetPrice,
                              triggered: false,
                              note: `Monitoring price drop below $${targetPrice} across ateliers`,
                            },
                            ...state.alerts,
                          ],
                        });
                        actions.showToast(`Price alert set for ${product.name}`);
                      }
                      actions.navigate('price-alerts');
                    }}
                    className="text-[#BA2D78] font-medium shrink-0 ml-2"
                  >
                    Price Alert
                  </button>
                </div>
              </div>
            </div>
          </div>

          <StickyBottomBar>
            {isAdded ? (
              <PixelArrowPillCTA
                label="Added — Go to Bag"
                variant="burgundy"
                onClick={() => actions.navigate('shopping-bag')}
              />
            ) : (
              <MorphAddToBagCTA
                added={false}
                onAdd={() => {
                  actions.addToBag(product.id, activeSize);
                  setJustAddedId(product.id);
                }}
              />
            )}
          </StickyBottomBar>
        </div>
      );
    }

    // 20. Product Reviews
    case 'product-reviews':
    default:
      return (
        <div className="min-h-full bg-pearl-atmosphere text-[#18181A] flex flex-col">
          <MobileHeader
            title="Atelier Reviews"
            onBack={actions.goBack}
            actions={actions}
            state={state}
          />
          <div className="flex-1 px-[18px] py-3 space-y-4">
            <div className="rounded-[26px] dd-glass-earth text-white p-5 space-y-4 animate-dd-stagger">
              <div className="flex items-center justify-between">
                <div>
                  <p className="font-dot text-[38px] leading-none text-white">
                    {product.rating}
                    <span className="text-[15px] text-white/65 ml-1">/5</span>
                  </p>
                  <p className="text-[12px] text-white/80 mt-1 tabular-nums">
                    Based on {product.reviewCount} verified owners
                  </p>
                </div>
                <div className="flex gap-1">
                  {[1, 2, 3, 4, 5].map((i) => (
                    <Star key={i} className="w-4 h-4 fill-[#E2F17E] text-[#E2F17E]" />
                  ))}
                </div>
              </div>

              <div className="pt-2 border-t border-white/25">
                <GlassDotTrackGauge
                  leftValue="92%"
                  leftLabel="True to Size"
                  centerLabel="Fit Gauge"
                  rightValue={`${product.reviewCount}`}
                  rightLabel="Reviews"
                />
              </div>
            </div>

            <div className="space-y-3 animate-dd-stagger-1">
              {(product.reviews.length > 0 ? product.reviews : PRODUCTS[0].reviews).map((rev) => (
                <article
                  key={rev.id}
                  className="rounded-[24px] dd-glass-card p-4 space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <p className="text-[13px] font-medium text-[#18181A]">
                      {rev.author}{' '}
                      <span className="font-normal text-[#706E67]">· {rev.location}</span>
                    </p>
                    <span className="text-[11px] text-[#706E67]">{rev.date}</span>
                  </div>
                  <p className="text-[11px] text-[#BA2D78] font-medium">
                    Purchased Size {rev.sizePurchased} · {rev.fit}
                  </p>
                  <p className="text-[13px] leading-relaxed text-[#706E67]">{rev.comment}</p>
                </article>
              ))}
            </div>
          </div>
        </div>
      );
  }
};
