import {ChangeDetectionStrategy, Component, computed, signal} from '@angular/core'
import {MButton} from '@banzamel/mineralui-angular/controls/button'
import type {
    MButtonIconPosition,
    MButtonShape,
    MButtonSize,
    MButtonVariant,
} from '@banzamel/mineralui-angular/controls/button'
import {MIcon, mSearchIcon} from '@banzamel/mineralui-angular/icons'
import type {MBreakpoint, MColor} from '@banzamel/mineralui-angular/theme'
import buttonFocusableDisabled from '@generated/examples/controls/button/button-focusable-disabled'
import buttonGradient from '@generated/examples/controls/button/button-gradient'
import buttonIconTop from '@generated/examples/controls/button/button-icon-top'
import buttonIcons from '@generated/examples/controls/button/button-icons'
import buttonLinks from '@generated/examples/controls/button/button-links'
import buttonStates from '@generated/examples/controls/button/button-states'
import buttonVariants from '@generated/examples/controls/button/button-variants'
import buttonTokens from '@generated/examples/controls/button/button-tokens'
import {DocArticle, DocSection} from '@kit/doc-article/doc-article'
import {DocPlayground} from '@kit/doc-playground/doc-playground'
import {booleanControl, selectControl} from '@kit/doc-playground/playground-controls'
import {DocPreview} from '@kit/doc-preview/doc-preview'
import {BUTTON_TOKENS} from '@kit/doc-tokens-table/component-tokens'
import {DocTokensTable} from '@kit/doc-tokens-table/doc-tokens-table'
import {DocPropsTable} from '@kit/doc-props-table/doc-props-table'

const VARIANTS: readonly MButtonVariant[] = ['filled', 'secondary', 'outlined', 'ghost', 'link', 'icon', 'gradient']
const SIZES: readonly MButtonSize[] = ['xs', 'sm', 'md', 'lg', 'xl', '2xl']
const ICON_POSITIONS: readonly MButtonIconPosition[] = ['start', 'top']
const COLORS: readonly MColor[] = ['primary', 'neutral', 'success', 'error', 'warning', 'info', 'light', 'dark', 'news']
const SHAPES: readonly MButtonShape[] = ['default', 'circle']
const EFFECTS = ['ripple', 'none'] as const
const BADGES = ['none', 'dot', '3'] as const
const HIDDEN = ['none', 'sm', 'md', 'lg', 'xl', '2xl'] as const

type Hidden = (typeof HIDDEN)[number]

