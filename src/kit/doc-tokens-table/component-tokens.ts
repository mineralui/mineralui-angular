// Component tokens added with react-pro 2.9.x (docs-react `docsTokens.js`). One source for the component pages and the
// Theming page. None of them is defined on :root: unset, every token falls back to the value in `default`, so the look
// stays the same. Defaults are the fallbacks in the angular-pro CSS — they differ from React only where noted.

/** One row of a CSS token table. */
export interface DocToken {
    readonly name: string
    /** Classes that read the token. */
    readonly component: string
    /** Fallback used while the token is unset. */
    readonly default: string
    readonly description: string
}

export const SURFACE_BRAND_TOKENS: readonly DocToken[] = [
    {
        name: '--mineral-surface-brand-bg',
        component: 'MSurface, MCard, MCardFinance',
        default:
            'color-mix(in srgb, rgba(var(--color-rgb, var(--mineral-primary-rgb)), 1) 55%, black) — the accent darkened for 4.5 : 1 (Angular first; React paints the plain accent)',
        description:
            'Fill of tone="brand". Accepts a gradient. With your own fill, the contrast of the on-colour is yours to check.',
    },
    {
        name: '--mineral-surface-brand-on-rgb',
        component: 'MSurface, MCard, MCardFinance',
        default: '255, 255, 255',
        description: 'On-colour of the brand scope as an RGB triplet: text, borders, icons and child controls.',
    },
    {
        name: '--mineral-surface-brand-action-bg',
        component: 'MSurface, MCard, MCardFinance',
        default: 'var(--mineral-gleam-gradient) rgba(var(--color-rgb), 1)',
        description: 'Fill of filled buttons in the brand scope. Accepts a gradient.',
    },
    {
        name: '--mineral-surface-brand-action-text',
        component: 'MSurface, MCard, MCardFinance',
        default: 'The default brand fill (darkened accent)',
        description: 'Text and icon colour of filled buttons in the brand scope.',
    },
]

export const CARD_TOKENS: readonly DocToken[] = [
    {
        name: '--mineral-card-bg',
        component: 'MCard',
        default: 'Tone colour + gleam (per tone and theme)',
        description:
            'Card background. Replaces both the tone colour and the gleam. Accepts a gradient. Ignored on tone="brand" — use --mineral-surface-brand-bg.',
    },
    {
        name: '--mineral-card-border',
        component: 'MCard',
        default: 'none; with outlined (the default, except on tone="brand") 1px solid var(--mineral-border)',
        description: 'Card border shorthand. The interactive hover still changes the border colour.',
    },
    {
        name: '--mineral-card-shadow',
        component: 'MCard',
        default: 'none; on tone="raised" (the default) var(--mineral-shadow-md)',
        description: 'Card box-shadow.',
    },
    {
        name: '--mineral-card-header-bg',
        component: 'MCard',
        default: 'transparent',
        description: 'm-card-header background. Accepts a gradient.',
    },
    {
        name: '--mineral-card-header-min-height',
        component: 'MCard',
        default: 'auto',
        description: 'm-card-header min-height. The value includes the header padding.',
    },
]

export const CARD_FINANCE_TOKENS: readonly DocToken[] = [
    {
        name: '--mineral-card-finance-bg',
        component: 'MCardFinance',
        default:
            'linear-gradient(140deg, rgba(var(--color-rgb), 0.12) 0%, rgba(var(--color-rgb), 0.03) 42%, transparent 72%), var(--mineral-surface)',
        description: 'Card background. Accepts a gradient.',
    },
]

export const CARD_WIDGET_TOKENS: readonly DocToken[] = [
    {
        name: '--mineral-card-widget-bg',
        component: 'MCardWidget',
        default:
            'linear-gradient(135deg, rgba(var(--color-rgb), 0.08) 0%, transparent 55%, rgba(var(--color-rgb), 0.03) 100%), var(--mineral-surface)',
        description: 'Card background. Accepts a gradient.',
    },
]

export const CARD_TILE_TOKENS: readonly DocToken[] = [
    {
        name: '--mineral-card-tile-bg',
        component: 'MCardTile',
        default: 'var(--mineral-surface)',
        description: 'Card background. Does not apply to variant="media".',
    },
]

