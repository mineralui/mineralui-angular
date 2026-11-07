import {ChangeDetectionStrategy, Component, computed, signal} from '@angular/core'
import {MToggle} from '@banzamel/mineralui-angular/controls/toggle'
import {MFloatingPanel} from '@banzamel/mineralui-angular/layout/floating-panel'
import type {MFloatingPanelSide} from '@banzamel/mineralui-angular/layout/floating-panel'
import {MStack} from '@banzamel/mineralui-angular/layout/stack'
import {MCode} from '@banzamel/mineralui-angular/typography/code'
import {MText} from '@banzamel/mineralui-angular/typography/text'
import floatingPanelControlled from '@generated/examples/layout/floating-panel/floating-panel-controlled'
import floatingPanelScene from '@generated/examples/layout/floating-panel/floating-panel-scene'
import {CodeBlock} from '@kit/code-block/code-block'
import {DocArticle, DocSection} from '@kit/doc-article/doc-article'
import {DocPlayground} from '@kit/doc-playground/doc-playground'
import {booleanControl, selectControl, sliderControl} from '@kit/doc-playground/playground-controls'
import {DocPreview} from '@kit/doc-preview/doc-preview'
import {FLOATING_PANEL_TOKENS} from '@kit/doc-tokens-table/component-tokens'
import {DocTokensTable} from '@kit/doc-tokens-table/doc-tokens-table'
import {DocPropsTable} from '@kit/doc-props-table/doc-props-table'

const SIDES = ['left', 'right'] as const satisfies readonly MFloatingPanelSide[]
const BLURS = ['true', 'false', '4', '24'] as const