@Component({
    selector: 'doc-button-page',
    imports: [DocArticle, DocSection, DocPlayground, DocPreview, DocTokensTable, DocPropsTable, MButton, MIcon],
    template: `
        <doc-article
            title="MButton"
            description="Action button for primary actions, subtle actions, inline links, icon-only triggers, router links and built-in ripple feedback."
        >
            <doc-section title="Playground" description="Toggle inputs to preview every button combination.">
                <doc-playground [controls]="controls" [code]="code()">
                    <button
                        mButton
                        [variant]="variant()"
                        [size]="size()"
                        [color]="color()"
                        [shape]="shape()"
                        [iconPosition]="iconPosition()"
                        [clickEffect]="clickEffect()"
                        [loading]="loading()"
                        [active]="active()"
                        [pulsing]="pulsing()"
                        [badge]="badgeValue()"
                        [badgeColor]="badgeColor()"
                        [badgePulsing]="badgePulsing()"
                        [rounded]="rounded()"
                        [fullWidth]="fullWidth()"
                        [disabled]="disabled()"
                        [iconOnly]="iconOnly()"
                        [hiddenUpTo]="hiddenUpTo()"
                        [attr.aria-label]="showsIconOnly() ? 'Search' : null"
                    >
                        <!-- Slots match only top-level content (or the single root of a top-level block). -->
                        @if (showsIconOnly()) {
                            <m-icon [icon]="searchIcon" />
                        }
                        @if (!showsIconOnly() && startIcon()) {
                            <m-icon mStart [icon]="searchIcon" />
                        }
                        @if (!showsIconOnly()) {
                            Button
                        }
                        @if (!showsIconOnly() && endIcon()) {
                            <m-icon mEnd [icon]="searchIcon" />
                        }
                    </button>
                </doc-playground>
            </doc-section>

            <doc-section
                title="Variants"
                description="Six visual styles, plus gradient for a hero CTA (below). filled is the default; the link and icon variants drop the border and background."
            >
                <doc-preview [example]="examples.buttonVariants" />
            </doc-section>

            <doc-section
                title="Icons and shapes"
                description="Project icons into the mStart / mEnd slots. iconOnly squares the button — give it an aria-label, since there is no visible text."
            >
                <doc-preview [example]="examples.buttonIcons" />
            </doc-section>

            <doc-section
                title="Icon above the label"
                description='iconPosition="top" stacks the [mStart] content above the label in a centred column; the button grows with its content. Useful for tool palettes and quick-action grids.'
            >
                <doc-preview [example]="examples.buttonIconTop" />
            </doc-section>

            <doc-section
                title="Hero CTA — gradient and 2xl"
                description='variant="gradient" and size="2xl" (64 px) cover the big call to action of a landing page. --mineral-button-gradient replaces the fill (default: color towards the news accent) and --mineral-button-glow adds a halo; neither is set on :root. The size type is the button-only MButtonSize (MSize | "2xl") — the shared MSize is not widened.'
            >
                <doc-preview [example]="examples.buttonGradient" />
            </doc-section>

            <doc-section
                title="States"
                description="loading shows a spinner, sets aria-busy and blocks activation; active marks the selected option of a toggle row; the badge is decorative, so repeat its meaning in the accessible name."
            >
                <doc-preview [example]="examples.buttonStates" />
            </doc-section>

            <doc-section
                title="Disabled, but focusable"
                description='A natively disabled button drops out of the Tab order, so a tooltip or aria-describedby explaining why is out of reach for keyboard and screen reader users. focusableWhenDisabled (with disabled or loading) keeps the button focusable with aria-disabled="true" instead: clicks, Enter / Space and form submission are cancelled before your (click) or routerLink, the ripple stays off and the look is that of disabled. Angular-only.'
            >
                <doc-preview [example]="examples.buttonFocusableDisabled" />
            </doc-section>

            <doc-section
                title="Links"
                description="The selector works on button and a elements, so navigation stays a real link — routerLink, href, target and rel go straight on the anchor."
            >
                <doc-preview [example]="examples.buttonLinks" />
            </doc-section>

            <doc-section
                title="CSS tokens"
                description='Opt-in since react-pro 2.9 — unset, the component keeps its defaults. Set the tokens on :root, a page section or any wrapper (they inherit). --mineral-filled-text is the text and icon colour of variant="filled" for every colour; unset, each colour writes in its readable default (see Accessibility). With the token set, the contrast with the fill is yours.'
            >
                <doc-preview [example]="examples.buttonTokens" />
                <doc-tokens-table [tokens]="tokens" />
            </doc-section>

            <doc-section
                title="Accessibility"
                description="Filled text reads at least 4.5 : 1 for every color in both themes, at rest, on the gleam and on hover: each color writes in its --mineral-*-contrast color (dark text on warning and light, the text color on dark) and the fill is that color darkened just enough for it — primary, for example, fills with rgb(0, 107, 144) instead of rgb(0, 165, 222). Outlined, ghost, link and active buttons of every color write in that color mixed with the text color (40–60 % of the color; dark mixes the slate dark color, not the page color) and read at least 4.5 : 1 on the page, the surface, a raised card and their tint in both themes; the outlined border reads at least 3 : 1. The badge count writes in the color’s contrast color on the color darkened just enough for 4.5 : 1. A focused disabled button (focusableWhenDisabled, a disabled anchor) keeps the focus ring at full contrast: only the button itself fades. The focus ring also shows on an active button."
            />

            <doc-section
                title="Differences from MineralUI for React"
                description="React paints white text on the plain palette color (primary 2.82 : 1, white on white for dark in the light theme), writes outlined, ghost and link text in the plain palette color (2.0–4.7 : 1; dark in the light theme white on white), writes the badge count in white on the plain color (primary 2.82 : 1; light in the light theme white on light gray), fades the focus ring of a disabled button together with it and lets the active ring hide the focus ring. Angular-only: focusableWhenDisabled."
            />

            <doc-section title="API">
                <doc-props-table api="MButton" />
            </doc-section>
        </doc-article>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ButtonPage {
    protected readonly tokens = BUTTON_TOKENS
    protected readonly examples = {
        buttonFocusableDisabled,
        buttonGradient,
        buttonIconTop,
        buttonIcons,
        buttonLinks,
        buttonStates,
        buttonVariants,
        buttonTokens,
    }
    protected readonly searchIcon = mSearchIcon

    protected readonly variant = signal<MButtonVariant>('filled')
    protected readonly size = signal<MButtonSize>('md')
    protected readonly color = signal<MColor>('primary')
    protected readonly shape = signal<MButtonShape>('default')
    protected readonly iconPosition = signal<MButtonIconPosition>('start')
    protected readonly clickEffect = signal<(typeof EFFECTS)[number]>('ripple')
    protected readonly loading = signal(false)
    protected readonly active = signal(false)
    protected readonly pulsing = signal(false)
    protected readonly badge = signal<(typeof BADGES)[number]>('none')
    protected readonly badgeColor = signal<MColor>('primary')
    protected readonly badgePulsing = signal(false)
    protected readonly rounded = signal(false)
    protected readonly fullWidth = signal(false)
    protected readonly disabled = signal(false)
    protected readonly iconOnly = signal(false)
    protected readonly startIcon = signal(false)
    protected readonly endIcon = signal(false)
    protected readonly hidden = signal<Hidden>('none')

    protected readonly controls = [
        selectControl('variant', this.variant, VARIANTS),
        selectControl('size', this.size, SIZES),
        selectControl('color', this.color, COLORS),
        selectControl('shape', this.shape, SHAPES),
        selectControl('iconPosition', this.iconPosition, ICON_POSITIONS),
        selectControl('clickEffect', this.clickEffect, EFFECTS),
        selectControl('badge', this.badge, BADGES),
        selectControl('badgeColor', this.badgeColor, COLORS),
        selectControl('hiddenUpTo', this.hidden, HIDDEN),
        booleanControl('loading', this.loading),
        booleanControl('active', this.active),
        booleanControl('pulsing', this.pulsing),
        booleanControl('badgePulsing', this.badgePulsing),
        booleanControl('rounded', this.rounded),
        booleanControl('fullWidth', this.fullWidth),
        booleanControl('disabled', this.disabled),
        booleanControl('iconOnly', this.iconOnly),
        booleanControl('startIcon', this.startIcon),
        booleanControl('endIcon', this.endIcon),
    ]

    protected readonly showsIconOnly = computed(() => this.iconOnly() || this.variant() === 'icon')
    protected readonly badgeValue = computed(() => {
        const badge = this.badge()
        return badge === 'none' ? undefined : badge === 'dot' ? true : 3
    })
    protected readonly hiddenUpTo = computed<MBreakpoint | undefined>(() => {
        const hidden = this.hidden()
        return hidden === 'none' ? undefined : hidden
    })

    protected readonly code = computed(() => {
        const hasBadge = this.badge() !== 'none'
        const attrs = [
            this.variant() !== 'filled' && `variant="${this.variant()}"`,
            this.size() !== 'md' && `size="${this.size()}"`,
            this.color() !== 'primary' && `color="${this.color()}"`,
            this.shape() !== 'default' && `shape="${this.shape()}"`,
            this.iconPosition() !== 'start' && `iconPosition="${this.iconPosition()}"`,
            this.clickEffect() !== 'ripple' && `clickEffect="${this.clickEffect()}"`,
            this.loading() && 'loading',
            this.active() && 'active',
            this.pulsing() && 'pulsing',
            this.badge() === 'dot' && 'badge',
            this.badge() === '3' && '[badge]="3"',
            hasBadge && this.badgeColor() !== 'primary' && `badgeColor="${this.badgeColor()}"`,
            hasBadge && this.badgePulsing() && 'badgePulsing',
            this.rounded() && 'rounded',
            this.fullWidth() && 'fullWidth',
            this.disabled() && 'disabled',
            this.hidden() !== 'none' && `hiddenUpTo="${this.hidden()}"`,
            this.iconOnly() && this.variant() !== 'icon' && 'iconOnly',
            this.showsIconOnly() && 'aria-label="Search"',
        ].filter((attr) => typeof attr === 'string')

        const content = this.showsIconOnly()
            ? '<m-icon [icon]="mSearchIcon" />'
            : [
                  this.startIcon() ? '<m-icon mStart [icon]="mSearchIcon" />' : '',
                  'Button',
                  this.endIcon() ? '<m-icon mEnd [icon]="mSearchIcon" />' : '',
              ].join('')
        return `<button mButton${attrs.map((attr) => ` ${attr}`).join('')}>${content}</button>`
    })
}
