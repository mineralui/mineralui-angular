import {ChangeDetectionStrategy, Component, computed, signal} from '@angular/core'
import {MCard, MCardBody, MCardFooter, MCardHeader} from '@banzamel/mineralui-angular/cards/card'
import {MButton} from '@banzamel/mineralui-angular/controls/button'
import type {MSurfaceTone} from '@banzamel/mineralui-angular/layout/surface'
import type {MColor} from '@banzamel/mineralui-angular/theme'
import {MCode} from '@banzamel/mineralui-angular/typography/code'
import {MHeading} from '@banzamel/mineralui-angular/typography/heading'
import {MText} from '@banzamel/mineralui-angular/typography/text'
import cardBrand from '@generated/examples/cards/card/card-brand'
import cardHeaderAction from '@generated/examples/cards/card/card-header-action'
import cardGrid from '@generated/examples/cards/card/card-grid'
import cardLinks from '@generated/examples/cards/card/card-links'
import cardTokens from '@generated/examples/cards/card/card-tokens'
import {DocArticle, DocSection} from '@kit/doc-article/doc-article'
import {DocPlayground} from '@kit/doc-playground/doc-playground'
import {booleanControl, selectControl} from '@kit/doc-playground/playground-controls'
import {DocPreview} from '@kit/doc-preview/doc-preview'
import {CARD_TOKENS} from '@kit/doc-tokens-table/component-tokens'
import {DocTokensTable} from '@kit/doc-tokens-table/doc-tokens-table'
import {DocPropsTable} from '@kit/doc-props-table/doc-props-table'

const COLORS: readonly MColor[] = ['primary', 'neutral', 'success', 'error', 'warning', 'info', 'light', 'dark', 'news']
const TONES: readonly MSurfaceTone[] = ['raised', 'default', 'subtle', 'inverse']