export const STAT_TOKENS: readonly DocToken[] = [
    {
        name: '--mineral-stat-value-size',
        component: 'MCardStat',
        default: 'clamp(1.5rem, 1.6vw, 2rem)',
        description: 'Font size of the main value.',
    },
    {
        name: '--mineral-stat-value-color',
        component: 'MCardStat',
        default: 'var(--mineral-text-heading, var(--mineral-text))',
        description: 'Colour of the main value.',
    },
    {
        name: '--mineral-stat-icon-bg',
        component: 'MCardStat',
        default: 'rgba(var(--color-rgb), 0.14)',
        description: 'Background of the round icon. Accepts a gradient.',
    },
    {
        name: '--mineral-stat-icon-color',
        component: 'MCardStat',
        default: 'rgba(var(--color-rgb), 1)',
        description: 'Icon colour.',
    },
]

export const SIDEBAR_TOKENS: readonly DocToken[] = [
    {
        name: '--mineral-sidebar-bg',
        component: 'MSidebar',
        default: 'var(--mineral-gleam) + tone colour',
        description:
            'Sidebar background on every tone. Replaces both the tone colour and the gleam. Accepts a gradient.',
    },
    {
        name: '--mineral-sidebar-text',
        component: 'MSidebar',
        default: 'Per tone (var(--mineral-text) or var(--mineral-text-secondary))',
        description:
            'Rows, group headers, group icons and the toggle. Hover keeps the same colour unless --mineral-sidebar-item-hover-text is set.',
    },
    {
        name: '--mineral-sidebar-item-active-bg',
        component: 'MSidebar',
        default: 'rgba(primary, 0.15); on hover rgba(primary, 0.2)',
        description:
            'Active row background, hover included, plus the active group icon of the collapsed rail. Accepts a gradient.',
    },
    {
        name: '--mineral-sidebar-item-active-text',
        component: 'MSidebar',
        default: 'var(--mineral-primary)',
        description: 'Active row, group header and group icon colour.',
    },
    {
        name: '--mineral-sidebar-item-hover-bg',
        component: 'MSidebar',
        default: 'rgba(var(--mineral-primary-rgb), 0.1); group headers transparent',
        description:
            'Hover background of rows, group headers and collapsed group icons, which also keep it while their flyout is open. Accepts a gradient.',
    },
    {
        name: '--mineral-sidebar-item-hover-text',
        component: 'MSidebar',
        default: 'inherit on nested rows, else var(--mineral-sidebar-text, var(--mineral-text))',
        description: 'Hover colour of the same rows, headers and icons.',
    },
    {
        name: '--mineral-sidebar-item-size',
        component: 'MSidebar',
        default: 'auto (the row padding sets the height)',
        description: 'Minimum row height.',
    },
    {
        name: '--mineral-sidebar-icon-size',
        component: 'MSidebar',
        default: '1.25em',
        description: 'Size of the row and group icons.',
    },
    {
        name: '--mineral-sidebar-indicator-color',
        component: 'MSidebar',
        default: 'var(--mineral-primary)',
        description: 'Colour of the 4 px bar of indicator="bar" at the screen edge.',
    },
    {
        name: '--mineral-sidebar-hamburger-top',
        component: 'MSidebar',
        default: 'calc(var(--mineral-navbar-height) + var(--mineral-spacing-md))',
        description: 'Top of the floating mobile button (mobileTrigger).',
    },
    {
        name: '--mineral-sidebar-hamburger-offset',
        component: 'MSidebar (read by your layout)',
        default: 'calc(44px + var(--mineral-spacing-sm)) — defined on :root',
        description:
            'Room the floating mobile button takes at the screen edge, e.g. padding-inline-start of a mobile header. The library does not read it.',
    },
]

export const TABS_TOKENS: readonly DocToken[] = [
    {
        name: '--mineral-tabs-accent-rgb',
        component: 'MTabs',
        default: 'var(--mineral-primary-rgb)',
        description: 'Accent of the active tab as an RGB triplet such as 13, 148, 136. Also drives hover and focus.',
    },
]