@Component({
    selector: 'doc-floating-panel-page',
    imports: [
        CodeBlock,
        DocArticle,
        DocPlayground,
        DocPreview,
        DocTokensTable,
        DocPropsTable,
        DocSection,
        MCode,
        MFloatingPanel,
        MStack,
        MText,
        MToggle,
    ],
    template: `
        <doc-article
            title="MFloatingPanel"
            description="Non-modal panel that floats over a scene — a map, canvas or editor — with an optional hide / show toggle and a frosted glass background. No focus trap, no scroll lock: the scene behind stays usable. Part of the free package (react-pro 2.8.0)."
        >
            <doc-section
                title="Playground"
                description="The grid stands in for a map. Collapse the panel, move it to the other side or turn the blur off."
            >
                <doc-playground [controls]="controls" [code]="code()">
                    <div class="demo-scene">
                        <m-floating-panel
                            [side]="side()"
                            [width]="width()"
                            [offset]="offset()"
                            [backdropBlur]="blurValue()"
                            [collapsible]="collapsible()"
                            [heading]="heading() ? 'Layers' : undefined"
                            [label]="heading() ? undefined : 'Map layers'"
                            [(collapsed)]="collapsed"
                        >
                            <m-stack>
                                <m-toggle [(checked)]="roads">Roads</m-toggle>
                                <m-toggle [(checked)]="parks">Parks</m-toggle>
                                <m-toggle [(checked)]="transit">Transit</m-toggle>
                            </m-stack>
                        </m-floating-panel>
                    </div>
                </doc-playground>
            </doc-section>

            <doc-section
                title="Absolute vs fixed"
                description='By default (position="absolute") the panel is pinned to the nearest positioned ancestor, so it travels with its scene — give that container position: relative. With position="fixed" it is pinned to the viewport. The width is capped at the space minus both offsets, and the content scrolls when it is taller than the scene.'
            >
                <m-stack>
                    <doc-preview [example]="examples.floatingPanelScene" />
                    <doc-code-block [code]="fixedCode" language="html" title="Fixed to the viewport" />
                </m-stack>
            </doc-section>

            <doc-section
                title="Collapsing"
                description='With collapsible the header gets an mButton toggle on the panel edge (left for side="left", right for side="right"). Collapsed, the panel shrinks to the toggle and its content is hidden. [(collapsed)] is a two-way model: bind it, set it from outside, or leave it alone.'
            >
                <m-stack>
                    <doc-preview [example]="examples.floatingPanelControlled" />
                    <p mText size="sm">
                        The toggle reports the state with <code mCode>aria-expanded</code> and points at the content
                        with <code mCode>aria-controls</code>. The panel is a <code mCode>region</code> named by
                        <code mCode>label</code>, then <code mCode>heading</code>, then
                        <code mCode>mineralui.floatingPanel.label</code>; a static
                        <code mCode>aria-labelledby</code> wins. Header actions go into the
                        <code mCode>[mFloatingPanelActions]</code> slot and hide while collapsed.
                    </p>
                </m-stack>
            </doc-section>

            <doc-section
                title="Stacking and i18n"
                description="The z-index comes from --mineral-floating-panel-z (default 20). The toggle and region names read mineralui.floatingPanel.collapse / .expand / .label (Hide panel, Show panel, Panel) from MI18nService."
            >
                <doc-code-block [code]="tokenCode" language="css" title="editor.css" />
                <doc-tokens-table [tokens]="tokens" />
            </doc-section>

            <doc-section title="Coming from React">
                <p mText size="sm">
                    <code mCode>title</code> → <code mCode>heading</code> (a string; it would clash with the global HTML
                    attribute), <code mCode>aria-label</code> → <code mCode>label</code>, <code mCode>actions</code> →
                    the <code mCode>[mFloatingPanelActions]</code> slot, <code mCode>collapsed</code> +
                    <code mCode>defaultCollapsed</code> + <code mCode>onCollapsedChange</code> →
                    <code mCode>[(collapsed)]</code>. Classes are prefixed: <code mCode>.floating-panel*</code> →
                    <code mCode>.m-floating-panel*</code>, modifiers <code mCode>.m-left</code> /
                    <code mCode>.m-right</code>, <code mCode>.m-absolute</code> / <code mCode>.m-fixed</code>,
                    <code mCode>.m-blurred</code>, <code mCode>.m-collapsed</code>.
                </p>
            </doc-section>

            <doc-section title="API">
                <doc-props-table api="MFloatingPanel" />
            </doc-section>
        </doc-article>
    `,
    styles: `
        .demo-scene {
            position: relative;
            width: 100%;
            height: 360px;
            overflow: hidden;
            border: 1px solid var(--mineral-border);
            border-radius: var(--mineral-radius-lg);
            background-image:
                linear-gradient(135deg, rgba(var(--mineral-primary-rgb), 0.35), rgba(var(--mineral-news-rgb), 0.35)),
                repeating-linear-gradient(0deg, transparent 0 39px, var(--mineral-border) 39px 40px),
                repeating-linear-gradient(90deg, transparent 0 39px, var(--mineral-border) 39px 40px);
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FloatingPanelPage {
    protected readonly tokens = FLOATING_PANEL_TOKENS
    protected readonly examples = {floatingPanelScene, floatingPanelControlled}

    protected readonly side = signal<MFloatingPanelSide>('left')
    protected readonly width = signal(280)
    protected readonly offset = signal(16)
    protected readonly blur = signal<(typeof BLURS)[number]>('true')
    protected readonly collapsible = signal(true)
    protected readonly heading = signal(true)
    protected readonly collapsed = signal(false)
    protected readonly roads = signal(true)
    protected readonly parks = signal(true)
    protected readonly transit = signal(false)

    protected readonly controls = [
        selectControl('side', this.side, SIDES),
        sliderControl('width', this.width, {min: 200, max: 480, step: 20}),
        sliderControl('offset', this.offset, {min: 0, max: 48, step: 4}),
        selectControl('backdropBlur', this.blur, BLURS),
        booleanControl('collapsible', this.collapsible),
        booleanControl('heading', this.heading),
    ]

    protected readonly blurValue = computed(() => {
        const blur = this.blur()
        return blur === 'true' ? true : blur === 'false' ? false : Number(blur)
    })

    protected readonly code = computed(() => {
        const parts: string[] = []
        if (this.side() !== 'left') parts.push(`side="${this.side()}"`)
        if (this.width() !== 320) parts.push(`[width]="${this.width()}"`)
        if (this.offset() !== 16) parts.push(`[offset]="${this.offset()}"`)
        if (this.blur() !== 'true') parts.push(`[backdropBlur]="${this.blur()}"`)
        if (this.collapsible()) parts.push('collapsible', '[(collapsed)]="collapsed"')
        parts.push(this.heading() ? 'heading="Layers"' : 'label="Map layers"')
        return [
            '<div class="map-scene"> <!-- position: relative -->',
            '    <app-map />',
            `    <m-floating-panel ${parts.join(' ')}>`,
            '        <app-layer-toggles />',
            '    </m-floating-panel>',
            '</div>',
        ].join('\n')
    })

    protected readonly fixedCode = [
        '<!-- A tool palette over a full-screen editor -->',
        '<m-floating-panel position="fixed" side="right" [offset]="24" heading="Inspector" collapsible [collapsed]="true">',
        '    <app-inspector />',
        '</m-floating-panel>',
    ].join('\n')

    protected readonly tokenCode = [
        '/* Stacking order of every MFloatingPanel (default 20) */',
        '.editor {',
        '    --mineral-floating-panel-z: 40;',
        '}',
    ].join('\n')
}