@Component({
    selector: 'doc-card-page',
    imports: [
        DocArticle,
        DocSection,
        DocPlayground,
        DocPreview,
        DocTokensTable,
        DocPropsTable,
        MCard,
        MCardHeader,
        MCardBody,
        MCardFooter,
        MButton,
        MCode,
        MHeading,
        MText,
    ],
    template: `
        <doc-article
            title="MCard"
            description="Surface container with optional header, body and footer sections. Use it for dense app panels, summary blocks and modular content sections."
        >
            <doc-section title="Playground">
                <doc-playground [controls]="controls" [code]="code()">
                    <m-card
                        class="doc-card-demo"
                        [tone]="tone()"
                        [color]="color()"
                        [outlined]="outlined()"
                        [padded]="padded()"
                        [stretch]="stretch()"
                        [skeleton]="skeleton()"
                        [interactive]="interactive()"
                    >
                        <m-card-header><h3 mHeading>Deployment status</h3></m-card-header>
                        <m-card-body>
                            <p mText tone="muted">
                                Your production build is ready to be published and the release checklist is complete.
                            </p>
                        </m-card-body>
                        <m-card-footer><button mButton size="sm">Review changes</button></m-card-footer>
                    </m-card>
                </doc-playground>
            </doc-section>

            <doc-section
                title="Cards in a grid"
                description="Cards in a row share its height and the body grows, so the footers line up."
            >
                <doc-preview [example]="examples.cardGrid" />
            </doc-section>

            <doc-section
                title="Link cards"
                description="Put mCard on an anchor to make the whole card one link. It lifts on hover and ripples on click; navigation comes from your routerLink or href."
            >
                <doc-preview [example]="examples.cardLinks" />
            </doc-section>

            <doc-section
                title="Header with an action"
                description="Mark trailing content of m-card-header with mCardHeaderAction (import MCardHeaderAction): the header becomes a row — the rest on the left in .m-card-header-content, the action on the right in .m-card-header-action. Without it the header stays a plain block with no wrappers. React: the action prop of MCardHeader."
            >
                <doc-preview [example]="examples.cardHeaderAction" />
            </doc-section>

            <doc-section
                title="Brand tone"
                description='tone="brand" fills the card with its color and switches the content to the on-colour, as on MSurface: buttons, badges, fields and data tables follow; the footer gets a shade over the fill and the frame is off unless [outlined]="true". The default fill is the color darkened for 4.5 : 1 text contrast in both themes; --mineral-card-bg does not cover it — use --mineral-surface-brand-bg, and check the contrast of your own fill. A brand link card keeps the page focus ring. Menus and dialogs opened from the card keep the theme.'
            >
                <doc-preview [example]="examples.cardBrand" />
            </doc-section>

            <doc-section
                title="Printing"
                description="In print every card — MCard and the components built on it (MCardStat, MCardDaySchedule, MCardDocumentTree, MCodeBlock, MMasonryItem) — becomes a thin dark frame on white: no shadow, gleam or tinted background, in either theme. A card that fits on a page is not split between pages. Your own unlayered CSS in @media print overrides it, e.g. m-card { break-inside: auto } for cards taller than most pages. Angular-only."
            />

            <doc-section
                title="Differences from MineralUI for React"
                description="href, to and component are replaced by a[mCard] with your own href or routerLink. A card cannot be a button and has no onClick: for a clickable region that does not navigate, place a button[mCardActionArea] inside the card. interactive only adds the hover lift and the ripple — the card gets no role, focus or click handling. The skeleton state also sets aria-busy on the card, and a link card shows a focus ring."
            />

            <doc-section
                title="CSS tokens"
                description="Opt-in since react-pro 2.9 — unset, the component looks as before. Set the tokens on :root, a page section or any wrapper (they inherit). --mineral-card-bg replaces the tone colour and the gleam (a gradient works); --mineral-card-border and --mineral-card-shadow set the frame (the interactive hover still tints the border); --mineral-card-header-bg and --mineral-card-header-min-height style m-card-header (the height includes its padding)."
            >
                <doc-preview [example]="examples.cardTokens" />
                <doc-tokens-table [tokens]="tokens" />
            </doc-section>

            <doc-section title="MCard API">
                <doc-props-table api="MCard" />
            </doc-section>

            <doc-section title="Sections">
                <p mText tone="muted" size="sm">
                    <code mCode>&lt;m-card-header&gt;</code>, <code mCode>&lt;m-card-body&gt;</code> and
                    <code mCode>&lt;m-card-footer&gt;</code> have no inputs — they only lay out and pad their content;
                    <code mCode>[mCardHeaderAction]</code> marks the trailing content of the header.
                </p>
                <doc-props-table api="MCardHeader" />
                <doc-props-table api="MCardBody" />
                <doc-props-table api="MCardFooter" />
            </doc-section>
        </doc-article>
    `,
    styles: `
        .doc-card-demo {
            max-width: 420px;
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CardPage {
    protected readonly tokens = CARD_TOKENS
    protected readonly examples = {cardBrand, cardGrid, cardHeaderAction, cardLinks, cardTokens}

    protected readonly tone = signal<MSurfaceTone>('raised')
    protected readonly color = signal<MColor>('primary')
    protected readonly outlined = signal(true)
    protected readonly padded = signal(false)
    protected readonly stretch = signal(true)
    protected readonly skeleton = signal(false)
    protected readonly interactive = signal(false)
    protected readonly controls = [
        selectControl('tone', this.tone, TONES),
        selectControl('color', this.color, COLORS),
        booleanControl('outlined', this.outlined),
        booleanControl('padded', this.padded),
        booleanControl('stretch', this.stretch),
        booleanControl('skeleton', this.skeleton),
        booleanControl('interactive', this.interactive),
    ]

    protected readonly code = computed(() => {
        const attrs = [
            this.tone() !== 'raised' && `tone="${this.tone()}"`,
            this.color() !== 'primary' && `color="${this.color()}"`,
            !this.outlined() && '[outlined]="false"',
            this.padded() && 'padded',
            !this.stretch() && '[stretch]="false"',
            this.skeleton() && 'skeleton',
            this.interactive() && 'interactive',
        ].filter((attr) => attr !== false)
        const open = attrs.length > 0 ? `<m-card ${attrs.join(' ')}>` : '<m-card>'
        return `${open}
    <m-card-header><h3 mHeading>Deployment status</h3></m-card-header>
    <m-card-body>
        <p mText tone="muted">Your production build is ready to be published.</p>
    </m-card-body>
    <m-card-footer><button mButton size="sm">Review changes</button></m-card-footer>
</m-card>`
    })
}