export const NAVBAR_TOKENS: readonly DocToken[] = [
    {
        name: '--mineral-navbar-bg',
        component: 'MNavbar',
        default: 'Per tone (transparent on tone="default")',
        description: 'Bar background on every tone. Accepts a gradient.',
    },
    {
        name: '--mineral-navbar-text',
        component: 'MNavbar',
        default: 'Links var(--mineral-text), current and hover var(--mineral-primary)',
        description: 'Plain text on the bar, default-tone links and the mobile menu toggle.',
    },
    {
        name: '--mineral-navbar-shadow',
        component: 'MNavbar',
        default: 'var(--mineral-shell-shadow)',
        description: 'Bar box-shadow.',
    },
]

export const BOTTOM_NAV_TOKENS: readonly DocToken[] = [
    {
        name: '--mineral-bottom-nav-bg',
        component: 'MBottomNav',
        default: 'var(--mineral-surface)',
        description: 'Bar background. Accepts a gradient.',
    },
    {
        name: '--mineral-bottom-nav-text',
        component: 'MBottomNav',
        default: 'color-mix(in srgb, var(--mineral-text-secondary) 80%, var(--mineral-text))',
        description:
            'Colour of the inactive items. The default reaches 4.5 : 1 in both themes (Angular only, ADR 0057).',
    },
    {
        name: '--mineral-bottom-nav-item-active-bg',
        component: 'MBottomNav',
        default: 'rgba(var(--mineral-primary-rgb), 0.12)',
        description: 'Background of the current item.',
    },
    {
        name: '--mineral-bottom-nav-item-active-text',
        component: 'MBottomNav',
        default: 'color-mix(in srgb, var(--mineral-primary) 60%, var(--mineral-text))',
        description: 'Colour of the current item. The default reaches 4.5 : 1 in both themes (Angular only, ADR 0057).',
    },
    {
        name: '--mineral-bottom-nav-border',
        component: 'MBottomNav',
        default: '1px solid var(--mineral-border)',
        description: 'Top border shorthand of the bar.',
    },
    {
        name: '--mineral-bottom-nav-shadow',
        component: 'MBottomNav',
        default: 'var(--mineral-shell-shadow)',
        description: 'Bar box-shadow.',
    },
    {
        name: '--mineral-bottom-nav-z',
        component: 'MBottomNav',
        default: 'calc(var(--mineral-z-popover, 1000) - 1)',
        description: 'Bar z-index.',
    },
    {
        name: '--mineral-bottom-nav-item-min-width',
        component: 'MBottomNav',
        default: '4.5rem',
        description: 'Minimum item width. Items that no longer fit scroll sideways.',
    },
    {
        name: '--mineral-bottom-nav-height',
        component: 'MBottomNav, MAppShell',
        default: '0px',
        description:
            'Rendered bar height. Written by the bar on m-app-shell and read as padding-bottom of its main column — do not set it yourself.',
    },
]

export const TABLE_TOKENS: readonly DocToken[] = [
    {
        name: '--mineral-table-head-bg',
        component: 'MDataTable',
        default: 'Per theme',
        description: 'Header row background, also on sortable hover. Accepts a gradient.',
    },
    {
        name: '--mineral-table-head-text',
        component: 'MDataTable',
        default: 'var(--mineral-text-heading)',
        description: 'Header cell text and the sort icon, sorted state included.',
    },
    {
        name: '--mineral-table-body-bg',
        component: 'MDataTable',
        default:
            'Dark color-mix(in srgb, var(--mineral-surface) 88%, var(--mineral-dark-light) 12%); light rgba(255, 255, 255, 0.98)',
        description: 'Background of the table body. Accepts a gradient.',
    },
]

export const CONTAINER_TOKENS: readonly DocToken[] = [
    {
        name: '--mineral-container-wide',
        component: 'MContainer',
        default: '1360px',
        description:
            'max-width of size="wide". Also reaches MNavbar, MTopbar, MHeader and MFooter with container="wide".',
    },
]

export const BADGE_TOKENS: readonly DocToken[] = [
    {
        name: '--mineral-badge-bg-opacity',
        component: 'MBadge',
        default: '0.14',
        description: 'Opacity of the colour layer. The gleam on top of it stays.',
    },
    {
        name: '--mineral-badge-text-{primary, neutral, success, error, warning, info, light, dark, news}',
        component: 'MBadge',
        default:
            'color-mix(in srgb, var(--mineral-<color>) 50%, var(--mineral-text)); light: 45%; dark: var(--mineral-dark-color) 40% — at least 4.7 : 1 on the tint in both themes (Angular first; React falls back to var(--mineral-primary-dark) for every colour)',
        description: 'Text colour of the badges in that color, one token per MColor. Ignored in the brand scope.',
    },
]

