import {ChangeDetectionStrategy, Component, computed, signal} from '@angular/core'
import {mDashboardIcon, mDocIcon, mPaletteIcon} from '@banzamel/mineralui-angular/icons'
import {MTab, MTabs} from '@banzamel/mineralui-angular/layout/tabs'
import type {MTabsOrientation, MTabsVariant} from '@banzamel/mineralui-angular/layout/tabs'
import type {MSize} from '@banzamel/mineralui-angular/theme'
import {MText} from '@banzamel/mineralui-angular/typography/text'
import tabsBadge from '@generated/examples/navigation/tabs/tabs-badge'
import tabsItems from '@generated/examples/navigation/tabs/tabs-items'
import tabsLazy from '@generated/examples/navigation/tabs/tabs-lazy'
import tabsOverflow from '@generated/examples/navigation/tabs/tabs-overflow'
import tabsPanels from '@generated/examples/navigation/tabs/tabs-panels'
import tabsScrollHint from '@generated/examples/navigation/tabs/tabs-scroll-hint'
import tabsTokens from '@generated/examples/navigation/tabs/tabs-tokens'
import {DocArticle, DocSection} from '@kit/doc-article/doc-article'
import {DocPlayground} from '@kit/doc-playground/doc-playground'
import {booleanControl, selectControl} from '@kit/doc-playground/playground-controls'
import {DocPreview} from '@kit/doc-preview/doc-preview'
import {TABS_TOKENS} from '@kit/doc-tokens-table/component-tokens'
import {DocTokensTable} from '@kit/doc-tokens-table/doc-tokens-table'
import {DocPropsTable} from '@kit/doc-props-table/doc-props-table'

const VARIANTS: readonly MTabsVariant[] = ['underline', 'pills']
const ORIENTATIONS: readonly MTabsOrientation[] = ['horizontal', 'vertical']
const SIZES: readonly MSize[] = ['xs', 'sm', 'md', 'lg', 'xl']
const EFFECTS = ['ripple', 'none'] as const

