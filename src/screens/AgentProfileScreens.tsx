import React, { useState } from 'react';
import {
  ArrowUpRight,
  Bell,
  Bookmark,
  Check,
  HelpCircle,
  Heart,
  History,
  Lock,
  Package,
  Palette,
  Settings,
  Shield,
  Sparkles,
  TrendingDown,
  Wand2,
} from '../components/DaydreamIcons';
import { PRODUCTS } from '../data/daydreamData';
import { DaydreamImage } from '../components/DaydreamImage';
import {
  BottomNav,
  DaydreamActions,
  DaydreamAppState,
  EmptyStateCard,
  GlassDotTrackGauge,
  GlassMetricCapsule,
  MobileHeader,
  PixelArrowPillCTA,
  StickyBottomBar,
} from '../components/MobilePrimitives';

export const AgentProfileScreens: React.FC<{
  state: DaydreamAppState;
  actions: DaydreamActions;
}> = ({ state, actions }) => {
  const [nameInput, setNameInput] = useState(state.user.name);
  const [cityInput, setCityInput] = useState(state.user.city);
  const [heightInput, setHeightInput] = useState(state.user.height);
  const [currency, setCurrency] = useState('USD ($)');
  const [autoDeletePhotos, setAutoDeletePhotos] = useState(true);
  const [biometricLock, setBiometricLock] = useState(true);

  switch (state.currentScreen) {
    // 60. Shopping Agent
    case 'shopping-agent':
      return (
        <div className="min-h-full bg-pearl-atmosphere text-[#18181A] flex flex-col">
          <MobileHeader
            title="AI Shopping Agent"
            onBack={actions.goBack}
            actions={actions}
            state={state}
          />
          <div className="flex-1 px-[18px] py-3 pb-10 space-y-4">
            <div className="rounded-[28px] dd-glass-earth text-white p-5 space-y-3 animate-dd-stagger">
              <div className="flex items-center gap-2 text-[11px] font-medium text-[#E2F17E]">
                <Wand2 className="w-4 h-4" />
                <span>Autonomous Concierge</span>
              </div>
              <h2 className="text-[24px] font-light leading-tight tracking-[-0.025em] text-white">
                Monitoring <span className="font-dot text-[26px]">12</span> luxury boutiques on
                your behalf.
              </h2>
              <p className="text-[12.5px] text-white/82 leading-relaxed">
                Your agent watches exact size S &amp; EU 38 inventory, archival restocks, and private
                markdowns.
              </p>
              <GlassDotTrackGauge
                leftValue="12"
                leftLabel="Boutiques"
                centerLabel="Live Watch"
                rightValue={`${state.alerts.filter((a) => a.triggered).length || 2}`}
                rightLabel="Triggered"
              />
            </div>

            <div className="space-y-3 animate-dd-stagger-1">
              {state.agentRules.map((rule) => (
                <div
                  key={rule.id}
                  className="rounded-[24px] dd-glass-card p-4 flex items-center justify-between gap-3"
                >
                  <div className="min-w-0">
                    <p className="text-[14.5px] font-medium text-[#18181A]">{rule.title}</p>
                    <p className="text-[12px] text-[#706E67] mt-0.5">{rule.criteria}</p>
                    <p className="text-[11px] font-medium text-[#BA2D78] mt-1 tabular-nums">
                      <span className="font-dot text-[12.5px]">{rule.matchesFound}</span> live
                      matches available
                    </p>
                  </div>
                  <button
                    type="button"
                    aria-label={`Toggle ${rule.title}`}
                    aria-pressed={rule.active}
                    onClick={() => {
                      const next = state.agentRules.map((r) =>
                        r.id === rule.id ? { ...r, active: !r.active } : r
                      );
                      actions.updateState({ agentRules: next });
                      actions.showToast(`${rule.title} ${!rule.active ? 'activated' : 'paused'}`);
                    }}
                    className={`relative after:absolute after:-inset-2 w-12 h-7 rounded-full p-1 transition-colors shrink-0 ${
                      rule.active ? 'dd-pill-lime' : 'bg-[#18181A]/15'
                    }`}
                  >
                    <span
                      className={`block w-5 h-5 rounded-full shadow-2xs transition-transform ${
                        rule.active ? 'translate-x-5 bg-[#18181A]' : 'translate-x-0 bg-white'
                      }`}
                    />
                  </button>
                </div>
              ))}
            </div>

            <PixelArrowPillCTA
              label={`Manage Price Alerts (${state.alerts.length})`}
              variant="burgundy"
              onClick={() => actions.navigate('price-alerts')}
            />
          </div>
        </div>
      );

    // 61. Price Alerts
    case 'price-alerts':
      return (
        <div className="min-h-full bg-pearl-atmosphere text-[#18181A] flex flex-col">
          <MobileHeader
            title="Price Alerts"
            onBack={actions.goBack}
            actions={actions}
            state={state}
          />
          <div className="flex-1 px-[18px] py-3 pb-10 space-y-3">
            {state.alerts.length === 0 ? (
              <EmptyStateCard
                title="No Active Price Alerts"
                description="Tap Price Alert on any Atelier garment to track private markdowns automatically."
                actionLabel="Explore Atelier"
                onAction={() => actions.navigate('explore-fashion')}
              />
            ) : (
              state.alerts.map((alert) => {
              const prod = PRODUCTS.find((p) => p.id === alert.productId) || PRODUCTS[0];
              return (
                <div
                  key={alert.id}
                  className={`rounded-[24px] p-3.5 flex items-center gap-3.5 ${
                    alert.triggered ? 'dd-glass-magenta text-white' : 'dd-glass-card text-[#18181A]'
                  }`}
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
                    <div className="flex items-center gap-1.5 text-[11px] font-medium">
                      <TrendingDown
                        className={`w-3.5 h-3.5 ${
                          alert.triggered ? 'text-[#E2F17E]' : 'text-[#BA2D78]'
                        }`}
                      />
                      <span className={alert.triggered ? 'text-white' : 'text-[#706E67]'}>
                        {alert.triggered ? (
                          'Target Reached'
                        ) : (
                          <>
                            Target <span className="font-dot">${alert.targetPrice}</span>
                          </>
                        )}
                      </span>
                    </div>
                    <p
                      className={`text-[16px] font-light truncate ${
                        alert.triggered ? 'text-white' : 'text-[#18181A]'
                      }`}
                    >
                      {prod.name}
                    </p>
                    <p
                      className={`text-[11.5px] mt-0.5 ${
                        alert.triggered ? 'text-white/80' : 'text-[#706E67]'
                      }`}
                    >
                      {alert.note}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => actions.addToBag(prod.id, prod.sizes[0])}
                    className="h-[36px] px-4 rounded-full dd-pill-lime text-[#18181A] text-[11.5px] font-medium shrink-0"
                  >
                    Buy <span className="font-dot">${prod.price}</span>
                  </button>
                </div>
              );
            }))}
          </div>
        </div>
      );

    // 62. Notification Center
    case 'notification-center':
      return (
        <div className="min-h-full bg-pearl-atmosphere text-[#18181A] flex flex-col">
          <MobileHeader
            title="Notifications"
            onBack={actions.goBack}
            actions={actions}
            state={state}
            rightSlot={
              <button
                type="button"
                onClick={() => {
                  actions.updateState({
                    notifications: state.notifications.map((n) => ({ ...n, unread: false })),
                  });
                  actions.showToast('All notifications marked read');
                }}
                className="text-[11.5px] font-medium text-[#BA2D78] mr-1"
              >
                Mark Read
              </button>
            }
          />
          <div className="flex-1 py-3 pb-10 space-y-2.5">
            {state.uiState === 'empty' || state.notifications.length === 0 ? (
              <EmptyStateCard
                title="All Caught Up"
                description="Price drop triggers, stylist look proposals, and courier alerts appear here."
                actionLabel="Back to Home"
                onAction={() => {
                  actions.setUiState('default');
                  actions.navigate('home-dashboard');
                }}
              />
            ) : (
              <div className="px-[18px] space-y-2.5">
                {state.notifications.map((notif) => (
                  <button
                    key={notif.id}
                    type="button"
                    onClick={() => {
                      actions.updateState({
                        notifications: state.notifications.map((n) =>
                          n.id === notif.id ? { ...n, unread: false } : n
                        ),
                      });
                      actions.navigate(notif.targetScreen);
                    }}
                    className={`w-full rounded-[22px] p-4 text-left transition-all ${
                      notif.unread
                        ? 'dd-glass-magenta text-white'
                        : 'dd-glass-card text-[#18181A]'
                    }`}
                  >
                    <div className="flex items-center justify-between text-[11px]">
                      <span
                        className={`font-medium ${
                          notif.unread ? 'text-[#E2F17E]' : 'text-[#BA2D78]'
                        }`}
                      >
                        {notif.category}
                      </span>
                      <span className={notif.unread ? 'text-white/80' : 'text-[#706E67]'}>
                        {notif.time}
                      </span>
                    </div>
                    <p
                      className={`text-[14px] font-medium mt-1 ${
                        notif.unread ? 'text-white' : 'text-[#18181A]'
                      }`}
                    >
                      {notif.title}
                    </p>
                    <p
                      className={`text-[12px] mt-0.5 leading-relaxed ${
                        notif.unread ? 'text-white/82' : 'text-[#706E67]'
                      }`}
                    >
                      {notif.body}
                    </p>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>
      );

    // 63. My Profile
    case 'my-profile':
      return (
        <div className="min-h-full bg-pearl-atmosphere text-[#18181A] flex flex-col">
          <MobileHeader title="Profile" actions={actions} state={state} showBell />
          <div className="flex-1 px-[18px] py-3 pb-24 space-y-4">
            {/* Member Identity */}
            <div className="rounded-[26px] dd-glass-card p-4 flex items-center gap-3.5 animate-dd-stagger">
              <div className="w-15 h-15 rounded-full overflow-hidden shrink-0 border-2 border-white shadow-sm">
                <DaydreamImage
                  src={state.user.avatar}
                  alt={state.user.name}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="min-w-0 flex-1">
                <p className="text-[10.5px] text-[#BA2D78] font-medium">
                  {state.user.membershipTier}
                </p>
                <h2 className="text-[21px] font-light text-[#18181A] leading-tight truncate">
                  {state.user.name}
                </h2>
                <p className="text-[12px] text-[#706E67]">
                  {state.user.handle} · {state.user.city}
                </p>
              </div>
              <button
                type="button"
                onClick={() => actions.navigate('edit-profile')}
                className="h-[36px] px-4 rounded-full dd-pill-lime text-[12px] font-medium text-[#18181A]"
              >
                Edit
              </button>
            </div>

            {/* Quick Liquid-Glass Metric Capsules */}
            <div className="grid grid-cols-2 gap-2.5 animate-dd-stagger-1">
              <GlassMetricCapsule
                tone="magenta"
                value={String(state.wishlistIds.length)}
                unit="saved"
                caption="Wishlist Atelier Pieces"
                onClick={() => actions.navigate('wishlist')}
              />
              <GlassMetricCapsule
                tone="earth"
                value={String(state.outfits.filter((o) => o.saved).length)}
                unit="looks"
                caption="Curated Outfits & Orders"
                onClick={() => actions.navigate('saved-outfits')}
              />
            </div>

            <div className="grid grid-cols-3 gap-2 animate-dd-stagger-1">
              <button
                type="button"
                onClick={() => actions.navigate('wishlist')}
                className="rounded-[22px] dd-glass-card p-3 text-left flex flex-col justify-between"
              >
                <span className="dd-lime-underglow dd-icon-orb w-8 h-8 rounded-full flex items-center justify-center">
                  <Heart className="w-4 h-4 text-[#BA2D78]" />
                </span>
                <p className="text-[11px] font-medium text-[#18181A] mt-2">Wishlist</p>
              </button>
              <button
                type="button"
                onClick={() => actions.navigate('saved-outfits')}
                className="rounded-[22px] dd-glass-card p-3 text-left flex flex-col justify-between"
              >
                <span className="dd-lime-underglow dd-icon-orb w-8 h-8 rounded-full flex items-center justify-center">
                  <Bookmark className="w-4 h-4 text-[#52656B]" />
                </span>
                <p className="text-[11px] font-medium text-[#18181A] mt-2">Outfits</p>
              </button>
              <button
                type="button"
                onClick={() => actions.navigate('order-history')}
                className="rounded-[22px] dd-glass-card p-3 text-left flex flex-col justify-between"
              >
                <span className="dd-lime-underglow dd-icon-orb w-8 h-8 rounded-full flex items-center justify-center">
                  <Package className="w-4 h-4 text-[#C68952]" />
                </span>
                <p className="text-[11px] font-medium text-[#18181A] mt-2">
                  Orders (<span className="font-dot text-[#18181A]">{state.orders.length}</span>)
                </p>
              </button>
            </div>

            {/* Hub Links */}
            <div className="rounded-[26px] dd-glass-card divide-y divide-[#18181A]/[0.08] animate-dd-stagger-2">
              {[
                { label: 'AI Shopping Agent', screen: 'shopping-agent' as const, Icon: Wand2 },
                { label: 'Price Drop Alerts', screen: 'price-alerts' as const, Icon: TrendingDown },
                { label: 'Virtual Try-On Archive', screen: 'tryon-history' as const, Icon: History },
                { label: 'Style DNA Settings', screen: 'style-settings' as const, Icon: Palette },
                { label: 'Account Preferences', screen: 'account-settings' as const, Icon: Settings },
                { label: 'Privacy & Security', screen: 'privacy-security' as const, Icon: Shield },
                { label: 'Atelier Help & Support', screen: 'help-support' as const, Icon: HelpCircle },
              ].map(({ label, screen, Icon }) => (
                <button
                  key={screen}
                  type="button"
                  onClick={() => actions.navigate(screen)}
                  className="w-full px-4 py-3 flex items-center justify-between text-left hover:bg-white/60 transition-colors first:rounded-t-[26px] last:rounded-b-[26px]"
                >
                  <span className="flex items-center gap-3 text-[13.5px] font-normal text-[#18181A]">
                    <span className="dd-lime-underglow dd-icon-orb w-8 h-8 rounded-full flex items-center justify-center shrink-0">
                      <Icon className="w-4 h-4 text-[#18181A]" />
                    </span>
                    <span>{label}</span>
                  </span>
                  <span className="dd-lime-underglow dd-icon-orb w-7 h-7 rounded-full flex items-center justify-center shrink-0">
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#18181A]" />
                  </span>
                </button>
              ))}
            </div>
          </div>
          <BottomNav activeTab="profile" actions={actions} />
        </div>
      );

    // 64. Edit Profile
    case 'edit-profile':
      return (
        <div className="min-h-full bg-pearl-atmosphere text-[#18181A] flex flex-col">
          <MobileHeader
            title="Edit Profile"
            onBack={actions.goBack}
            actions={actions}
            state={state}
            showBag={false}
          />
          <div className="flex-1 px-[18px] py-3 pb-24 space-y-4">
            <div className="rounded-[26px] dd-glass-card p-4 space-y-4">
              <label className="block">
                <span className="text-[11.5px] font-medium text-[#706E67]">Full Name</span>
                <input
                  type="text"
                  value={nameInput}
                  onChange={(e) => setNameInput(e.target.value)}
                  className="mt-1.5 w-full h-[46px] rounded-[16px] bg-white/85 border border-[#18181A]/10 px-3.5 text-[14px] text-[#18181A] focus:bg-white focus:outline-none"
                />
              </label>
              <label className="block">
                <span className="text-[11.5px] font-medium text-[#706E67]">
                  City &amp; Climate Zone
                </span>
                <input
                  type="text"
                  value={cityInput}
                  onChange={(e) => setCityInput(e.target.value)}
                  className="mt-1.5 w-full h-[46px] rounded-[16px] bg-white/85 border border-[#18181A]/10 px-3.5 text-[14px] text-[#18181A] focus:bg-white focus:outline-none"
                />
              </label>
              <label className="block">
                <span className="text-[11.5px] font-medium text-[#706E67]">
                  Height (For Virtual Try-On)
                </span>
                <input
                  type="text"
                  value={heightInput}
                  onChange={(e) => setHeightInput(e.target.value)}
                  className="mt-1.5 w-full h-[46px] rounded-[16px] bg-white/85 border border-[#18181A]/10 px-3.5 text-[14px] text-[#18181A] focus:bg-white focus:outline-none"
                />
              </label>
            </div>
          </div>
          <StickyBottomBar>
            <PixelArrowPillCTA
              label="Save Changes"
              variant="burgundy"
              onClick={() => {
                actions.updateState({
                  user: {
                    ...state.user,
                    name: nameInput.trim() || state.user.name,
                    city: cityInput.trim() || state.user.city,
                    height: heightInput.trim() || state.user.height,
                  },
                });
                actions.showToast('Profile saved');
                actions.navigate('my-profile');
              }}
            />
          </StickyBottomBar>
        </div>
      );

    // 65. Style Settings
    case 'style-settings':
      return (
        <div className="min-h-full bg-pearl-atmosphere text-[#18181A] flex flex-col">
          <MobileHeader
            title="Style Settings"
            onBack={actions.goBack}
            actions={actions}
            state={state}
          />
          <div className="flex-1 px-[18px] py-3 pb-10 space-y-4">
            <p className="text-[13px] text-[#706E67]">
              Adjust any dimension of your Daydream AI curation profile.
            </p>
            <div className="rounded-[26px] dd-glass-card divide-y divide-[#18181A]/[0.08]">
              {[
                {
                  label: 'Style Archetypes',
                  value: state.stylePrefs.archetypes.join(', '),
                  target: 'style-preferences' as const,
                },
                {
                  label: 'Signature Colors',
                  value: state.stylePrefs.colors.join(', '),
                  target: 'favorite-colors' as const,
                },
                {
                  label: 'Followed Ateliers',
                  value: state.stylePrefs.brands.join(', '),
                  target: 'favorite-brands' as const,
                },
                {
                  label: 'Sizing & Fit',
                  value: `${state.stylePrefs.topSize} / ${state.stylePrefs.bottomSize} / EU ${state.stylePrefs.shoeSize}`,
                  target: 'size-fit' as const,
                },
                {
                  label: 'Budget Ceiling',
                  value: `Up to $${state.stylePrefs.budgetMax}`,
                  target: 'budget-preferences' as const,
                },
              ].map((row) => (
                <button
                  key={row.label}
                  type="button"
                  onClick={() => actions.navigate(row.target)}
                  className="w-full p-4 flex items-center justify-between text-left hover:bg-white/60 transition-colors first:rounded-t-[26px] last:rounded-b-[26px]"
                >
                  <div className="min-w-0 pr-3">
                    <p className="text-[12.5px] font-medium text-[#18181A]">{row.label}</p>
                    <p className="text-[12px] text-[#706E67] truncate mt-0.5">{row.value}</p>
                  </div>
                  <span className="dd-lime-underglow dd-icon-orb w-7 h-7 rounded-full flex items-center justify-center shrink-0">
                    <ArrowUpRight className="w-3.5 h-3.5 text-[#BA2D78]" />
                  </span>
                </button>
              ))}
            </div>
          </div>
        </div>
      );

    // 66. Account Settings
    case 'account-settings':
      return (
        <div className="min-h-full bg-pearl-atmosphere text-[#18181A] flex flex-col">
          <MobileHeader
            title="Account Settings"
            onBack={actions.goBack}
            actions={actions}
            state={state}
          />
          <div className="flex-1 px-[18px] py-3 pb-10 space-y-3.5">
            <div className="rounded-[24px] dd-glass-card p-4 space-y-3">
              <p className="text-[12.5px] font-medium text-[#18181A]">Display Currency</p>
              <div className="grid grid-cols-3 gap-2">
                {['USD ($)', 'EUR (€)', 'GBP (£)'].map((cur) => (
                  <button
                    key={cur}
                    type="button"
                    onClick={() => {
                      setCurrency(cur);
                      actions.showToast(`Currency updated to ${cur}`);
                    }}
                    className={`h-[40px] rounded-full text-[12px] font-medium transition-all ${
                      currency === cur
                        ? 'dd-pill-lime text-[#18181A]'
                        : 'bg-white/75 border border-[#18181A]/10 text-[#18181A]'
                    }`}
                  >
                    {cur}
                  </button>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => actions.navigate('notification-center')}
              className="w-full rounded-[24px] dd-glass-card p-4 flex items-center justify-between"
            >
              <span className="flex items-center gap-2.5 text-[13.5px] font-normal text-[#18181A]">
                <span className="dd-lime-underglow dd-icon-orb w-8 h-8 rounded-full flex items-center justify-center">
                  <Bell className="w-4 h-4 text-[#18181A]" />
                </span>
                <span>Manage Alert Notifications</span>
              </span>
              <span className="dd-lime-underglow dd-icon-orb w-7 h-7 rounded-full flex items-center justify-center">
                <ArrowUpRight className="w-3.5 h-3.5 text-[#18181A]" />
              </span>
            </button>

            <button
              type="button"
              onClick={() => actions.navigate('welcome')}
              className="w-full h-[48px] rounded-full dd-glass-magenta text-[13px] font-medium text-white"
            >
              Sign Out of Daydream
            </button>
          </div>
        </div>
      );

    // 67. Privacy & Security
    case 'privacy-security':
      return (
        <div className="min-h-full bg-pearl-atmosphere text-[#18181A] flex flex-col">
          <MobileHeader
            title="Privacy & Security"
            onBack={actions.goBack}
            actions={actions}
            state={state}
          />
          <div className="flex-1 px-[18px] py-3 pb-10 space-y-3">
            <div className="rounded-[24px] dd-glass-card p-4 flex items-center justify-between gap-3">
              <div>
                <p className="text-[13.5px] font-medium text-[#18181A]">
                  Auto-Purge Try-On Photos
                </p>
                <p className="text-[11.5px] text-[#706E67] mt-0.5">
                  Automatically delete raw body captures after 24 hours.
                </p>
              </div>
              <button
                type="button"
                aria-label="Toggle auto-purge try-on photos"
                aria-pressed={autoDeletePhotos}
                onClick={() => {
                  setAutoDeletePhotos((v) => {
                    const next = !v;
                    actions.showToast(
                      next ? 'Auto-purge enabled (24h)' : 'Auto-purge paused'
                    );
                    return next;
                  });
                }}
                className={`relative after:absolute after:-inset-2 w-12 h-7 rounded-full p-1 transition-colors shrink-0 ${
                  autoDeletePhotos ? 'dd-pill-lime' : 'bg-[#18181A]/15'
                }`}
              >
                <span
                  className={`block w-5 h-5 rounded-full transition-transform ${
                    autoDeletePhotos ? 'translate-x-5 bg-[#18181A]' : 'translate-x-0 bg-white'
                  }`}
                />
              </button>
            </div>

            <div className="rounded-[24px] dd-glass-card p-4 flex items-center justify-between gap-3">
              <div>
                <p className="text-[13.5px] font-medium text-[#18181A]">Face ID Vault Lock</p>
                <p className="text-[11.5px] text-[#706E67] mt-0.5">
                  Require biometric verification for checkout &amp; wardrobe.
                </p>
              </div>
              <button
                type="button"
                aria-label="Toggle Face ID vault lock"
                aria-pressed={biometricLock}
                onClick={() => {
                  setBiometricLock((v) => {
                    const next = !v;
                    actions.showToast(
                      next ? 'Face ID vault lock enabled' : 'Face ID vault lock paused'
                    );
                    return next;
                  });
                }}
                className={`relative after:absolute after:-inset-2 w-12 h-7 rounded-full p-1 transition-colors shrink-0 ${
                  biometricLock ? 'dd-pill-lime' : 'bg-[#18181A]/15'
                }`}
              >
                <span
                  className={`block w-5 h-5 rounded-full transition-transform ${
                    biometricLock ? 'translate-x-5 bg-[#18181A]' : 'translate-x-0 bg-white'
                  }`}
                />
              </button>
            </div>

            <div className="rounded-[24px] dd-glass-card p-4 flex items-center gap-3">
              <Lock className="w-4 h-4 text-[#BA2D78] shrink-0" />
              <p className="text-[12px] text-[#706E67]">
                End-to-end TLS encryption active for all saved payment cards and try-on renders.
              </p>
            </div>
          </div>
        </div>
      );

    // 68. Help & Support
    case 'help-support':
    default:
      return (
        <div className="min-h-full bg-pearl-atmosphere text-[#18181A] flex flex-col">
          <MobileHeader
            title="Atelier Support"
            onBack={actions.goBack}
            actions={actions}
            state={state}
          />
          <div className="flex-1 px-[18px] py-3 pb-10 space-y-4">
            <div className="rounded-[28px] dd-glass-magenta text-white p-5 space-y-3">
              <p className="text-[11px] font-medium text-[#E2F17E]">
                <span className="font-dot text-[12px]">24/7</span> Private Concierge
              </p>
              <h2 className="text-[24px] font-light leading-tight tracking-[-0.02em] text-white">
                How can our Paris &amp; NYC stylists assist?
              </h2>
              <PixelArrowPillCTA
                label="Open Concierge Thread"
                variant="solar"
                onClick={() => actions.navigate('ai-stylist-chat')}
              />
            </div>

            <div className="space-y-2.5">
              {[
                {
                  q: 'How accurate is Virtual Try-On sizing?',
                  a: '96.4% sleeve & shoulder accuracy using 24-point body proportion calibration.',
                },
                {
                  q: 'Complimentary 30-day Atelier Returns',
                  a: 'Schedule courier pickup directly from Order History at zero cost.',
                },
                {
                  q: 'Can I pair my own closet with shop items?',
                  a: 'Yes—use AI Closet Matching inside Wardrobe to mix owned and new garments.',
                },
              ].map((faq) => (
                <div key={faq.q} className="rounded-[22px] dd-glass-card p-4 space-y-1">
                  <p className="text-[13.5px] font-medium text-[#18181A] flex items-center gap-2">
                    <Check className="w-3.5 h-3.5 text-[#BA2D78] shrink-0" />
                    <span>{faq.q}</span>
                  </p>
                  <p className="text-[12px] text-[#706E67] leading-relaxed pl-5.5">{faq.a}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      );
  }
};
