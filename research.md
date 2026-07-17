# Online Pharmacy Design Patterns Research

## Overview
This document compiles UI/UX design patterns, layouts, color schemes, and templates observed in leading online pharmacies such as **Clicks**, **Dis-Chem**, **Capsule**, and premium pharmacy templates. The goal is to guide the mockup UI toward a professional, trust-driven, and premium appearance.

---

## 1. Layout Patterns

### 1.1 Hub-and-Spoke Navigation
Premium pharmacies use a **sticky header with anchor navigation** that remains visible as users scroll. This creates a clear information hierarchy and reduces friction.

- **Reference**: Clicks, Dis-Chem
- **Implementation**: Fixed/descriptive top bar with logo, search, cart, and primary nav links

### 1.2 Hero Section with Trust-First Messaging
Leading pharmacies lead with credentials, promos, or value propositions above the fold rather than burying them.

- **Reference**: Clicks "Low medicine prices, professional advice", Dis-Chem "Better Health Starts Here"
- **Implementation**: Bold headline, subheadline, and a high-contrast primary CTA

### 1.3 Product Grid & Cards
Products are presented in **responsive card grids** with:
- Product image (or placeholder icon)
- Category tag
- Product name
- Price (prominent)
- Stock / availability indicator
- Quick action buttons (Add to Cart, View Details)

- **Reference**: Capsule, Clicks, Medz templates, Ampul templates
- **Implementation**: CSS Grid with auto-fill and minmax for responsiveness

### 1.4 Side-by-Side Form + Data Layout
Orders and prescription forms are commonly placed **adjacent to tables or status panels** so users can act and track simultaneously.

- **Reference**: MSH ePharma, Capsule dashboard
- **Implementation**: Two-column grid (1fr 2fr) on desktop, stacking on mobile

### 1.5 Trust & Credibility Blocks
Premium pharmacies surface:
- Accreditation badges (PCAB, GPhC, etc.)
- "Licensed pharmacists" badges
- Secure checkout icons
- Delivery promise stats

- **Reference**: Dis-Chem Health Hub, Clicks annual trust messaging
- **Implementation**: Dedicated sections with icon grids

---

## 2. Color Schemes

### 2.1 Clicks-Inspired Palette
- **Primary**: Deep Blue `#2563EB` — trust, authority
- **Secondary**: Light Blue `#DBEAFE` — section backgrounds
- **Accent**: White `#FFFFFF` — cards and clean space
- **Text**: Dark Slate `#1E293B`
- **Success**: Green `#16A34A`
- **Warning**: Amber `#D97706`
- **Error**: Red `#DC2626`

### 2.2 Dis-Chem-Inspired Palette
- **Primary**: Clinical Blue `#1E40AF`
- **Secondary**: Vitality Green `#059669`
- **Accent**: Soft Mint `#ECFDF5`
- **Text**: Near-Black `#0F172A`

### 2.3 Capsule-Inspired Palette
- **Primary**: Bold Blue `#0066FF`
- **Secondary**: Playful Pink/Red accents for urgency
- **Background**: Very light gray `#F8FAFC`

### 2.4 Recommended Unified Palette for Mockup
Adopt a **Medical Clarity** theme (clean, sterile, trustworthy):

| Role | Color | Hex |
|------|-------|-----|
| Primary | Trust Blue | `#0F4C81` |
| Primary Hover | Deep Navy | `#0A3D6B` |
| Secondary | Clinical Green | `#059669` |
| Accent | Soft Cyan | `#E0F2FE` |
| Background | Arctic White | `#F8FAFC` |
| Surface | White | `#FFFFFF` |
| Text Primary | Slate 900 | `#0F172A` |
| Text Secondary | Slate 600 | `#475569` |
| Border | Slate 200 | `#E2E8F0` |
| Success | Emerald 600 | `#059669` |
| Warning | Amber 500 | `#D97706` |
| Error | Red 600 | `#DC2626` |
| Badge Pending | Amber 100 text | `#92400E` |
| Badge Approved | Emerald 100 text | `#065F46` |
| Badge Rejected | Red 100 text | `#991B1B` |

---

## 3. Typography & Accessibility

