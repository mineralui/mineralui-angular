import {ChangeDetectionStrategy, Component, computed, signal} from '@angular/core'
import {MButton} from '@banzamel/mineralui-angular/controls/button'
import {MHero} from '@banzamel/mineralui-angular/layout/hero'
import type {MHeroAlign, MHeroImageFit, MHeroScrim} from '@banzamel/mineralui-angular/layout/hero'
import {MInline} from '@banzamel/mineralui-angular/layout/inline'
import {MStack} from '@banzamel/mineralui-angular/layout/stack'
import type {MColor} from '@banzamel/mineralui-angular/theme'
import {MCode} from '@banzamel/mineralui-angular/typography/code'
import {MHeading} from '@banzamel/mineralui-angular/typography/heading'
import {MText} from '@banzamel/mineralui-angular/typography/text'
import heroBackground from '@generated/examples/layout/hero/hero-background'
import heroGradient from '@generated/examples/layout/hero/hero-gradient'
import heroOwnImage from '@generated/examples/layout/hero/hero-own-image'
import heroTilt from '@generated/examples/layout/hero/hero-tilt'
import {CodeBlock} from '@kit/code-block/code-block'
import {DocArticle, DocSection} from '@kit/doc-article/doc-article'
import {DocPlayground} from '@kit/doc-playground/doc-playground'
import {selectControl, sliderControl} from '@kit/doc-playground/playground-controls'
import {DocPreview} from '@kit/doc-preview/doc-preview'
import {HERO_TOKENS} from '@kit/doc-tokens-table/component-tokens'
import {DocTokensTable} from '@kit/doc-tokens-table/doc-tokens-table'
import {DocPropsTable} from '@kit/doc-props-table/doc-props-table'

const MODES = ['gradient', 'background', 'tilt'] as const
const COLORS = [
    'primary',
    'neutral',
    'success',
    'error',
    'warning',
    'info',
    'light',
    'dark',
    'news',
] as const satisfies readonly MColor[]
const SCRIMS = ['none', 'left', 'bottom', 'both'] as const satisfies readonly MHeroScrim[]
const FITS = ['cover', 'contain'] as const satisfies readonly MHeroImageFit[]
const ALIGNS = ['start', 'center', 'end'] as const satisfies readonly MHeroAlign[]
const BACKGROUND_IMAGE = 'img/hero/banner-dark-1200.jpg'
const SCREENSHOT = 'img/hero/zenith-dashboard.jpg'

