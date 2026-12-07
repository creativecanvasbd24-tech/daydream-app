import React, { useMemo, useState } from 'react';
import {
  Check,
  CreditCard,
  MapPin,
  Minus,
  Package,
  Plus,
  ShieldCheck,
  Trash2,
  Truck,
} from '../components/DaydreamIcons';
import { PRODUCTS } from '../data/daydreamData';
import { DaydreamImage } from '../components/DaydreamImage';
import {
  ChromeSealBadge,
  DaydreamActions,
  DaydreamAppState,
  EmptyStateCard,
  GlassActionBarCTA,
  GlassDotTrackGauge,
  MobileHeader,
  PixelArrowPillCTA,
  ProductCard,
  StickyBottomBar,
} from '../components/MobilePrimitives';

const SAVED_ADDRESSES = [
  {
    id: 'addr-1',
    label: 'Primary Residence',
    recipient: 'Clara Vance',
    street: '24 Rue du Faubourg Saint-Honoré',
    city: 'Paris 75008 · France',
    phone: '+33 1 42 68 55 00',
  },
  {
    id: 'addr-2',
    label: 'Atelier Studio',
    recipient: 'Clara Vance · Daydream Press',
    street: '412 Mercer Street, Suite 4B',
    city: 'New York, NY 10013',
    phone: '+1 (212) 555-0194',
  },
];

const DELIVERY_OPTIONS = [
  {
    id: 'del-courier',
    title: 'Boutique Same-Day Courier',
    eta: 'Arrives Today, 5–8 PM · Garment Bag Included',
    price: 25,
  },
  {
    id: 'del-express',
    title: 'Complimentary Express Air',
    eta: 'Arrives in 2 Business Days · Insured Signature',
    price: 0,
  },
  {
    id: 'del-pickup',
    title: 'Private Atelier Fitting Pickup',
    eta: 'Ready in 2 Hours · Complimentary Tailoring Pinning',
    price: 0,
  },
];

const PAYMENT_METHODS = [
  { id: 'pay-apple', title: 'Apple Pay', subtitle: 'Biometric Express Checkout' },
  { id: 'pay-visa', title: 'Visa Private •••• 4829', subtitle: 'Expires 09/28 · Clara Vance' },
  { id: 'pay-amex', title: 'Amex Platinum •••• 1004', subtitle: 'Expires 04/29 · Clara Vance' },
];