- **Font Family**: System sans-serif stack (-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Oxygen, Ubuntu)
- **Base Size**: 16px for readability
- **Line Height**: 1.5 for body, 1.25 for headings
- **Font Weights**: 400 (body), 500 (labels), 600 (headings), 700 (prices/CTAs)
- **Minimum Tap Target**: 44x44px (mobile)
- **Contrast**: WCAG 2.1 AA compliant (4.5:1 minimum)

---

## 4. Component Patterns

### 4.1 Header
- Sticky or prominent top bar
- Logo/brand name left-aligned
- Navigation centered or right-aligned
- Active tab styling with solid background + inverted text

### 4.2 Cards
- White background
- Subtle shadow (`0 1px 3px rgba(0,0,0,0.1)`)
- Rounded corners (8px)
- Hover state: lift effect (`translateY(-2px)`) + stronger shadow
- Clear typographic hierarchy (name > category > price > stock)

### 4.3 Buttons
- Full-width on mobile, auto on desktop
- Primary: solid brand color, white text, rounded (6px)
- Hover: darker shade
- Disabled/loading states with opacity

### 4.4 Badges / Status Pills
- Rounded-full (capsule shape)
- Small font (0.75rem)
- Uppercase, semi-bold
- Semantic colors (green = approved, amber = pending, red = rejected)

### 4.5 Tables
- Clean borders, light header background
- Alternating row colors optional
- Horizontal scroll on mobile

### 4.6 Forms
- Block-level labels above inputs
- Full-width inputs with clear borders
- Focus states with brand color ring
- Validation messaging inline or as toast

### 4.7 Toast Notifications
- Fixed bottom-right
- Semi-transparent backdrop optional
- Auto-dismiss after 3-4 seconds
- Success (green), Error (red), Info (blue) variants

---

## 5. Responsive Behavior

- **Desktop (1024px+)**: Full multi-column layouts
- **Tablet (768px - 1023px)**: 2-column grids, adjusted spacing
- **Mobile (<768px)**:
  - Single column stacking
  - Header stacks vertically
  - Side-by-side forms become stacked
  - Touch targets >= 44px

---

## 6. Trust & Conversion Elements

1. **Search + Filter Bar**: Prominent product search with category dropdown
2. **Price Clarity**: Clear pricing with currency, no hidden fees implied
3. **Stock Indicators**: Visual cues for availability (green = in stock, red = low)
4. **Prescription Flow**: Clear multi-step validation with pharmacist trust signals
5. **Order Tracking**: Visible status badges with timestamps
6. **Empty States**: Friendly messaging when no products/orders match

---

## 7. Template Recommendations

| Template | Best For | Key Features |
|----------|----------|--------------|
| Medz (Bootstrap) | Medical eCommerce | WCAG 2.2 AA, 3 home layouts, Slick carousel |
| Ampul (Webflow) | Minimal pharmacy | Clean, CMS integration, 20+ pages |
| HealUp (Webflow) | Health & wellness | Color variables, responsive grid |
| Pharmaxis (Shopify) | Shopify stores | 4 homepages, drag-and-drop, RTL ready |
| Pharmo (WooCommerce) | WordPress/WooCommerce | Elementor, Ajax search, wishlist |

---

## 8. Action Plan for Mockup UI

Based on this research, the following changes will elevate the current Pharmacy Management System mockup:

1. **Update Color Palette**: Replace generic blues with the Medical Clarity palette above
2. **Enhance Header**: Add a trust bar / sub-navigation below the main header
3. **Improve Cards**: Add subtle icons, better spacing, and clearer stock indicators
4. **Refine Typography**: Tighter line heights, clearer hierarchy
5. **Add Trust Sections**: Brief accreditation / value proposition blocks
6. **Polish Forms**: Better label spacing, focus rings, validation states
7. **Mobile Optimization**: Ensure all touch targets meet 44px minimum
8. **Accessibility**: Verify contrast ratios and ARIA labels

---

## Sources

- Clicks Group: https://clicksgroup.co.za/
- Dis-Chem: https://dischem.co.za/
- Capsule (US): https://capsule.com/
- Capsule (UK): https://capsule.co.uk/
- Stay Plain Studio - Pharmacy Website Design Guide (2026)
- Medz Bootstrap Template (2026)
- Ampul Webflow Template (2025)
- Rocket New - Dispense Pharmacy Template (2026)
- MSH ePharma Case Study (Jumix)
- Oscar Pharmacy Case Study (Techies Infotech)
