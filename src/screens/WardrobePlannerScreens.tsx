import React, { useMemo, useState } from 'react';
import {
  ArrowUpRight,
  Calendar,
  Check,
  Clock,
  MapPin,
  Plus,
  Sparkles,
  Trash2,
} from '../components/DaydreamIcons';
import { DAYDREAM_MEDIA, PRODUCTS } from '../data/daydreamData';
import { DaydreamImage } from '../components/DaydreamImage';
import {
  BottomNav,
  DaydreamActions,
  DaydreamAppState,
  EmptyStateCard,
  GlassActionBarCTA,
  GlassDotTrackGauge,
  GlassMetricCapsule,
  MobileHeader,
  PixelArrowPillCTA,
  StickyBottomBar,
} from '../components/MobilePrimitives';
import { WardrobeItem } from '../types/daydream';

export const WardrobePlannerScreens: React.FC<{
  state: DaydreamAppState;
  actions: DaydreamActions;
}> = ({ state, actions }) => {
  const [wardFilter, setWardFilter] = useState<string>('All');
  const [newItemName, setNewItemName] = useState('');
  const [newItemBrand, setNewItemBrand] = useState('Maison Aurelia');
  const [newItemCat, setNewItemCat] = useState<WardrobeItem['category']>('Coats');
  const [newItemColor, setNewItemColor] = useState('Warm Ivory');
  const [newItemImage, setNewItemImage] = useState<string | null>(null);
  const [builderOuter, setBuilderOuter] = useState(state.wardrobe[0]?.id || '');
  const [builderTop, setBuilderTop] = useState(state.wardrobe[2]?.id || '');
  const [builderShoe, setBuilderShoe] = useState(state.wardrobe[4]?.id || state.wardrobe[0]?.id || '');
  const [selectedCalDay, setSelectedCalDay] = useState(26);

  const avgCostPerWear = useMemo(() => {
    if (!state.wardrobe.length) return 0;
    return Math.round(
      state.wardrobe.reduce((sum, item) => sum + item.costPerWear, 0) / state.wardrobe.length
    );
  }, [state.wardrobe]);

  const selectedGarment = useMemo(
    () => state.wardrobe.find((w) => w.id === state.selectedWardrobeId) || state.wardrobe[0],
    [state.wardrobe, state.selectedWardrobeId]
  );

  const selectedEvent = useMemo(
    () => state.events.find((e) => e.id === state.selectedEventId) || state.events[0],
    [state.events, state.selectedEventId]
  );

  const visibleWardrobe = useMemo(() => {
    if (wardFilter === 'All') return state.wardrobe;
    return state.wardrobe.filter((i) => i.category === wardFilter);
  }, [state.wardrobe, wardFilter]);

  switch (state.currentScreen) {
    // 39. My Wardrobe
    case 'my-wardrobe':
      return (
        <div className="min-h-full bg-pearl-atmosphere text-[#18181A] flex flex-col">
          <MobileHeader
            title="My Wardrobe"
            actions={actions}
            state={state}
            rightSlot={
              <button
                type="button"
                onClick={() => actions.navigate('add-clothing')}
                aria-label="Add garment"
                className="dd-lime-underglow dd-lime-underglow-vivid dd-icon-orb-obsidian w-[40px] h-[40px] rounded-full flex items-center justify-center text-white active:scale-95 transition-transform"
              >
                <Plus className="w-5 h-5" />
              </button>
            }
          />
          <div className="flex-1 pb-24 space-y-4">
            {/* Closet Utilization Liquid-Glass Capsules */}
            <section className="px-[18px] pt-2 space-y-2.5 animate-dd-stagger">
              <div className="grid grid-cols-2 gap-2.5">
                <GlassMetricCapsule
                  tone="earth"
                  value={String(state.wardrobe.length)}
                  unit="pieces"
                  caption="Digitized tailoring & seasonal rotation"
                  onClick={() => actions.navigate('wardrobe-categories')}
                />
                <GlassMetricCapsule
                  tone="magenta"
                  value={`$${avgCostPerWear}`}
                  unit="/wear"
                  caption="Average wardrobe cost per wear"
                  onClick={() => actions.navigate('outfit-planner')}
                />
              </div>

              <button
                type="button"
                onClick={() => actions.navigate('outfit-planner')}
                className="w-full rounded-[22px] dd-glass-card px-4 py-3 flex items-center justify-between text-left active:scale-[0.985] transition-transform"
              >
                <span className="flex items-center gap-2.5 text-[13px] font-normal text-[#18181A]">
                  <span className="dd-lime-underglow dd-icon-orb w-8 h-8 rounded-full flex items-center justify-center shrink-0">
                    <Calendar className="w-4 h-4 text-[#BA2D78]" />
                  </span>
                  <span>
                    Outfit Calendar ·{' '}
                    <span className="font-dot text-[14px] text-[#18181A]">
                      {state.events.length}
                    </span>{' '}
                    scheduled
                  </span>
                </span>
                <span className="dd-lime-underglow dd-icon-orb w-8 h-8 rounded-full flex items-center justify-center shrink-0">
                  <ArrowUpRight className="w-4 h-4 text-[#18181A]" />
                </span>
              </button>
            </section>

            {/* Wardrobe Workspace Tools */}
            <section className="px-[18px] flex gap-2 overflow-x-auto no-scrollbar animate-dd-stagger-1">
              <button
                type="button"
                onClick={() => actions.navigate('wardrobe-categories')}
                className="h-[36px] px-4 rounded-full dd-glass-pill text-[12px] font-normal text-[#18181A] whitespace-nowrap shrink-0"
              >
                Categories
              </button>
              <button
                type="button"
                onClick={() => actions.navigate('outfit-builder')}
                className="h-[36px] px-4 rounded-full dd-glass-pill text-[12px] font-normal text-[#18181A] whitespace-nowrap shrink-0"
              >
                Outfit Builder
              </button>
              <button
                type="button"
                onClick={() => actions.navigate('ai-wardrobe-matching')}
                className="h-[36px] px-4 rounded-full dd-pill-lime text-[#18181A] text-[12px] font-medium whitespace-nowrap shrink-0"
              >
                AI Closet Match
              </button>
            </section>

            {/* Filter Strip */}
            <div className="px-[18px] flex gap-1.5 overflow-x-auto no-scrollbar animate-dd-stagger-1">
              {['All', 'Coats', 'Tops', 'Dresses', 'Footwear'].map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setWardFilter(cat)}
                  className={`h-[34px] px-3.5 rounded-full text-[12px] whitespace-nowrap shrink-0 transition-colors ${
                    wardFilter === cat
                      ? 'bg-[#18181A] text-white font-medium'
                      : 'bg-white/75 border border-[#18181A]/[0.09] text-[#706E67] hover:text-[#18181A]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>

            {state.uiState === 'empty' || visibleWardrobe.length === 0 ? (
              <EmptyStateCard
                title="Closet Category Empty"
                description="Digitize your outerwear, silk tops, or footwear to unlock AI outfit pairing."
                actionLabel="Add Garment"
                onAction={() => {
                  actions.setUiState('default');
                  actions.navigate('add-clothing');
                }}
              />
            ) : (
              <div className="px-[18px] grid grid-cols-2 gap-3 animate-dd-stagger-2">
                {visibleWardrobe.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() =>
                      actions.navigate('clothing-details', { selectedWardrobeId: item.id })
                    }
                    className="rounded-[28px] dd-glass-card p-2 text-left group flex flex-col"
                  >
                    <div className="relative aspect-[3/3.8] w-full rounded-[22px] overflow-hidden bg-[#ECE9E0]">
                      <DaydreamImage
                        src={item.image}
                        alt={item.name}
                        className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
                      />
                      <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded-full bg-white/85 backdrop-blur-md text-[9.5px] font-medium text-[#18181A]">
                        {item.category}
                      </span>
                    </div>
                    <div className="mt-2 rounded-[20px] p-2.5 bg-gradient-to-br from-white/90 via-[#F8F4EC]/85 to-[#EFE6D8]/85 border border-white/90 flex flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <p className="text-[10px] text-[#706E67] truncate">{item.brand}</p>
                          <p className="text-[12.5px] font-normal text-[#18181A] line-clamp-1 mt-0.5">
                            {item.name}
                          </p>
                        </div>
                        <span className="dd-lime-underglow dd-icon-orb w-7 h-7 rounded-full flex items-center justify-center shrink-0">
                          <ArrowUpRight className="w-3.5 h-3.5 text-[#18181A]" />
                        </span>
                      </div>
                      <p className="text-[11px] font-medium text-[#BA2D78] tabular-nums mt-1.5">
                        <span className="font-dot text-[12px]">{item.wears}</span> wears ·{' '}
                        <span className="font-dot text-[12px]">${item.costPerWear}</span>/wear
                      </p>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
          <BottomNav activeTab="wardrobe" actions={actions} />
        </div>
      );

    // 40. Wardrobe Categories
    case 'wardrobe-categories': {
      const catGroups = ['Coats', 'Tops', 'Dresses', 'Footwear', 'Bags', 'Trousers'] as const;
      return (
        <div className="min-h-full bg-pearl-atmosphere text-[#18181A] flex flex-col">
          <MobileHeader
            title="Wardrobe Categories"
            onBack={actions.goBack}
            actions={actions}
            state={state}
          />
          <div className="flex-1 px-[18px] py-3 pb-24 space-y-2.5">
            {catGroups.map((cat, idx) => {
              const count = state.wardrobe.filter((i) => i.category === cat).length;
              const isHighlight = idx === 0;
              return (
                <button
                  key={cat}
                  type="button"
                  onClick={() => {
                    setWardFilter(cat);
                    actions.navigate('my-wardrobe');
                  }}
                  className={`w-full rounded-[24px] p-4 flex items-center justify-between transition-transform active:scale-[0.985] ${
                    isHighlight ? 'dd-glass-earth text-white' : 'dd-glass-card text-[#18181A]'
                  }`}
                >
                  <div className="text-left">
                    <p
                      className={`text-[18px] font-light ${
                        isHighlight ? 'text-white' : 'text-[#18181A]'
                      }`}
                    >
                      {cat}
                    </p>
                    <p
                      className={`text-[12px] tabular-nums ${
                        isHighlight ? 'text-white/80' : 'text-[#706E67]'
                      }`}
                    >
                      <span className="font-dot text-[14px]">{count}</span> digitized{' '}
                      {count === 1 ? 'piece' : 'pieces'}
                    </p>
                  </div>
                  <span
                    className={`dd-lime-underglow w-9 h-9 rounded-full flex items-center justify-center ${
                      isHighlight
                        ? 'dd-lime-underglow-vivid dd-icon-orb-obsidian text-white'
                        : 'dd-icon-orb text-[#18181A]'
                    }`}
                  >
                    <ArrowUpRight className="w-4 h-4" />
                  </span>
                </button>
              );
            })}
          </div>
          <BottomNav activeTab="wardrobe" actions={actions} />
        </div>
      );
    }

    // 41. Add Clothing
    case 'add-clothing':
      return (
        <div className="min-h-full bg-pearl-atmosphere text-[#18181A] flex flex-col">
          <MobileHeader
            title="Add to Wardrobe"
            onBack={actions.goBack}
            actions={actions}
            state={state}
            showBag={false}
          />
          <div className="flex-1 px-[18px] py-3 pb-24 space-y-4">
            <label className="relative h-[140px] rounded-[24px] border border-dashed border-[#18181A]/20 dd-glass-card flex flex-col items-center justify-center text-center p-4 cursor-pointer overflow-hidden">
              <input
                type="file"
                accept="image/*"
                className="sr-only"
                onChange={(e) => {
                  const file = e.target.files?.[0];
                  if (!file) return;
                  const reader = new FileReader();
                  reader.onload = () => {
                    if (typeof reader.result === 'string') {
                      setNewItemImage(reader.result);
                      actions.showToast('Garment photo loaded');
                    }
                  };
                  reader.readAsDataURL(file);
                }}
              />
              {newItemImage ? (
                <div className="flex items-center gap-3 text-left w-full">
                  <img
                    src={newItemImage}
                    alt="Uploaded garment preview"
                    className="w-20 h-24 rounded-[16px] object-cover shrink-0 border border-white"
                  />
                  <div className="min-w-0">
                    <p className="text-[13px] font-medium text-[#18181A]">Garment photo ready</p>
                    <p className="text-[11px] text-[#706E67] mt-0.5">Tap to replace image</p>
                  </div>
                </div>
              ) : (
                <>
                  <span className="dd-lime-underglow dd-lime-underglow-vivid dd-icon-orb-obsidian w-10 h-10 rounded-full flex items-center justify-center text-white">
                    <Plus className="w-5 h-5" />
                  </span>
                  <p className="text-[13px] font-medium text-[#18181A] mt-2">
                    Upload garment photo or use Studio default
                  </p>
                  <p className="text-[11px] text-[#706E67]">Auto-tagged for AI Closet Match</p>
                </>
              )}
            </label>

            <div className="rounded-[26px] dd-glass-card p-4 space-y-4">
              <label className="block">
                <span className="text-[11.5px] font-medium text-[#706E67]">Garment Title</span>
                <input
                  type="text"
                  value={newItemName}
                  onChange={(e) => setNewItemName(e.target.value)}
                  placeholder="e.g. Sculpted Merino Turtleneck"
                  className="mt-1.5 w-full h-[46px] rounded-[16px] bg-white/85 border border-[#18181A]/10 px-3.5 text-[14px] text-[#18181A] placeholder:text-[#706E67] focus:bg-white focus:outline-none"
                />
              </label>

              <label className="block">
                <span className="text-[11.5px] font-medium text-[#706E67]">
                  Designer / Brand
                </span>
                <input
                  type="text"
                  value={newItemBrand}
                  onChange={(e) => setNewItemBrand(e.target.value)}
                  className="mt-1.5 w-full h-[46px] rounded-[16px] bg-white/85 border border-[#18181A]/10 px-3.5 text-[14px] text-[#18181A] focus:bg-white focus:outline-none"
                />
              </label>

              <div>
                <span className="text-[11.5px] font-medium text-[#706E67] block mb-2">
                  Category
                </span>
                <div className="grid grid-cols-3 gap-2">
                  {(['Coats', 'Tops', 'Dresses', 'Trousers', 'Footwear', 'Bags'] as const).map(
                    (c) => (
                      <button
                        key={c}
                        type="button"
                        onClick={() => setNewItemCat(c)}
                        className={`h-[38px] rounded-full text-[12px] font-medium transition-colors ${
                          newItemCat === c
                            ? 'dd-pill-lime text-[#18181A]'
                            : 'bg-white/75 border border-[#18181A]/10 text-[#18181A]'
                        }`}
                      >
                        {c}
                      </button>
                    )
                  )}
                </div>
              </div>

              <label className="block">
                <span className="text-[11.5px] font-medium text-[#706E67]">Color Note</span>
                <input
                  type="text"
                  value={newItemColor}
                  onChange={(e) => setNewItemColor(e.target.value)}
                  className="mt-1.5 w-full h-[46px] rounded-[16px] bg-white/85 border border-[#18181A]/10 px-3.5 text-[14px] text-[#18181A] focus:bg-white focus:outline-none"
                />
              </label>
            </div>
          </div>

          <StickyBottomBar>
            <PixelArrowPillCTA
              label="Save to My Wardrobe"
              variant="burgundy"
              onClick={() => {
                const defaultImgByCat: Record<WardrobeItem['category'], string> = {
                  Coats: DAYDREAM_MEDIA.trenchLookbook,
                  Tops: DAYDREAM_MEDIA.cashmereKnit,
                  Dresses: DAYDREAM_MEDIA.burgundySlip,
                  Trousers: DAYDREAM_MEDIA.camelBlazer,
                  Footwear: DAYDREAM_MEDIA.leatherLoafers,
                  Bags: DAYDREAM_MEDIA.hero,
                };
                const entry: WardrobeItem = {
                  id: `ward-${Date.now()}`,
                  name: newItemName.trim() || 'Sculpted Merino Turtleneck',
                  brand: newItemBrand.trim() || 'Maison Aurelia',
                  category: newItemCat,
                  color: newItemColor.trim() || 'Warm Ivory',
                  season: 'All Season',
                  wears: 1,
                  costPerWear: 320,
                  image: newItemImage || defaultImgByCat[newItemCat] || DAYDREAM_MEDIA.cashmereKnit,
                  lastWorn: 'Added today',
                };
                setNewItemName('');
                setNewItemImage(null);
                setWardFilter('All');
                actions.updateState({
                  wardrobe: [entry, ...state.wardrobe],
                  selectedWardrobeId: entry.id,
                });
                actions.showToast(`Added ${entry.name} to closet`);
                actions.navigate('my-wardrobe');
              }}
            />
          </StickyBottomBar>
        </div>
      );

    // 42. Clothing Details
    case 'clothing-details':
      if (!selectedGarment) {
        return (
          <EmptyStateCard
            title="Garment Not Found"
            description="Return to your wardrobe to select another piece."
            actionLabel="Open Wardrobe"
            onAction={() => actions.navigate('my-wardrobe')}
          />
        );
      }
      return (
        <div className="min-h-full bg-pearl-atmosphere text-[#18181A] flex flex-col">
          <MobileHeader
            title={selectedGarment.brand}
            serifTitle={false}
            onBack={actions.goBack}
            actions={actions}
            state={state}
            rightSlot={
              <button
                type="button"
                onClick={() => {
                  const next = state.wardrobe.filter((w) => w.id !== selectedGarment.id);
                  actions.updateState({ wardrobe: next });
                  actions.showToast('Removed from wardrobe');
                  actions.navigate('my-wardrobe');
                }}
                aria-label="Remove garment"
                className="dd-lime-underglow dd-icon-orb w-[40px] h-[40px] rounded-full flex items-center justify-center text-[#706E67] hover:text-[#BA2D78]"
              >
                <Trash2 className="w-[17px] h-[17px]" />
              </button>
            }
          />
          <div className="flex-1 pb-24 space-y-4">
            <div className="px-[18px] pt-1">
              <div className="aspect-[3/4] rounded-[28px] overflow-hidden dd-glass-card">
                <DaydreamImage
                  src={selectedGarment.image}
                  alt={selectedGarment.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>

            <div className="px-[18px] space-y-4">
              <div>
                <p className="text-[11.5px] font-medium text-[#BA2D78]">
                  {selectedGarment.category} · {selectedGarment.season}
                </p>
                <h2 className="text-[26px] font-light text-[#18181A] leading-tight tracking-[-0.025em] mt-0.5">
                  {selectedGarment.name}
                </h2>
              </div>

              <div className="grid grid-cols-3 gap-2.5">
                <div className="rounded-[20px] dd-glass-card p-3">
                  <p className="text-[10.5px] text-[#706E67]">Wears</p>
                  <p className="font-dot text-[24px] leading-none text-[#18181A] mt-1 tabular-nums">
                    {selectedGarment.wears}
                  </p>
                </div>
                <div className="rounded-[20px] dd-glass-earth p-3 text-white">
                  <p className="text-[10.5px] text-white/80">Cost / Wear</p>
                  <p className="font-dot text-[24px] leading-none text-white mt-1 tabular-nums">
                    ${selectedGarment.costPerWear}
                  </p>
                </div>
                <div className="rounded-[20px] dd-glass-card p-3">
                  <p className="text-[10.5px] text-[#706E67]">Last Worn</p>
                  <p className="text-[12px] font-medium text-[#18181A] mt-1.5">
                    {selectedGarment.lastWorn}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  const nextWears = selectedGarment.wears + 1;
                  const nextCpw = Math.max(
                    10,
                    Math.round((selectedGarment.costPerWear * selectedGarment.wears) / nextWears)
                  );
                  actions.updateState({
                    wardrobe: state.wardrobe.map((w) =>
                      w.id === selectedGarment.id
                        ? { ...w, wears: nextWears, costPerWear: nextCpw, lastWorn: 'Today' }
                        : w
                    ),
                  });
                  actions.showToast(`Logged wear #${nextWears} · $${nextCpw}/wear`);
                }}
                className="w-full h-[44px] rounded-full dd-glass-pill text-[12.5px] font-medium text-[#18181A] flex items-center justify-center gap-2 active:scale-[0.985] transition-transform"
              >
                <Plus className="w-4 h-4 text-[#BA2D78]" />
                <span>Log Wear Today</span>
              </button>
            </div>
          </div>

          <StickyBottomBar>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => actions.navigate('outfit-builder')}
                className="h-[54px] px-5 rounded-full dd-glass-pill text-[13px] font-medium text-[#18181A]"
              >
                Build Look
              </button>
              <div className="flex-1">
                <PixelArrowPillCTA
                  label="AI Match Pieces"
                  variant="burgundy"
                  onClick={() => actions.navigate('ai-wardrobe-matching')}
                />
              </div>
            </div>
          </StickyBottomBar>
        </div>
      );

    // 43. Outfit Builder
    case 'outfit-builder': {
      const outer = state.wardrobe.find((w) => w.id === builderOuter) || state.wardrobe[0];
      const top = state.wardrobe.find((w) => w.id === builderTop) || state.wardrobe[2];
      const shoe = state.wardrobe.find((w) => w.id === builderShoe) || state.wardrobe[4];
      return (
        <div className="min-h-full bg-pearl-atmosphere text-[#18181A] flex flex-col">
          <MobileHeader
            title="Outfit Builder"
            onBack={actions.goBack}
            actions={actions}
            state={state}
          />
          <div className="flex-1 px-[18px] py-3 pb-24 space-y-5">
            <div className="rounded-[26px] dd-glass-card p-3.5 grid grid-cols-3 gap-2.5">
              {[
                { label: 'Outerwear', item: outer },
                { label: 'Knit / Dress', item: top },
                { label: 'Footwear', item: shoe },
              ].map((slot) => (
                <div key={slot.label} className="space-y-1.5">
                  <div className="aspect-[3/4] rounded-[16px] overflow-hidden bg-[#ECE9E0]">
                    {slot.item && (
                      <DaydreamImage
                        src={slot.item.image}
                        alt={slot.item.name}
                        className="w-full h-full object-cover"
                      />
                    )}
                  </div>
                  <p className="text-[10.5px] font-medium text-[#BA2D78]">{slot.label}</p>
                  <p className="text-[11px] font-normal text-[#18181A] truncate">
                    {slot.item?.name}
                  </p>
                </div>
              ))}
            </div>

            <div className="space-y-3">
              <p className="text-[12px] font-medium text-[#706E67]">Swap Outerwear</p>
              <div className="flex gap-2 overflow-x-auto no-scrollbar">
                {state.wardrobe.slice(0, 4).map((w) => (
                  <button
                    key={w.id}
                    type="button"
                    onClick={() => setBuilderOuter(w.id)}
                    className={`w-20 shrink-0 rounded-[18px] p-1 transition-all ${
                      builderOuter === w.id
                        ? 'dd-glass-magenta ring-2 ring-[#BA2D78]/40'
                        : 'dd-glass-card'
                    }`}
                  >
                    <div className="aspect-[3/4] rounded-[14px] overflow-hidden">
                      <DaydreamImage
                        src={w.image}
                        alt={w.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </button>
                ))}
              </div>

              <p className="text-[12px] font-medium text-[#706E67]">Swap Base Layer</p>
              <div className="flex gap-2 overflow-x-auto no-scrollbar">
                {state.wardrobe.slice(2).map((w) => (
                  <button
                    key={w.id}
                    type="button"
                    onClick={() => setBuilderTop(w.id)}
                    className={`w-20 shrink-0 rounded-[18px] p-1 transition-all ${
                      builderTop === w.id
                        ? 'dd-glass-earth ring-2 ring-[#61747A]/40'
                        : 'dd-glass-card'
                    }`}
                  >
                    <div className="aspect-[3/4] rounded-[14px] overflow-hidden">
                      <DaydreamImage
                        src={w.image}
                        alt={w.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </button>
                ))}
              </div>

              <p className="text-[12px] font-medium text-[#706E67]">Swap Footwear &amp; Extras</p>
              <div className="flex gap-2 overflow-x-auto no-scrollbar">
                {state.wardrobe.slice(Math.max(0, state.wardrobe.length - 4)).map((w) => (
                  <button
                    key={w.id}
                    type="button"
                    onClick={() => setBuilderShoe(w.id)}
                    className={`w-20 shrink-0 rounded-[18px] p-1 transition-all ${
                      builderShoe === w.id
                        ? 'dd-glass-magenta ring-2 ring-[#BA2D78]/40'
                        : 'dd-glass-card'
                    }`}
                  >
                    <div className="aspect-[3/4] rounded-[14px] overflow-hidden">
                      <DaydreamImage
                        src={w.image}
                        alt={w.name}
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <StickyBottomBar>
            <GlassActionBarCTA
              label="Save & Schedule Look"
              onClick={() => {
                const customId = `look-custom-${Date.now()}`;
                const customLook = {
                  id: customId,
                  title: `${outer?.name?.split(' ')[0] || 'Atelier'} & ${top?.name?.split(' ')[0] || 'Silk'} Edit`,
                  occasion: 'Custom Wardrobe Capsule',
                  climate: 'All-Day Studio',
                  matchScore: 95,
                  heroImage: outer?.image || top?.image || DAYDREAM_MEDIA.trenchLookbook,
                  stylistNote: `Paired ${outer?.name || 'outerwear'} with ${top?.name || 'base layer'} and ${shoe?.name || 'footwear'} directly from your digitized closet.`,
                  slots: [
                    { slot: 'Outerwear' as const, productId: PRODUCTS[0].id },
                    { slot: 'Top' as const, productId: PRODUCTS[1].id },
                    { slot: 'Footwear' as const, productId: PRODUCTS[2].id },
                  ],
                  saved: true,
                };
                actions.updateState({
                  outfits: [customLook, ...state.outfits],
                  selectedOutfitId: customId,
                });
                actions.showToast('Custom wardrobe look saved & ready to schedule');
                actions.navigate('outfit-planner');
              }}
            />
          </StickyBottomBar>
        </div>
      );
    }

    // 44. AI Wardrobe Matching
    case 'ai-wardrobe-matching': {
      const owned = selectedGarment || state.wardrobe[2];
      const matches = [PRODUCTS[2], PRODUCTS[4], PRODUCTS[6]];
      return (
        <div className="min-h-full bg-pearl-atmosphere text-[#18181A] flex flex-col">
          <MobileHeader
            title="AI Closet Matching"
            onBack={actions.goBack}
            actions={actions}
            state={state}
          />
          <div className="flex-1 px-[18px] py-3 pb-24 space-y-4">
            <div className="rounded-[26px] dd-glass-magenta text-white p-4 flex items-center gap-3.5">
              <div className="w-16 h-20 rounded-[16px] overflow-hidden shrink-0 border border-white/25">
                <DaydreamImage
                  src={owned.image}
                  alt={owned.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="min-w-0">
                <p className="text-[11px] font-medium text-[#E2F17E] flex items-center gap-1">
                  <Sparkles className="w-3 h-3" />
                  <span>Anchored To Your Piece</span>
                </p>
                <p className="text-[17px] font-light leading-tight mt-0.5 text-white truncate">
                  {owned.name}
                </p>
                <p className="text-[11.5px] text-white/80 mt-0.5">
                  <span className="font-dot text-[13px] text-white">3</span> Atelier pairings
                  elevate wear frequency by{' '}
                  <span className="font-dot text-[13px] text-[#E2F17E]">+40%</span>
                </p>
              </div>
            </div>

            <div className="space-y-3">
              {matches.map((prod) => (
                <div
                  key={prod.id}
                  className="rounded-[24px] dd-glass-card p-3 flex items-center gap-3"
                >
                  <button
                    type="button"
                    onClick={() => actions.openProduct(prod.id)}
                    className="w-16 h-20 rounded-[16px] overflow-hidden shrink-0 bg-[#ECE9E0]"
                  >
                    <DaydreamImage
                      src={prod.image}
                      alt={prod.name}
                      className="w-full h-full object-cover"
                    />
                  </button>
                  <div className="min-w-0 flex-1">
                    <p className="text-[10.5px] text-[#BA2D78] font-medium">
                      <span className="font-dot text-[11.5px]">96%</span> Tonal Pair ·{' '}
                      {prod.brand}
                    </p>
                    <p className="text-[13.5px] font-normal text-[#18181A] truncate">
                      {prod.name}
                    </p>
                    <p className="font-dot text-[14px] text-[#706E67] tabular-nums mt-0.5">
                      ${prod.price}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => actions.addToBag(prod.id, prod.sizes[0])}
                    className="h-[36px] px-4 rounded-full dd-pill-lime text-[#18181A] text-[11.5px] font-medium shrink-0"
                  >
                    Add
                  </button>
                </div>
              ))}
            </div>
          </div>
          <BottomNav activeTab="wardrobe" actions={actions} />
        </div>
      );
    }

    // 45. Outfit Planner
    case 'outfit-planner':
      return (
        <div className="min-h-full bg-pearl-atmosphere text-[#18181A] flex flex-col">
          <MobileHeader
            title="Outfit Planner"
            onBack={actions.goBack}
            actions={actions}
            state={state}
          />
          <div className="flex-1 px-[18px] py-3 pb-24 space-y-4">
            <div className="flex gap-2">
              <button
                type="button"
                onClick={() => actions.navigate('weekly-planner')}
                className="flex-1 h-[40px] rounded-full dd-glass-pill text-[12px] font-normal text-[#18181A]"
              >
                Weekly View
              </button>
              <button
                type="button"
                onClick={() => actions.navigate('monthly-calendar')}
                className="flex-1 h-[40px] rounded-full dd-glass-pill text-[12px] font-normal text-[#18181A]"
              >
                Monthly Grid
              </button>
              <button
                type="button"
                onClick={() => actions.navigate('event-selection')}
                className="h-[40px] px-4 rounded-full dd-pill-lime text-[#18181A] text-[12px] font-medium"
              >
                + Event
              </button>
            </div>

            <div className="space-y-3">
              {state.events.map((evt) => {
                const look = state.outfits.find((o) => o.id === evt.outfitId) || state.outfits[0];
                return (
                  <button
                    key={evt.id}
                    type="button"
                    onClick={() =>
                      actions.navigate('scheduled-outfit-details', { selectedEventId: evt.id })
                    }
                    className="w-full rounded-[24px] dd-glass-card p-3.5 flex items-center gap-3.5 text-left"
                  >
                    <div className="w-16 h-20 rounded-[16px] overflow-hidden shrink-0 bg-[#ECE9E0]">
                      <DaydreamImage
                        src={look.heroImage}
                        alt={look.title}
                        className="w-full h-full object-cover"
                      />
                    </div>
                    <div className="min-w-0 flex-1">
                      <p className="text-[11px] font-medium text-[#BA2D78]">
                        {evt.dateLabel} · <span className="font-dot text-[12px]">{evt.time}</span>
                      </p>
                      <p className="text-[16.5px] font-light text-[#18181A] leading-tight truncate">
                        {evt.title}
                      </p>
                      <p className="text-[11.5px] text-[#706E67] mt-0.5 truncate">
                        {look.title} · {evt.weather}
                      </p>
                    </div>
                    <span className="dd-lime-underglow dd-icon-orb w-9 h-9 rounded-full flex items-center justify-center shrink-0">
                      <ArrowUpRight className="w-4 h-4 text-[#18181A]" />
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
          <BottomNav activeTab="wardrobe" actions={actions} />
        </div>
      );

    // 46. Monthly Calendar
    case 'monthly-calendar': {
      const days = Array.from({ length: 30 }, (_, idx) => idx + 1);
      const scheduledDays = new Set(state.events.map((e) => e.dayNumber));
      return (
        <div className="min-h-full bg-pearl-atmosphere text-[#18181A] flex flex-col">
          <MobileHeader
            title="November 2026"
            onBack={actions.goBack}
            actions={actions}
            state={state}
          />
          <div className="flex-1 px-[18px] py-3 pb-24 space-y-4">
            <div className="rounded-[26px] dd-glass-card p-4">
              <div className="grid grid-cols-7 text-center text-[10.5px] font-medium text-[#706E67] mb-3">
                {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map((d, i) => (
                  <span key={`${d}-${i}`}>{d}</span>
                ))}
              </div>
              <div className="grid grid-cols-7 gap-1.5 text-center">
                {days.map((day) => {
                  const hasEvent = scheduledDays.has(day);
                  const active = selectedCalDay === day;
                  return (
                    <button
                      key={day}
                      type="button"
                      onClick={() => setSelectedCalDay(day)}
                      className={`h-[40px] rounded-full text-[13px] font-dot tabular-nums flex flex-col items-center justify-center transition-all ${
                        active
                          ? 'dd-pill-lime text-[#18181A] font-semibold'
                          : hasEvent
                            ? 'dd-glass-magenta text-white'
                            : 'text-[#18181A] hover:bg-white/70'
                      }`}
                    >
                      <span>{day}</span>
                      {hasEvent && !active && (
                        <span className="w-1 h-1 rounded-full bg-[#E2F17E] mt-0.5" />
                      )}
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="rounded-[24px] dd-glass-earth text-white p-4 flex items-center justify-between">
              <div>
                <p className="text-[11px] text-white/80 font-medium tabular-nums">
                  Nov <span className="font-dot text-[12px]">{selectedCalDay}</span>, 2026
                </p>
                <p className="text-[17px] font-light text-white">
                  {state.events.find((e) => e.dayNumber === selectedCalDay)?.title ||
                    'Open Calendar Slot'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => actions.navigate('event-selection')}
                className="h-[38px] px-4 rounded-full dd-pill-lime text-[#18181A] text-[12px] font-medium"
              >
                Assign Look
              </button>
            </div>
          </div>
          <BottomNav activeTab="wardrobe" actions={actions} />
        </div>
      );
    }

    // 47. Weekly Planner
    case 'weekly-planner': {
      const week = [
        { day: 'MON', num: 23, weather: '13°C', look: state.outfits[2] },
        { day: 'TUE', num: 24, weather: '15°C', look: state.outfits[1] },
        { day: 'WED', num: 25, weather: '14°C', look: state.outfits[0] },
        { day: 'THU', num: 26, weather: '14°C', look: state.outfits[0] },
        { day: 'FRI', num: 27, weather: '16°C', look: state.outfits[1] },
        { day: 'SAT', num: 28, weather: '12°C', look: state.outfits[2] },
        { day: 'SUN', num: 29, weather: '14°C', look: state.outfits[0] },
      ];
      return (
        <div className="min-h-full bg-pearl-atmosphere text-[#18181A] flex flex-col">
          <MobileHeader
            title="Weekly Planner"
            onBack={actions.goBack}
            actions={actions}
            state={state}
          />
          <div className="flex-1 px-[18px] py-3 pb-24 space-y-2.5">
            {week.map((w) => (
              <button
                key={w.day}
                type="button"
                onClick={() => actions.openOutfit(w.look.id)}
                className="w-full rounded-[22px] dd-glass-card p-3 flex items-center gap-3.5 text-left"
              >
                <div className="w-12 text-center shrink-0">
                  <p className="text-[10px] font-medium text-[#BA2D78]">{w.day}</p>
                  <p className="font-dot text-[22px] text-[#18181A] leading-none tabular-nums mt-0.5">
                    {w.num}
                  </p>
                  <p className="text-[10px] text-[#706E67] mt-0.5 tabular-nums">{w.weather}</p>
                </div>
                <div className="w-14 h-16 rounded-[14px] overflow-hidden shrink-0 bg-[#ECE9E0]">
                  <DaydreamImage
                    src={w.look.heroImage}
                    alt={w.look.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-[11px] text-[#706E67]">{w.look.occasion}</p>
                  <p className="text-[16px] font-light text-[#18181A] truncate">
                    {w.look.title}
                  </p>
                </div>
                <ArrowUpRight className="w-4 h-4 text-[#706E67] shrink-0" />
              </button>
            ))}
          </div>
          <BottomNav activeTab="wardrobe" actions={actions} />
        </div>
      );
    }

    // 48. Event Selection
    case 'event-selection': {
      const presets = [
        { title: 'Atelier Press Dinner', time: '20:00', location: 'Rue Saint-Honoré' },
        { title: 'Client Wardrobe Pitch', time: '11:00', location: 'Atelier North' },
        { title: 'Sunday Museum Visit', time: '14:30', location: 'Fondation Louis' },
      ];
      return (
        <div className="min-h-full bg-pearl-atmosphere text-[#18181A] flex flex-col">
          <MobileHeader
            title="Schedule Event Look"
            onBack={actions.goBack}
            actions={actions}
            state={state}
          />
          <div className="flex-1 px-[18px] py-3 pb-10 space-y-3">
            <p className="text-[13px] text-[#706E67]">
              Assign an event on{' '}
              <span className="font-medium text-[#18181A]">Nov {selectedCalDay}, 2026</span> to
              reserve your selected outfit and weather check.
            </p>
            {presets.map((p) => (
              <button
                key={p.title}
                type="button"
                onClick={() => {
                  const shortDays = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];
                  const titleDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
                  const dayIdx = (selectedCalDay - 1) % 7;
                  const evt = {
                    id: `evt-${Date.now()}`,
                    dateLabel: `${titleDays[dayIdx]}, Nov ${selectedCalDay}`,
                    dayNumber: selectedCalDay,
                    dayShort: shortDays[dayIdx],
                    title: p.title,
                    time: p.time,
                    location: p.location,
                    weather: '14°C · Clear',
                    outfitId: state.selectedOutfitId || state.outfits[0].id,
                  };
                  actions.updateState({
                    events: [evt, ...state.events],
                    selectedEventId: evt.id,
                  });
                  actions.showToast(`Scheduled ${p.title} for Nov ${selectedCalDay}`);
                  actions.navigate('scheduled-outfit-details');
                }}
                className="w-full rounded-[22px] dd-glass-card p-4 flex items-center justify-between text-left hover:bg-white/90 transition-colors"
              >
                <div>
                  <p className="text-[17px] font-light text-[#18181A]">{p.title}</p>
                  <p className="text-[12px] text-[#706E67] mt-0.5">
                    <span className="font-dot text-[12.5px] text-[#18181A]">{p.time}</span> ·{' '}
                    {p.location}
                  </p>
                </div>
                <span className="w-8 h-8 rounded-full dd-pill-lime flex items-center justify-center text-[#18181A]">
                  <Check className="w-4 h-4" />
                </span>
              </button>
            ))}
          </div>
        </div>
      );
    }

    // 49. Scheduled Outfit Details
    case 'scheduled-outfit-details':
    default: {
      const look = state.outfits.find((o) => o.id === selectedEvent.outfitId) || state.outfits[0];
      return (
        <div className="min-h-full bg-pearl-atmosphere text-[#18181A] flex flex-col">
          <MobileHeader
            title="Scheduled Look"
            onBack={actions.goBack}
            actions={actions}
            state={state}
          />
          <div className="flex-1 pb-24 space-y-4">
            <div className="px-[18px] pt-1">
              <div className="h-[350px] rounded-[28px] overflow-hidden dd-glass-card">
                <DaydreamImage
                  src={look.heroImage}
                  alt={look.title}
                  className="w-full h-full object-cover object-top"
                />
              </div>
            </div>

            <div className="px-[18px] space-y-4">
              <div>
                <p className="text-[11.5px] font-medium text-[#BA2D78]">
                  {selectedEvent.dateLabel} · {selectedEvent.weather}
                </p>
                <h2 className="text-[26px] font-light text-[#18181A] leading-tight mt-0.5">
                  {selectedEvent.title}
                </h2>
                <div className="flex items-center gap-4 text-[12px] text-[#706E67] mt-2">
                  <span className="flex items-center gap-1">
                    <Clock className="w-3.5 h-3.5 text-[#BA2D78]" />
                    <span className="font-dot text-[13px] text-[#18181A]">
                      {selectedEvent.time}
                    </span>
                  </span>
                  <span className="flex items-center gap-1">
                    <MapPin className="w-3.5 h-3.5 text-[#52656B]" />
                    {selectedEvent.location}
                  </span>
                </div>
              </div>

              <div className="rounded-[24px] dd-glass-earth text-white p-4 space-y-3">
                <div>
                  <p className="text-[13px] font-medium text-white">
                    Reserved Look: {look.title}
                  </p>
                  <p className="text-[12.5px] text-white/82 leading-relaxed mt-1">
                    {look.stylistNote}
                  </p>
                </div>
                <GlassDotTrackGauge
                  leftValue={`${look.matchScore}%`}
                  leftLabel="Fit"
                  centerLabel={selectedEvent.time}
                  rightValue="14°C"
                  rightLabel="Clear"
                />
              </div>
            </div>
          </div>

          <StickyBottomBar>
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => actions.openOutfit(look.id)}
                className="h-[54px] px-5 rounded-full dd-glass-pill text-[13px] font-medium text-[#18181A]"
              >
                Inspect Pieces
              </button>
              <div className="flex-1">
                <PixelArrowPillCTA
                  label="Swap Outfit"
                  variant="burgundy"
                  onClick={() =>
                    actions.navigate('outfit-customization', { selectedOutfitId: look.id })
                  }
                />
              </div>
            </div>
          </StickyBottomBar>
        </div>
      );
    }
  }
};