@Component({
    selector: 'doc-tabs-page',
    imports: [DocArticle, DocSection, DocPlayground, DocPreview, DocTokensTable, DocPropsTable, MTab, MTabs, MText],
    template: `
        <doc-article
            title="MTabs"
            description="Keyboard-friendly tab navigation for settings, documentation sections and compact multi-view interfaces."
        >
            <doc-section
                title="Playground"
                description="Switch between underline, pills and vertical layouts while testing size and width. Focus a tab and use the arrow keys, Home and End."
            >
                <doc-playground [controls]="controls" [code]="code()">
                    <m-tabs
                        class="doc-tabs-stage"
                        ariaLabel="Playground"
                        [(value)]="value"
                        [variant]="variant()"
                        [orientation]="orientation()"
                        [size]="size()"
                        [fullWidth]="fullWidth()"
                        [clickEffect]="clickEffect()"
                    >
                        <m-tab value="overview" label="Overview" [icon]="docIcon">
                            <p mText>Project summary, release notes and package highlights.</p>
                        </m-tab>
                        <m-tab value="tokens" label="Tokens" [icon]="paletteIcon">
                            <p mText>Theme tokens, semantic colors and typography decisions.</p>
                        </m-tab>
                        <m-tab value="layout" label="Layout" [icon]="dashboardIcon">
                            <p mText>Grid, container and spacing rules for responsive UI shells.</p>
                        </m-tab>
                    </m-tabs>
                </doc-playground>
            </doc-section>

            <doc-section
                title="Tabs with panels"
                description="Declare m-tab children: each is a trigger and a tabpanel wired with aria-controls / aria-labelledby. Inactive panels are hidden but keep their state; disabled tabs are skipped by the arrow keys."
            >
                <doc-preview [example]="examples.tabsPanels" />
            </doc-section>

            <doc-section
                title="Lazy content and rich labels"
                description="Wrap heavy content in ng-template mTabContent to render it on first open; ng-template mTabLabel replaces the label text with any markup."
            >
                <doc-preview [example]="examples.tabsLazy" />
            </doc-section>

            <doc-section
                title="Header-only tabs"
                description="With [items] the component renders just the triggers — a filter or view switch whose content you render yourself from the value."
            >
                <doc-preview [example]="examples.tabsItems" />
            </doc-section>

            <doc-section
                title="Badges"
                description="badge on m-tab or MTabsItem shows a count, a short text (badge='12/40') or, with true (or the bare attribute), a dot after the label; badgeColor picks the palette color. The badge itself is hidden from screen readers — hidden text after the label carries it into the tab name (mineralui.tabs.badgeCount '{count} new', mineralui.tabs.badgeDot 'has updates', or your badgeLabel). A text badge is read as shown — give it a badgeLabel ('12 of 40 seats taken'). Not in MineralUI for React."
            >
                <doc-preview [example]="examples.tabsBadge" />
            </doc-section>

            <doc-section
                title="Many tabs in a narrow space"
                description="Horizontal tabs keep their width and stay on one line; the tab list scrolls sideways instead of squeezing the labels (MineralUI for React shrinks them). The active tab is scrolled into view inside the list on first render, whenever value changes and when a list hidden at first (a closed dialog or panel) gets its width — a tab opened from the URL is never off screen. A sliver of the next (or previous) tab stays in view next to it, so the list visibly goes on. Only the tab list scrolls, never the page; the scroll is instant on first render and under prefers-reduced-motion. With fullWidth the tabs share the width equally."
            >
                <doc-preview [example]="examples.tabsOverflow" />
            </doc-section>

            <doc-section
                title="Scroll hint"
                description="scrollHint fades the edges of a horizontal list that hide more tabs, and follows the scrolling — a cue that does not rely on the system scrollbar, which touch devices hide. A mask on the list: it works on any background and adds nothing for screen readers (the tab list already tells how many tabs there are). Off by default — without it the list looks as before. Not in MineralUI for React."
            >
                <doc-preview [example]="examples.tabsScrollHint" />
            </doc-section>

            <doc-section
                title="Accessibility"
                description="The triggers form an APG tablist with one Tab stop: the active tab. The arrow keys along the orientation (left / right, or up / down when vertical) select the next enabled tab and wrap around; Home and End jump to the first and last. In a right-to-left layout the horizontal arrows follow the reading direction. Arrows with Alt, Ctrl or Meta are left to the browser. Each panel is a tabpanel labelled by its tab and focusable, so the next Tab moves into the content; aria-controls is set only when the panel exists."
            />

            <doc-section
                title="CSS tokens"
                description="Opt-in since react-pro 2.9 — unset, the component looks as before. Set the tokens on :root, a page section or any wrapper (they inherit). --mineral-tabs-accent-rgb (an RGB triplet) recolours the active tab, hover, focus, the underline, the pills and the ripple; unset, they follow --mineral-primary-rgb."
            >
                <doc-preview [example]="examples.tabsTokens" />
                <doc-tokens-table [tokens]="tokens" />
            </doc-section>

            <doc-section title="API">
                <doc-props-table api="MTabs" />
                <doc-props-table api="MTab" />
                <doc-props-table api="MTabsItem" />
            </doc-section>
        </doc-article>
    `,
    styles: `
        .doc-tabs-stage {
            width: 100%;
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TabsPage {
    protected readonly tokens = TABS_TOKENS
    protected readonly examples = {tabsBadge, tabsItems, tabsLazy, tabsOverflow, tabsPanels, tabsScrollHint, tabsTokens}
    protected readonly docIcon = mDocIcon
    protected readonly paletteIcon = mPaletteIcon
    protected readonly dashboardIcon = mDashboardIcon

    protected readonly value = signal('overview')
    protected readonly variant = signal<MTabsVariant>('underline')
    protected readonly orientation = signal<MTabsOrientation>('horizontal')
    protected readonly size = signal<MSize>('md')
    protected readonly fullWidth = signal(false)
    protected readonly clickEffect = signal<(typeof EFFECTS)[number]>('ripple')

    protected readonly controls = [
        selectControl('variant', this.variant, VARIANTS),
        selectControl('orientation', this.orientation, ORIENTATIONS),
        selectControl('size', this.size, SIZES),
        selectControl('clickEffect', this.clickEffect, EFFECTS),
        booleanControl('fullWidth', this.fullWidth),
    ]

    protected readonly code = computed(() => {
        const attrs = [
            'ariaLabel="Sections"',
            '[(value)]="section"',
            this.variant() !== 'underline' && `variant="${this.variant()}"`,
            this.orientation() !== 'horizontal' && `orientation="${this.orientation()}"`,
            this.size() !== 'md' && `size="${this.size()}"`,
            this.fullWidth() && 'fullWidth',
            this.clickEffect() !== 'ripple' && `clickEffect="${this.clickEffect()}"`,
        ].filter((attr) => typeof attr === 'string')

        return [
            `<m-tabs ${attrs.join(' ')}>`,
            '    <m-tab value="overview" label="Overview">Overview panel</m-tab>',
            '    <m-tab value="tokens" label="Tokens">Tokens panel</m-tab>',
            '    <m-tab value="layout" label="Layout">Layout panel</m-tab>',
            '</m-tabs>',
        ].join('\n')
    })
}
