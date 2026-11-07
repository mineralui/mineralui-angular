import {ChangeDetectionStrategy, Component, computed, signal} from '@angular/core'
import {MBadge} from '@banzamel/mineralui-angular/feedback/badge'
import {MIcon, mChartIcon, mDashboardIcon, mSettingsIcon, mUsersIcon} from '@banzamel/mineralui-angular/icons'
import {MAppShell, MBody} from '@banzamel/mineralui-angular/layout/app-shell'
import {
    MSidebar,
    MSidebarBody,
    MSidebarFooter,
    MSidebarGroup,
    MSidebarHeader,
    MSidebarItem,
    MSidebarNav,
} from '@banzamel/mineralui-angular/layout/sidebar'
import type {
    MSidebarIndicator,
    MSidebarMode,
    MSidebarSide,
    MSidebarTone,
} from '@banzamel/mineralui-angular/layout/sidebar'
import {MCode} from '@banzamel/mineralui-angular/typography/code'
import {MList, MListItem} from '@banzamel/mineralui-angular/typography/list'
import {MText} from '@banzamel/mineralui-angular/typography/text'
import sidebarMobile from '@generated/examples/navigation/sidebar/sidebar-mobile'
import sidebarRight from '@generated/examples/navigation/sidebar/sidebar-right'
import sidebarToggle from '@generated/examples/navigation/sidebar/sidebar-toggle'
import sidebarTokens from '@generated/examples/navigation/sidebar/sidebar-tokens'
import {DocArticle, DocSection} from '@kit/doc-article/doc-article'
import {DocPlayground} from '@kit/doc-playground/doc-playground'
import {booleanControl, selectControl} from '@kit/doc-playground/playground-controls'
import {DocPreview} from '@kit/doc-preview/doc-preview'
import {SIDEBAR_TOKENS} from '@kit/doc-tokens-table/component-tokens'
import {DocTokensTable} from '@kit/doc-tokens-table/doc-tokens-table'
import {DocPropsTable} from '@kit/doc-props-table/doc-props-table'

const TONES: readonly MSidebarTone[] = ['subtle', 'default', 'surface', 'inverse']
const SIDES: readonly MSidebarSide[] = ['left', 'right']
const MODES: readonly MSidebarMode[] = ['expanded', 'collapsed']
const INDICATORS: readonly MSidebarIndicator[] = ['background', 'bar']