export const ShoppingCheckoutScreens: React.FC<{
  state: DaydreamAppState;
  actions: DaydreamActions;
}> = ({ state, actions }) => {
  const [promoInput, setPromoInput] = useState(state.promoCode);
  const [promoError, setPromoError] = useState('');
  const [customStreet, setCustomStreet] = useState('');

  const bagDetailed = useMemo(
    () =>
      state.bag.map((item) => ({
        ...item,
        product: PRODUCTS.find((p) => p.id === item.productId) || PRODUCTS[0],
      })),
    [state.bag]
  );

  const subtotal = bagDetailed.reduce((sum, x) => sum + x.product.price * x.quantity, 0);
  const discount = state.promoCode.toUpperCase() === 'DAYDREAM15' ? Math.round(subtotal * 0.15) : 0;
  const deliveryCost =
    DELIVERY_OPTIONS.find((d) => d.id === state.selectedDeliveryId)?.price ?? 0;
  const total = Math.max(0, subtotal - discount + (bagDetailed.length > 0 ? deliveryCost : 0));

  const selectedAddress =
    SAVED_ADDRESSES.find((a) => a.id === state.selectedAddressId) || SAVED_ADDRESSES[0];
  const selectedDelivery =
    DELIVERY_OPTIONS.find((d) => d.id === state.selectedDeliveryId) || DELIVERY_OPTIONS[1];
  const selectedPayment =
    PAYMENT_METHODS.find((p) => p.id === state.selectedPaymentId) || PAYMENT_METHODS[0];
  const activeOrder =
    state.orders.find((o) => o.id === state.selectedOrderId) || state.orders[0];

  switch (state.currentScreen) {
    // 50. Wishlist
    case 'wishlist': {
      const wishProducts = PRODUCTS.filter((p) => state.wishlistIds.includes(p.id));
      return (
        <div className="min-h-full bg-pearl-atmosphere text-[#18181A] flex flex-col">
          <MobileHeader
            title={`Wishlist (${wishProducts.length})`}
            onBack={actions.goBack}
            actions={actions}
            state={state}
          />
          <div className="flex-1 py-3 pb-10">
            {state.uiState === 'empty' || wishProducts.length === 0 ? (
              <EmptyStateCard
                title="Your Wishlist Is Quiet"
                description="Save atelier outerwear, silk slips, and loafers while browsing to track stock & price drops."
                actionLabel="Explore New Arrivals"
                onAction={() => {
                  actions.setUiState('default');
                  actions.navigate('explore-fashion');
                }}
              />
            ) : (
              <div className="px-[18px] grid grid-cols-2 gap-3">
                {wishProducts.map((prod) => (
                  <div key={prod.id} className="space-y-2">
                    <ProductCard
                      product={prod}
                      isWishlisted
                      onSelect={() => actions.openProduct(prod.id)}
                      onToggleWishlist={() => actions.toggleWishlist(prod.id)}
                    />
                    <button
                      type="button"
                      onClick={() => actions.addToBag(prod.id, prod.sizes[0])}
                      className="w-full h-[38px] rounded-full dd-pill-lime text-[12px] font-medium text-[#18181A] hover:brightness-105 transition-all"
                    >
                      Move to Bag
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      );
    }

    // 51. Shopping Bag
    case 'shopping-bag':
      return (
        <div className="min-h-full bg-pearl-atmosphere text-[#18181A] flex flex-col">
          <MobileHeader
            title="Shopping Bag"
            onBack={actions.goBack}
            actions={actions}
            state={state}
            showBag={false}
          />
          <div className="flex-1 pb-28">
            {state.uiState === 'empty' || bagDetailed.length === 0 ? (
              <EmptyStateCard
                title="Your Atelier Bag Is Empty"
                description="Discover warm ivory silk coats, wool blazers, or your saved wishlist pieces."
                actionLabel="Browse Curated Edit"
                onAction={() => {
                  actions.setUiState('default');
                  actions.navigate('explore-fashion');
                }}
              />
            ) : (
              <div className="px-[18px] pt-2 space-y-3.5">
                {bagDetailed.map((entry) => (
                  <div
                    key={`${entry.productId}-${entry.size}`}
                    className="rounded-[24px] dd-glass-card p-3 flex gap-3.5"
                  >
                    <button
                      type="button"
                      onClick={() => actions.openProduct(entry.product.id)}
                      className="w-20 h-26 rounded-[18px] overflow-hidden shrink-0 bg-[#ECE9E0]"
                    >
                      <DaydreamImage
                        src={entry.product.image}
                        alt={entry.product.name}
                        className="w-full h-full object-cover"
                      />
                    </button>
                    <div className="min-w-0 flex-1 flex flex-col justify-between">
                      <div>
                        <div className="flex items-start justify-between gap-2">
                          <p className="text-[11px] text-[#BA2D78] font-medium">
                            {entry.product.brand}
                          </p>
                          <button
                            type="button"
                            onClick={() =>
                              actions.updateBagQty(entry.productId, entry.size, -entry.quantity)
                            }
                            aria-label="Remove item"
                            className="dd-lime-underglow dd-icon-orb w-8 h-8 rounded-full flex items-center justify-center text-[#706E67] hover:text-[#BA2D78]"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                        <p className="text-[14px] font-normal text-[#18181A] truncate">
                          {entry.product.name}
                        </p>
                        <p className="text-[11.5px] text-[#706E67] mt-0.5">
                          Size {entry.size} · {entry.product.colorName}
                        </p>
                      </div>

                      <div className="flex items-center justify-between pt-2">
                        <div className="inline-flex items-center rounded-full bg-white/80 border border-[#18181A]/10 p-1">
                          <button
                            type="button"
                            onClick={() => actions.updateBagQty(entry.productId, entry.size, -1)}
                            aria-label="Decrease quantity"
                            className="dd-icon-orb w-7 h-7 rounded-full flex items-center justify-center text-[#18181A]"
                          >
                            <Minus className="w-3 h-3" />
                          </button>
                          <span className="w-7 text-center font-dot text-[13px] text-[#18181A] tabular-nums">
                            {entry.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => actions.updateBagQty(entry.productId, entry.size, 1)}
                            aria-label="Increase quantity"
                            className="dd-lime-underglow dd-icon-orb-obsidian w-7 h-7 rounded-full flex items-center justify-center text-white"
                          >
                            <Plus className="w-3 h-3" />
                          </button>
                        </div>
                        <span className="font-dot text-[18px] text-[#18181A] tabular-nums">
                          ${(entry.product.price * entry.quantity).toLocaleString()}
                        </span>
                      </div>
                    </div>
                  </div>
                ))}

                <div className="space-y-2">
                  <form
                    onSubmit={(e) => {
                      e.preventDefault();
                      const cleaned = promoInput.trim().toUpperCase();
                      if (!cleaned) {
                        setPromoError('');
                        actions.updateState({ promoCode: '' });
                        actions.showToast('Promo code cleared');
                        return;
                      }
                      if (cleaned === 'DAYDREAM15') {
                        setPromoError('');
                        setPromoInput('DAYDREAM15');
                        actions.updateState({ promoCode: 'DAYDREAM15' });
                        actions.showToast('15% Atelier invitation applied');
                      } else {
                        setPromoError('Invalid code — try DAYDREAM15 for 15% off');
                        actions.updateState({ promoCode: '' });
                        actions.showToast('Code not recognized — try DAYDREAM15');
                      }
                    }}
                    className="flex gap-2"
                  >
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => {
                        setPromoInput(e.target.value);
                        if (promoError) setPromoError('');
                      }}
                      placeholder="Promo code (try DAYDREAM15)"
                      className="flex-1 h-[46px] rounded-full bg-white/85 border border-[#18181A]/10 px-4 text-[13px] text-[#18181A] placeholder:text-[#706E67] focus:bg-white focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="h-[46px] px-5 rounded-full bg-[#18181A] text-white text-[12px] font-medium shrink-0"
                    >
                      Apply
                    </button>
                  </form>
                  {promoError && (
                    <p className="text-[11.5px] text-[#BA2D78] px-3 font-medium">{promoError}</p>
                  )}
                  {discount === 0 && (
                    <button
                      type="button"
                      onClick={() => {
                        setPromoError('');
                        setPromoInput('DAYDREAM15');
                        actions.updateState({ promoCode: 'DAYDREAM15' });
                        actions.showToast('DAYDREAM15 applied (15% off)');
                      }}
                      className="text-[11.5px] font-medium text-[#BA2D78] px-3 hover:underline"
                    >
                      Tap to apply Atelier invite: DAYDREAM15 (15% off)
                    </button>
                  )}
                </div>

                <div className="rounded-[24px] dd-glass-card p-4 space-y-2 text-[13px] tabular-nums">
                  <div className="flex justify-between text-[#706E67]">
                    <span>Subtotal</span>
                    <span className="font-dot text-[15px] text-[#18181A]">
                      ${subtotal.toLocaleString()}
                    </span>
                  </div>
                  {discount > 0 && (
                    <div className="flex justify-between text-[#BA2D78] font-medium">
                      <span>Atelier Invitation (15%)</span>
                      <span className="font-dot text-[15px]">-${discount.toLocaleString()}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-[#706E67]">
                    <span>Complimentary Insured Shipping</span>
                    <span className="text-[#18181A] font-medium">Free</span>
                  </div>
                  <div className="flex justify-between font-medium text-[#18181A] pt-2 border-t border-[#18181A]/[0.08] text-[16px]">
                    <span>Estimated Total</span>
                    <span className="font-dot text-[20px] text-[#18181A]">
                      ${(subtotal - discount).toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {bagDetailed.length > 0 && (
            <StickyBottomBar>
              <PixelArrowPillCTA
                label={`Proceed to Shipping · $${(subtotal - discount).toLocaleString()}`}
                variant="burgundy"
                onClick={() => actions.navigate('shipping-address')}
              />
            </StickyBottomBar>
          )}
        </div>
      );

    // 52. Shipping Address
    case 'shipping-address':
      return (
        <div className="min-h-full bg-pearl-atmosphere text-[#18181A] flex flex-col">
          <MobileHeader
            title="Shipping Address"
            onBack={actions.goBack}
            actions={actions}
            state={state}
            showBag={false}
          />
          <div className="flex-1 px-[18px] py-3 pb-24 space-y-4">
            <p className="text-[12px] font-normal text-[#706E67]">
              Step <span className="font-dot text-[13px] text-[#18181A]">1/4</span> · Delivery
              Destination
            </p>
            <div className="space-y-3">
              {SAVED_ADDRESSES.map((addr) => {
                const active = state.selectedAddressId === addr.id;
                return (
                  <button
                    key={addr.id}
                    type="button"
                    onClick={() => actions.updateState({ selectedAddressId: addr.id })}
                    className={`w-full rounded-[24px] p-4 text-left flex items-start justify-between transition-all ${
                      active ? 'dd-glass-earth text-white' : 'dd-glass-card text-[#18181A]'
                    }`}
                  >
                    <div className="space-y-1">
                      <p
                        className={`text-[11px] font-medium ${
                          active ? 'text-[#E2F17E]' : 'text-[#BA2D78]'
                        }`}
                      >
                        {addr.label}
                      </p>
                      <p
                        className={`text-[14.5px] font-medium ${
                          active ? 'text-white' : 'text-[#18181A]'
                        }`}
                      >
                        {addr.recipient}
                      </p>
                      <p
                        className={`text-[12.5px] ${
                          active ? 'text-white/85' : 'text-[#706E67]'
                        }`}
                      >
                        {addr.street}
                      </p>
                      <p
                        className={`text-[12px] ${
                          active ? 'text-white/75' : 'text-[#706E67]'
                        }`}
                      >
                        {addr.city}
                      </p>
                    </div>
                    {active && (
                      <span className="dd-icon-orb-obsidian w-8 h-8 rounded-full text-white flex items-center justify-center shrink-0">
                        <Check className="w-4 h-4" />
                      </span>
                    )}
                  </button>
                );
              })}
            </div>

            <div className="rounded-[24px] dd-glass-card p-4 space-y-2.5">
              <p className="text-[12px] font-medium text-[#18181A] flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#BA2D78]" />
                <span>Add Delivery Note</span>
              </p>
              <input
                type="text"
                value={customStreet}
                onChange={(e) => setCustomStreet(e.target.value)}
                placeholder="Concierge desk instructions or gate code..."
                className="w-full h-[44px] rounded-[16px] bg-white/85 border border-[#18181A]/10 px-3.5 text-[13px] text-[#18181A] placeholder:text-[#706E67] focus:bg-white focus:outline-none"
              />
            </div>
          </div>

          <StickyBottomBar>
            <GlassActionBarCTA
              label="Continue to Delivery"
              onClick={() => actions.navigate('delivery-options')}
            />
          </StickyBottomBar>
        </div>
      );

    // 53. Delivery Options
    case 'delivery-options':
      return (
        <div className="min-h-full bg-pearl-atmosphere text-[#18181A] flex flex-col">
          <MobileHeader
            title="Delivery Options"
            onBack={actions.goBack}
            actions={actions}
            state={state}
            showBag={false}
          />
          <div className="flex-1 px-[18px] py-3 pb-24 space-y-3">
            <p className="text-[12px] font-normal text-[#706E67]">
              Step <span className="font-dot text-[13px] text-[#18181A]">2/4</span> · Courier
              Selection
            </p>
            {DELIVERY_OPTIONS.map((opt) => {
              const active = state.selectedDeliveryId === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => actions.updateState({ selectedDeliveryId: opt.id })}
                  className={`w-full rounded-[24px] p-4 text-left flex items-center justify-between transition-all ${
                    active ? 'dd-glass-magenta text-white' : 'dd-glass-card text-[#18181A]'
                  }`}
                >
                  <div className="pr-3">
                    <p
                      className={`text-[14.5px] font-medium ${
                        active ? 'text-white' : 'text-[#18181A]'
                      }`}
                    >
                      {opt.title}
                    </p>
                    <p
                      className={`text-[12px] mt-1 ${
                        active ? 'text-white/82' : 'text-[#706E67]'
                      }`}
                    >
                      {opt.eta}
                    </p>
                  </div>
                  <span
                    className={`font-dot text-[15px] tabular-nums shrink-0 ${
                      active ? 'text-[#E2F17E]' : 'text-[#18181A]'
                    }`}
                  >
                    {opt.price === 0 ? 'FREE' : `$${opt.price}`}
                  </span>
                </button>
              );
            })}
          </div>
          <StickyBottomBar>
            <GlassActionBarCTA
              label="Continue to Payment"
              onClick={() => actions.navigate('payment-method')}
            />
          </StickyBottomBar>
        </div>
      );

    // 54. Payment Method
    case 'payment-method':
      return (
        <div className="min-h-full bg-pearl-atmosphere text-[#18181A] flex flex-col">
          <MobileHeader
            title="Payment Method"
            onBack={actions.goBack}
            actions={actions}
            state={state}
            showBag={false}
          />
          <div className="flex-1 px-[18px] py-3 pb-24 space-y-3">
            <p className="text-[12px] font-normal text-[#706E67]">
              Step <span className="font-dot text-[13px] text-[#18181A]">3/4</span> · Encrypted
              Billing
            </p>
            {PAYMENT_METHODS.map((pm) => {
              const active = state.selectedPaymentId === pm.id;
              return (
                <button
                  key={pm.id}
                  type="button"
                  onClick={() => actions.updateState({ selectedPaymentId: pm.id })}
                  className={`w-full rounded-[24px] p-4 flex items-center justify-between text-left transition-all ${
                    active ? 'dd-glass-earth text-white' : 'dd-glass-card text-[#18181A]'
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <CreditCard
                      className={`w-5 h-5 stroke-[1.6] ${
                        active ? 'text-[#E2F17E]' : 'text-[#BA2D78]'
                      }`}
                    />
                    <div>
                      <p
                        className={`text-[14.5px] font-medium ${
                          active ? 'text-white' : 'text-[#18181A]'
                        }`}
                      >
                        {pm.title}
                      </p>
                      <p
                        className={`text-[12px] ${
                          active ? 'text-white/80' : 'text-[#706E67]'
                        }`}
                      >
                        {pm.subtitle}
                      </p>
                    </div>
                  </div>
                  {active && (
                    <span className="dd-icon-orb-obsidian w-8 h-8 rounded-full text-white flex items-center justify-center shrink-0">
                      <Check className="w-4 h-4" />
                    </span>
                  )}
                </button>
              );
            })}
          </div>
          <StickyBottomBar>
            <GlassActionBarCTA
              label="Review Complete Order"
              onClick={() => actions.navigate('order-review')}
            />
          </StickyBottomBar>
        </div>
      );

    // 55. Order Review
    case 'order-review':
      return (
        <div className="min-h-full bg-pearl-atmosphere text-[#18181A] flex flex-col">
          <MobileHeader
            title="Order Review"
            onBack={actions.goBack}
            actions={actions}
            state={state}
            showBag={false}
          />
          {bagDetailed.length === 0 ? (
            <div className="flex-1 py-6">
              <EmptyStateCard
                title="No Items to Review"
                description="Your shopping bag is currently empty. Add pieces before reviewing checkout details."
                actionLabel="Browse Curated Edit"
                onAction={() => actions.navigate('explore-fashion')}
              />
            </div>
          ) : (
            <>
              <div className="flex-1 px-[18px] py-3 pb-24 space-y-4">
                <div className="rounded-[24px] dd-glass-card divide-y divide-[#18181A]/[0.08]">
                  <div className="p-4 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[11px] text-[#706E67]">Deliver To</p>
                      <p className="text-[13.5px] font-normal text-[#18181A] truncate">
                        {selectedAddress.street}
                      </p>
                      {customStreet.trim() && (
                        <p className="text-[11px] text-[#BA2D78] truncate mt-0.5">
                          Note: {customStreet.trim()}
                        </p>
                      )}
                    </div>
                    <button
                      type="button"
                      onClick={() => actions.navigate('shipping-address')}
                      className="text-[12px] text-[#BA2D78] font-medium shrink-0"
                    >
                      Edit
                    </button>
                  </div>
                  <div className="p-4 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[11px] text-[#706E67]">Courier</p>
                      <p className="text-[13.5px] font-normal text-[#18181A] truncate">
                        {selectedDelivery.title}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => actions.navigate('delivery-options')}
                      className="text-[12px] text-[#BA2D78] font-medium shrink-0"
                    >
                      Edit
                    </button>
                  </div>
                  <div className="p-4 flex items-center justify-between gap-3">
                    <div className="min-w-0">
                      <p className="text-[11px] text-[#706E67]">Payment</p>
                      <p className="text-[13.5px] font-normal text-[#18181A] truncate">
                        {selectedPayment.title}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={() => actions.navigate('payment-method')}
                      className="text-[12px] text-[#BA2D78] font-medium shrink-0"
                    >
                      Edit
                    </button>
                  </div>
                </div>

                <div className="rounded-[24px] dd-glass-card p-4 space-y-2.5">
                  <p className="text-[12px] font-medium text-[#706E67]">
                    Pieces (<span className="font-dot text-[#18181A]">{bagDetailed.length}</span>)
                  </p>
                  {bagDetailed.map((item) => (
                    <div
                      key={`${item.productId}-${item.size}`}
                      className="flex items-center justify-between text-[13px] tabular-nums"
                    >
                      <span className="truncate pr-2 text-[#18181A]">
                        {item.quantity}× {item.product.name} ({item.size})
                      </span>
                      <span className="font-dot text-[15px] text-[#18181A]">
                        ${item.product.price * item.quantity}
                      </span>
                    </div>
                  ))}
                  {discount > 0 && (
                    <div className="flex items-center justify-between text-[12.5px] text-[#BA2D78] tabular-nums">
                      <span>Invitation (DAYDREAM15)</span>
                      <span className="font-dot">-${discount.toLocaleString()}</span>
                    </div>
                  )}
                  <div className="pt-2.5 border-t border-[#18181A]/[0.08] flex justify-between font-medium text-[16px] tabular-nums">
                    <span>Total Due</span>
                    <span className="font-dot text-[20px] text-[#BA2D78]">
                      ${total.toLocaleString()}
                    </span>
                  </div>
                </div>
              </div>

              <StickyBottomBar>
                <PixelArrowPillCTA
                  label="Proceed to Checkout"
                  variant="burgundy"
                  onClick={() => actions.navigate('checkout')}
                />
              </StickyBottomBar>
            </>
          )}
        </div>
      );

    // 56. Checkout
    case 'checkout':
      return (
        <div className="min-h-full bg-pearl-atmosphere text-[#18181A] flex flex-col justify-between">
          <div>
            <MobileHeader
              title="Authorize Order"
              onBack={actions.goBack}
              actions={actions}
              state={state}
              showBag={false}
            />
            {bagDetailed.length === 0 ? (
              <div className="py-6">
                <EmptyStateCard
                  title="Shopping Bag Empty"
                  description="Select garments from the Atelier before authorizing payment."
                  actionLabel="Explore Atelier"
                  onAction={() => actions.navigate('explore-fashion')}
                />
              </div>
            ) : (
              <div className="px-[18px] pt-5 space-y-5">
                <div className="rounded-[28px] dd-glass-earth text-white p-6 text-center space-y-3">
                  <div className="flex justify-center">
                    <ChromeSealBadge
                      kicker={selectedPayment.title}
                      value={`$${total.toLocaleString()}`}
                      sublabel="Encrypted Atelier Pay"
                      progressPct={100}
                    />
                  </div>
                  <div className="flex items-center justify-center gap-1.5 text-[11.5px] text-white/90 pt-1">
                    <ShieldCheck className="w-4 h-4 text-[#E2F17E]" />
                    <span>Complimentary 30-day atelier returns &amp; silk garment wrap.</span>
                  </div>
                </div>
              </div>
            )}
          </div>

          {bagDetailed.length > 0 && (
            <div className="px-[18px] pb-8 space-y-2.5">
              <PixelArrowPillCTA
                label={`Confirm & Pay $${total.toLocaleString()}`}
                variant="burgundy"
                onClick={() => {
                  const newOrder = {
                    id: `DD-2026-${Math.floor(8500 + Math.random() * 900)}`,
                    date: 'Nov 26, 2026',
                    status: 'Confirmed' as const,
                    total,
                    eta: selectedDelivery.eta.split('·')[0].trim(),
                    trackingStep: 1,
                    items: bagDetailed.map((b) => ({
                      productId: b.productId,
                      size: b.size,
                      quantity: b.quantity,
                      price: b.product.price,
                    })),
                  };
                  actions.updateState({
                    orders: [newOrder, ...state.orders],
                    selectedOrderId: newOrder.id,
                    bag: [],
                  });
                  actions.showToast(`Order ${newOrder.id} confirmed`);
                  actions.navigate('order-confirmation');
                }}
              />
            </div>
          )}
        </div>
      );

    // 57. Order Confirmation
    case 'order-confirmation':
      return (
        <div className="min-h-full bg-pearl-atmosphere text-[#18181A] flex flex-col justify-between p-[18px]">
          <div className="pt-8 text-center space-y-4 animate-dd-stagger">
            <div className="flex justify-center">
              <ChromeSealBadge
                kicker="Confirmed"
                value={`#${activeOrder.id.slice(-4)}`}
                sublabel={activeOrder.eta}
                progressPct={86}
              />
            </div>
            <p className="font-dot text-[13px] text-[#BA2D78] tabular-nums">
              ORDER #{activeOrder.id}
            </p>
            <h1 className="text-[30px] font-light leading-[1.1] tracking-[-0.03em] text-[#18181A]">
              Preparing your atelier parcel.
            </h1>
            <p className="text-[13px] text-[#706E67] leading-relaxed">
              A digital garment receipt has been sent to {state.user.email}. Expected arrival:{' '}
              <span className="font-medium text-[#18181A]">{activeOrder.eta}</span>.
            </p>

            <div className="rounded-[24px] dd-glass-magenta text-white p-4 text-left space-y-3 mt-4">
              <p className="text-[12.5px] font-medium text-white">Order Summary</p>
              <GlassDotTrackGauge
                leftValue={`${activeOrder.items.length}`}
                leftLabel="Pieces"
                centerLabel="Confirmed"
                rightValue={`$${activeOrder.total.toLocaleString()}`}
                rightLabel="Paid"
              />
            </div>
          </div>

          <div className="pb-6 space-y-2.5 animate-dd-stagger-1">
            <PixelArrowPillCTA
              label="Track Shipment Live"
              variant="burgundy"
              onClick={() => actions.navigate('track-order')}
            />
            <button
              type="button"
              onClick={() => actions.navigate('home-dashboard')}
              className="w-full h-[46px] rounded-full dd-glass-pill text-[13px] font-medium text-[#18181A]"
            >
              Return to Home
            </button>
          </div>
        </div>
      );

    // 58. Order History
    case 'order-history':
      return (
        <div className="min-h-full bg-pearl-atmosphere text-[#18181A] flex flex-col">
          <MobileHeader
            title="Order History"
            onBack={actions.goBack}
            actions={actions}
            state={state}
          />
          <div className="flex-1 px-[18px] py-3 pb-10 space-y-3">
            {state.orders.length === 0 ? (
              <EmptyStateCard
                title="No Orders Yet"
                description="Completed Daydream purchases and shipment tracking will appear here."
                actionLabel="Explore Atelier"
                onAction={() => actions.navigate('explore-fashion')}
              />
            ) : (
              state.orders.map((ord) => {
              const firstProd =
                PRODUCTS.find((p) => p.id === ord.items[0]?.productId) || PRODUCTS[0];
              return (
                <button
                  key={ord.id}
                  type="button"
                  onClick={() =>
                    actions.navigate('track-order', { selectedOrderId: ord.id })
                  }
                  className="w-full rounded-[24px] dd-glass-card p-3.5 flex items-center gap-3.5 text-left"
                >
                  <div className="w-16 h-20 rounded-[16px] overflow-hidden shrink-0 bg-[#ECE9E0]">
                    <DaydreamImage
                      src={firstProd.image}
                      alt={firstProd.name}
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="text-[11px] font-medium text-[#BA2D78] tabular-nums">
                      <span className="font-dot text-[12px]">#{ord.id}</span> · {ord.status}
                    </p>
                    <p className="text-[16px] font-light text-[#18181A] truncate">
                      {firstProd.name}
                    </p>
                    <p className="text-[12px] text-[#706E67] tabular-nums">
                      {ord.date} ·{' '}
                      <span className="font-dot text-[13.5px] text-[#18181A]">
                        ${ord.total.toLocaleString()}
                      </span>
                    </p>
                  </div>
                </button>
              );
            }))}
          </div>
        </div>
      );

    // 59. Track Order
    case 'track-order':
    default: {
      const stages = [
        { label: 'Order Confirmed', desc: 'Digital receipt issued by Daydream' },
        { label: 'Atelier Inspection', desc: 'Pressed, steamed & wrapped in linen dust bag' },
        { label: 'Courier In Transit', desc: 'White-glove courier en route to your address' },
        { label: 'Delivered', desc: 'Signed delivery complete' },
      ];
      return (
        <div className="min-h-full bg-pearl-atmosphere text-[#18181A] flex flex-col">
          <MobileHeader
            title={`Track #${activeOrder.id}`}
            serifTitle={false}
            onBack={actions.goBack}
            actions={actions}
            state={state}
          />
          <div className="flex-1 px-[18px] py-3 pb-10 space-y-4">
            <div className="rounded-[26px] dd-glass-earth text-white p-5 space-y-2">
              <div className="flex items-center gap-2 text-[11px] font-medium text-[#E2F17E]">
                <Truck className="w-4 h-4" />
                <span>{activeOrder.status}</span>
              </div>
              <h2 className="text-[24px] font-light leading-tight tracking-[-0.02em] text-white">
                {activeOrder.eta}
              </h2>
              <p className="text-[12px] text-white/80">{selectedAddress.street}</p>
            </div>

            <div className="rounded-[24px] dd-glass-card p-4 space-y-4">
              {stages.map((st, idx) => {
                const done = idx < activeOrder.trackingStep;
                return (
                  <div key={st.label} className="flex items-start gap-3">
                    <span
                      className={`w-8 h-8 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                        done
                          ? 'dd-icon-orb-obsidian text-white'
                          : 'dd-icon-orb text-[#706E67]'
                      }`}
                    >
                      {done ? <Check className="w-3.5 h-3.5" /> : <Package className="w-3.5 h-3.5" />}
                    </span>
                    <div>
                      <p
                        className={`text-[13.5px] font-medium ${
                          done ? 'text-[#18181A]' : 'text-[#706E67]'
                        }`}
                      >
                        {st.label}
                      </p>
                      <p className="text-[11.5px] text-[#706E67]">{st.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      );
    }
  }
};