export const FIELD_TOKENS: readonly DocToken[] = [
    {
        name: '--mineral-field-placeholder',
        component: 'MInput and the text fields, MSelect, MInputExpDate, MInputGroup, MChat, [mGhostText]',
        default:
            'color-mix(in srgb, var(--mineral-text-secondary) 65%, var(--mineral-text)); MInputGroup: the field colour 40% with the text; MChat: the muted text 65% with the text',
        description:
            'Placeholder colour of the fields, also the empty select and expiry-date trigger and the ghost text hint. Angular only; with your own colour, checking 4.5 : 1 against the field fill is up to you.',
    },
]

export const BUTTON_TOKENS: readonly DocToken[] = [
    {
        name: '--mineral-filled-text',
        component: 'MButton, MCardTile',
        default: 'MButton: the colour’s --mineral-*-contrast (dark: --mineral-text); MCardTile: rgba(255, 255, 255, 1)',
        description:
            'Text and icon colour of variant="filled" (also the MCardTile ribbon text). Overrides the readable default for every colour — the contrast with the fill is then yours.',
    },
    {
        name: '--mineral-button-gradient',
        component: 'MButton',
        default: 'linear-gradient(135deg, rgba(var(--color-rgb), 1) 0%, rgba(var(--mineral-news-rgb), 1) 100%)',
        description: 'Fill of variant="gradient".',
    },
    {
        name: '--mineral-button-glow',
        component: 'MButton',
        default: 'none; on hover var(--mineral-control-shadow)',
        description: 'Halo (box-shadow) of variant="gradient", also on hover.',
    },
]

export const HERO_TOKENS: readonly DocToken[] = [
    {
        name: '--mineral-hero-gradient',
        component: 'MHero',
        default: 'Two radial gradients in the hero colour over var(--mineral-surface)',
        description: 'Background image of the gradient hero (no image, or tilt).',
    },
]

export const MODAL_TOKENS: readonly DocToken[] = [
    {
        name: '--mineral-modal-width-{sm, md, lg, xl}',
        component: 'MModal',
        default: '420px, 560px, 760px, 960px',
        description: 'Maximum width of the panel for each size preset. Angular only (React has fixed widths).',
    },
    {
        name: '--mineral-modal-shell-max',
        component: 'MModal',
        default: '960px',
        description:
            'Maximum width of the frame around the panel — raise it together with a wider preset. With fluid the frame takes at least the fluid xl cap. Angular only.',
    },
    {
        name: '--mineral-modal-fluid-max-{md, lg, xl}',
        component: 'MModal',
        default: '720px, 1200px, 1440px',
        description:
            'With fluid: the width each preset grows to above 1280 px (lg: its preset width + 70 % of the viewport past 1280 px, md 25 %, xl 75 %). Angular only.',
    },
]

export const FLOATING_PANEL_TOKENS: readonly DocToken[] = [
    {
        name: '--mineral-floating-panel-z',
        component: 'MFloatingPanel',
        default: '20',
        description: 'Panel z-index over its scene.',
    },
]

/** Every component token, in the order of the docs-react Theming table (plus the effect tokens of 2.8). */
export const COMPONENT_TOKENS: readonly DocToken[] = [
    ...SURFACE_BRAND_TOKENS,
    ...CARD_TOKENS,
    ...CARD_FINANCE_TOKENS,
    ...CARD_WIDGET_TOKENS,
    ...CARD_TILE_TOKENS,
    ...STAT_TOKENS,
    ...SIDEBAR_TOKENS,
    ...TABS_TOKENS,
    ...NAVBAR_TOKENS,
    ...BOTTOM_NAV_TOKENS,
    ...TABLE_TOKENS,
    ...CONTAINER_TOKENS,
    ...BADGE_TOKENS,
    ...FIELD_TOKENS,
    ...BUTTON_TOKENS,
    ...HERO_TOKENS,
    ...MODAL_TOKENS,
    ...FLOATING_PANEL_TOKENS,
]