@Component({
    selector: 'doc-sidebar-page',
    imports: [
        DocArticle,
        DocPlayground,
        DocPreview,
        DocTokensTable,
        DocPropsTable,
        DocSection,
        MAppShell,
        MBadge,
        MBody,
        MCode,
        MIcon,
        MList,
        MListItem,
        MSidebar,
        MSidebarBody,
        MSidebarFooter,
        MSidebarGroup,
        MSidebarHeader,
        MSidebarItem,
        MSidebarNav,
        MText,
    ],
    template: `
        <doc-article
            title="MSidebar"
            description="Responsive app sidebar with full desktop, compact icon-only desktop and mobile drawer behavior."
        >
            <doc-section
                title="Playground"
                description="The header toggle switches between expanded and collapsed; in a collapsed sidebar a group opens its rows in a flyout. A label cut off with an ellipsis shows in full as a tooltip on hover (Angular only) — hover the long one. The page's own sidebar shows the responsive behavior — narrow the window."
            >
                <doc-playground [controls]="controls" [code]="code()">
                    <!-- Breakpoints at 0: the demo keeps its desktop layout at any window width. -->
                    <m-app-shell class="demo-shell">
                        <m-sidebar
                            ariaLabel="Demo"
                            [(mode)]="mode"
                            [tone]="tone()"
                            [side]="side()"
                            [indicator]="indicator()"
                            [bordered]="bordered()"
                            [collapsible]="collapsible()"
                            [mobileBreakpoint]="0"
                            [compactBreakpoint]="0"
                        >
                            <m-sidebar-header [bordered]="bordered()">Acme</m-sidebar-header>
                            <m-sidebar-body>
                                <nav mSidebarNav aria-label="Demo">
                                    <a mSidebarItem href="#dashboard" [active]="true" (click)="$event.preventDefault()">
                                        <m-icon mStart [icon]="icons.dashboard" />Dashboard
                                    </a>
                                    <a
                                        mSidebarItem
                                        href="#team"
                                        description="People and roles"
                                        (click)="$event.preventDefault()"
                                    >
                                        <m-icon mStart [icon]="icons.users" />Team
                                        <m-badge mEnd size="xs" color="news">3</m-badge>
                                    </a>
                                    <a mSidebarItem href="#committee" (click)="$event.preventDefault()">
                                        <m-icon mStart [icon]="icons.users" />Head of the regional competition committee
                                    </a>
                                    <m-sidebar-group label="Reports" [icon]="icons.chart">
                                        <a mSidebarItem href="#sales" (click)="$event.preventDefault()">Sales</a>
                                        <a mSidebarItem href="#costs" (click)="$event.preventDefault()">Costs</a>
                                        <a mSidebarItem href="#forecast" disabled>Forecast</a>
                                    </m-sidebar-group>
                                    <button mSidebarItem><m-icon mStart [icon]="icons.settings" />Settings</button>
                                </nav>
                            </m-sidebar-body>
                            <m-sidebar-footer [bordered]="bordered()">
                                <span mText size="xs" tone="muted">v2.4.0</span>
                            </m-sidebar-footer>
                        </m-sidebar>
                        <m-body>
                            <p mText tone="muted" class="demo-content">Page content</p>
                        </m-body>
                    </m-app-shell>
                </doc-playground>
            </doc-section>

            <doc-section
                title="Right side and indicator"
                description='Since react-pro 2.7 – 2.8. side="right" docks the sidebar after the main column of m-app-shell (also as a direct child) and mirrors the frame, the collapse chevron, the flyouts and tooltips of a collapsed rail (→ becomes ←) and the mobile dialog. indicator="bar" adds a 4 px accent bar on the active row&apos;s edge facing the screen edge, also on the icon of an active collapsed group; --mineral-sidebar-indicator-color sets its colour. A right sidebar wrapped in your own component goes into the shell with mAppShellAside on the wrapper.'
            >
                <doc-preview [example]="examples.sidebarRight" />
            </doc-section>

            <doc-section
                title="Mobile"
                description="Below mobileBreakpoint the sidebar is a modal dialog. Open it from your own button with [(mobileOpen)] (the docs header does this) or keep the floating menu button."
            >
                <doc-preview [example]="examples.sidebarMobile" />
            </doc-section>

            <doc-section
                title="Menu button anywhere — mSidebarToggle"
                description='Since react-pro 2.7. Put mSidebarToggle on your own button (usually an icon-only mButton) in a navbar or page header: it opens the mobile dialog of a sidebar it is not nested in and is hidden while that sidebar is docked. side picks the sidebar (unset: the first left one); turn off the floating button with [mobileTrigger]="false". The button gets aria-haspopup="dialog", aria-expanded and aria-controls; without your aria-label it reads “Open menu”. In react-pro this is a component (MSidebarToggle) — here a directive, so the button stays yours.'
            >
                <doc-preview [example]="examples.sidebarToggle" />
            </doc-section>

            <doc-section title="Routing and accessibility">
                <ul mList>
                    <li mListItem>
                        <code mCode>mSidebarItem</code> goes on your anchor or button, so
                        <code mCode>routerLink</code> works directly; bind <code mCode>[active]</code> from
                        <code mCode>routerLinkActive</code> — it sets <code mCode>aria-current="page"</code>.
                    </li>
                    <li mListItem>
                        Collapsed rows keep their label for screen readers and show it as a tooltip; a collapsed group
                        is a button with <code mCode>aria-expanded</code> opening a flyout — a group named after the
                        section. Enter, Space or the arrow towards the content (→ on a left sidebar, ← on a right one,
                        mirrored in a right-to-left layout) open it with focus on the first row; a mouse click opens it
                        without moving focus. Escape or Tab out close it.
                    </li>
                    <li mListItem>
                        The mobile dialog traps focus, returns it to the opener and closes on Escape or a click on the
                        backdrop. Without <code mCode>ariaLabel</code> it is named "Navigation" (<code mCode
                            >mineralui.sidebar.dialogLabel</code
                        >).
                    </li>
                </ul>
            </doc-section>

            <doc-section
                title="CSS tokens"
                description="Opt-in since react-pro 2.9 — unset, the component looks as before. Set the tokens on :root, a page section or any wrapper (they inherit). --mineral-sidebar-bg replaces the tone colour and the gleam (a gradient works), --mineral-sidebar-text the text; --mineral-sidebar-item-hover-bg / -text and --mineral-sidebar-item-active-bg / -text style the rows, the group titles and the icon of a collapsed group; --mineral-sidebar-item-size sets the row height, --mineral-sidebar-icon-size the icons. The floating mobile button sits at --mineral-sidebar-hamburger-top (unset: just below --mineral-navbar-height); --mineral-sidebar-hamburger-offset (defined on :root) is the room it takes at the screen edge — e.g. padding-inline-start of a mobile header."
            >
                <doc-preview [example]="examples.sidebarTokens" />
                <doc-tokens-table [tokens]="tokens" />
            </doc-section>

            <doc-section title="API">
                <doc-props-table api="MSidebar" />
                <doc-props-table api="MSidebarHeader" />
                <doc-props-table api="MSidebarItem" />
                <doc-props-table api="MSidebarGroup" />
                <doc-props-table api="MSidebarFooter" />
                <doc-props-table api="MSidebarDivider" />
                <doc-props-table api="MSidebarToggle" />
            </doc-section>
        </doc-article>
    `,
    styles: `
        .demo-shell {
            --sidebar-height: 26rem;
            min-height: 26rem;
            width: 100%;
            border: 1px solid var(--mineral-border);
            border-radius: var(--mineral-radius-md);
            overflow: hidden;
        }
        .demo-content {
            padding: var(--mineral-spacing-lg);
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SidebarPage {
    protected readonly tokens = SIDEBAR_TOKENS
    protected readonly examples = {sidebarMobile, sidebarRight, sidebarToggle, sidebarTokens}
    protected readonly icons = {
        dashboard: mDashboardIcon,
        users: mUsersIcon,
        chart: mChartIcon,
        settings: mSettingsIcon,
    }

    protected readonly mode = signal<MSidebarMode>('expanded')
    protected readonly tone = signal<MSidebarTone>('subtle')
    protected readonly side = signal<MSidebarSide>('left')
    protected readonly indicator = signal<MSidebarIndicator>('background')
    protected readonly bordered = signal(true)
    protected readonly collapsible = signal(true)

    protected readonly controls = [
        selectControl('mode', this.mode, MODES),
        selectControl('tone', this.tone, TONES),
        selectControl('side', this.side, SIDES),
        selectControl('indicator', this.indicator, INDICATORS),
        booleanControl('bordered', this.bordered),
        booleanControl('collapsible', this.collapsible),
    ]

    protected readonly code = computed(() => {
        const attrs = [
            this.mode() !== 'expanded' && `mode="${this.mode()}"`,
            this.tone() !== 'subtle' && `tone="${this.tone()}"`,
            this.side() !== 'left' && `side="${this.side()}"`,
            this.indicator() !== 'background' && `indicator="${this.indicator()}"`,
            !this.bordered() && '[bordered]="false"',
            !this.collapsible() && '[collapsible]="false"',
            'persist',
        ].filter((attr) => typeof attr === 'string')
        return [
            `<m-sidebar ${attrs.join(' ')}>`,
            '    <m-sidebar-header>Acme</m-sidebar-header>',
            '    <m-sidebar-body>',
            '        <nav mSidebarNav aria-label="Main">',
            '            <a mSidebarItem routerLink="/" routerLinkActive #home="routerLinkActive" [active]="home.isActive">',
            '                <m-icon mStart [icon]="dashboardIcon" />Dashboard',
            '            </a>',
            '            <m-sidebar-group label="Reports" [icon]="chartIcon">',
            '                <a mSidebarItem routerLink="/sales">Sales</a>',
            '            </m-sidebar-group>',
            '        </nav>',
            '    </m-sidebar-body>',
            '    <m-sidebar-footer>v2.4.0</m-sidebar-footer>',
            '</m-sidebar>',
        ].join('\n')
    })
}