@Component({
    selector: 'doc-hero-page',
    imports: [
        CodeBlock,
        DocArticle,
        DocPlayground,
        DocPreview,
        DocTokensTable,
        DocPropsTable,
        DocSection,
        MButton,
        MCode,
        MHeading,
        MHero,
        MInline,
        MStack,
        MText,
    ],
    template: `
        <doc-article
            title="MHero"
            description="Landing-page hero in three looks: a soft gradient in any MColor, a full-bleed background image with a readability scrim, or a tilted product screenshot next to the copy. Part of the free package (react-pro 2.8.0)."
        >
            <doc-section
                title="Playground"
                description="Switch between gradient, background image and tilted screenshot. Scrim and image fit apply to the background image only."
            >
                <doc-playground [controls]="controls" [code]="code()">
                    <section
                        mHero
                        class="demo-hero"
                        [image]="image()"
                        [imageAlt]="mode() === 'tilt' ? 'Zenith dashboard preview' : ''"
                        [tilt]="mode() === 'tilt'"
                        [scrim]="scrim()"
                        [imageFit]="imageFit()"
                        [color]="color()"
                        [align]="align()"
                        [minHeight]="minHeight()"
                    >
                        <h3 mHeading [size]="2" [tone]="onImage() ? 'inherit' : 'default'">
                            Build the launcher your team opens first
                        </h3>
                        <p mText [tone]="onImage() ? 'inherit' : 'muted'">
                            One framework for the landing page, the dashboard and everything in between.
                        </p>
                        <m-inline>
                            <button mButton variant="gradient" size="xl">Get started</button>
                        </m-inline>
                    </section>
                </doc-playground>
            </doc-section>

            <doc-section
                title="Gradient"
                description="Without an image the hero is a surface with two soft radial gradients in color. Replace them everywhere with --mineral-hero-gradient."
            >
                <m-stack>
                    <doc-preview [example]="examples.heroGradient" />
                    <doc-code-block [code]="gradientTokenCode" language="css" title="landing.css" />
                    <doc-tokens-table [tokens]="tokens" />
                </m-stack>
            </doc-section>

            <doc-section
                title="Background image and scrim"
                description="An image URL fills the hero edge to edge and the text turns white. scrim lays a dark gradient over the photo — from the left, from the bottom, or both — so the copy stays readable. align moves the content to the top, middle or bottom."
            >
                <m-stack>
                    <doc-preview [example]="examples.heroBackground" />
                    <p mText tone="muted" size="sm">
                        The hero sets <code mCode>color: white</code> on a background image. Typography components bring
                        their own colour, so give them <code mCode>tone="inherit"</code> (MineralUI for React docs do
                        the same with an inline style). The URL is rendered as an <code mCode>m-image</code> (class
                        <code mCode>m-hero-image</code>); with an empty <code mCode>imageAlt</code> (default) it is
                        decorative.
                    </p>
                </m-stack>
            </doc-section>

            <doc-section
                title="Your own image"
                description="Project an element marked mHeroImage — usually an m-image around your own img with srcset, NgOptimizedImage or a skeleton — instead of the image URL. It fills the hero, or becomes the screenshot with tilt."
            >
                <doc-preview [example]="examples.heroOwnImage" />
            </doc-section>

            <doc-section
                title="Tilted screenshot"
                description="tilt keeps the gradient and puts the image in a second column as a 3D-tilted screenshot. Below 768 px the columns stack and the tilt is dropped, so the screenshot stays readable on phones."
            >
                <doc-preview [example]="examples.heroTilt" />
            </doc-section>

            <doc-section title="Readability">
                <m-stack>
                    <p mText size="sm">
                        The scrims keep at least 60 % darkening under the copy, so white text stays above 5.5:1 even
                        over a pure white photo: <code mCode>left</code> and <code mCode>both</code> under the content
                        column (any <code mCode>align</code>), <code mCode>bottom</code> under the lower 60 % of the
                        hero — pair it with <code mCode>align="end"</code>. Without a scrim the photo alone decides, so
                        measure it. MineralUI for React fades its scrims to 30–35 % under the copy (about 2:1 on a
                        bright photo).
                    </p>
                    <p mText size="sm">
                        On the gradient, <code mCode>tone="muted"</code> text is mixed towards the text colour, so it
                        stays at 4.5:1 or more on the tinted corner in both themes.
                    </p>
                </m-stack>
            </doc-section>

            <doc-section title="Coming from React">
                <p mText size="sm">
                    <code mCode>image</code> takes a URL only; a node goes into the
                    <code mCode>[mHeroImage]</code> slot. The host is the root element:
                    <code mCode>section[mHero]</code>, <code mCode>header[mHero]</code> or
                    <code mCode>div[mHero]</code> — no <code mCode>className</code> / <code mCode>style</code> props.
                    Classes are prefixed: <code mCode>.mineral-hero*</code> → <code mCode>.m-hero*</code>, modifiers
                    <code mCode>.m-color-*</code>, <code mCode>.m-align-*</code>, <code mCode>.m-gradient</code> /
                    <code mCode>.m-background</code>, <code mCode>.m-fit-*</code>, <code mCode>.m-scrim-*</code>,
                    <code mCode>.m-tilt</code>.
                </p>
            </doc-section>

            <doc-section title="API">
                <doc-props-table api="MHero" />
            </doc-section>
        </doc-article>
    `,
    styles: `
        .demo-hero {
            width: 100%;
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroPage {
    protected readonly tokens = HERO_TOKENS
    protected readonly examples = {heroGradient, heroBackground, heroOwnImage, heroTilt}

    protected readonly mode = signal<(typeof MODES)[number]>('gradient')
    protected readonly color = signal<MColor>('primary')
    protected readonly scrim = signal<MHeroScrim>('left')
    protected readonly imageFit = signal<MHeroImageFit>('cover')
    protected readonly align = signal<MHeroAlign>('center')
    protected readonly minHeight = signal(360)

    protected readonly controls = [
        selectControl('mode', this.mode, MODES),
        selectControl('color', this.color, COLORS),
        selectControl('scrim', this.scrim, SCRIMS),
        selectControl('imageFit', this.imageFit, FITS),
        selectControl('align', this.align, ALIGNS),
        sliderControl('minHeight', this.minHeight, {min: 240, max: 640, step: 20}),
    ]

    protected readonly onImage = computed(() => this.mode() === 'background')
    protected readonly image = computed(() => {
        const mode = this.mode()
        return mode === 'tilt' ? SCREENSHOT : mode === 'background' ? BACKGROUND_IMAGE : undefined
    })

    protected readonly code = computed(() => {
        const parts: string[] = []
        const mode = this.mode()
        if (mode === 'tilt') parts.push('tilt', 'image="/img/dashboard.png"', 'imageAlt="Dashboard preview"')
        if (mode === 'background') {
            parts.push('image="/img/office.jpg"')
            if (this.scrim() !== 'none') parts.push(`scrim="${this.scrim()}"`)
            if (this.imageFit() !== 'cover') parts.push(`imageFit="${this.imageFit()}"`)
        }
        if (this.color() !== 'primary') parts.push(`color="${this.color()}"`)
        if (this.align() !== 'center') parts.push(`align="${this.align()}"`)
        if (this.minHeight() !== 420) parts.push(`[minHeight]="${this.minHeight()}"`)
        const tone = mode === 'background' ? ' tone="inherit"' : ''
        return [
            `<section mHero${parts.length ? ' ' + parts.join(' ') : ''}>`,
            `    <h1 mHeading${tone}>Build the launcher your team opens first</h1>`,
            `    <p mText${tone || ' tone="muted"'}>One framework for the landing page, the dashboard and everything in between.</p>`,
            '    <button mButton variant="gradient" size="xl">Get started</button>',
            '</section>',
        ].join('\n')
    })

    protected readonly gradientTokenCode = [
        '/* Replaces the built-in gradient of every MHero without an image (and with tilt) */',
        '.landing {',
        '    --mineral-hero-gradient: linear-gradient(135deg, rgba(99, 102, 241, 0.25), rgba(236, 72, 153, 0.18));',
        '}',
    ].join('\n')
}
