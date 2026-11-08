import {ChangeDetectionStrategy, Component, computed, linkedSignal, signal} from '@angular/core'
import {
    mBellIcon,
    mCalendarIcon,
    mChartIcon,
    mDocIcon,
    mHomeIcon,
    mSearchIcon,
    mSettingsIcon,
    mUserIcon,
} from '@banzamel/mineralui-angular/icons'
import {MAppShell, MBody} from '@banzamel/mineralui-angular/layout/app-shell'
import {MBottomNav} from '@banzamel/mineralui-angular/layout/bottom-nav'
import type {MBottomNavItem} from '@banzamel/mineralui-angular/layout/bottom-nav'
import {MStack} from '@banzamel/mineralui-angular/layout/stack'
import {MCode} from '@banzamel/mineralui-angular/typography/code'
import {MHeading} from '@banzamel/mineralui-angular/typography/heading'
import {MList, MListItem} from '@banzamel/mineralui-angular/typography/list'
import {MText} from '@banzamel/mineralui-angular/typography/text'
import bottomNavRouter from '@generated/examples/navigation/bottom-nav/bottom-nav-router'
import bottomNavTokens from '@generated/examples/navigation/bottom-nav/bottom-nav-tokens'
import {CodeBlock} from '@kit/code-block/code-block'
import {DocArticle, DocSection} from '@kit/doc-article/doc-article'
import {DocPlayground} from '@kit/doc-playground/doc-playground'
import {booleanControl, selectControl, sliderControl} from '@kit/doc-playground/playground-controls'
import {DocPreview} from '@kit/doc-preview/doc-preview'
import {BOTTOM_NAV_TOKENS} from '@kit/doc-tokens-table/component-tokens'
import {DocTokensTable} from '@kit/doc-tokens-table/doc-tokens-table'
import {DocPropsTable} from '@kit/doc-props-table/doc-props-table'

const DEMO_ITEMS: readonly (MBottomNavItem & {readonly iconName: string})[] = [
    {value: 'home', label: 'Home', icon: mHomeIcon, iconName: 'mHomeIcon'},
    {value: 'search', label: 'Search', icon: mSearchIcon, iconName: 'mSearchIcon'},
    {value: 'alerts', label: 'Alerts', icon: mBellIcon, iconName: 'mBellIcon'},
    {value: 'profile', label: 'Profile', icon: mUserIcon, iconName: 'mUserIcon'},
    {value: 'calendar', label: 'Calendar', icon: mCalendarIcon, iconName: 'mCalendarIcon'},
    {value: 'reports', label: 'Reports', icon: mChartIcon, iconName: 'mChartIcon'},
    {value: 'files', label: 'Files', icon: mDocIcon, iconName: 'mDocIcon'},
    {value: 'settings', label: 'Settings', icon: mSettingsIcon, iconName: 'mSettingsIcon'},
]
const INITIAL = ['home', 'alerts', 'none'] as const

@Component({
    selector: 'doc-bottom-nav-page',
    imports: [
        CodeBlock,
        DocArticle,
        DocPlayground,
        DocPreview,
        DocTokensTable,
        DocPropsTable,
        DocSection,
        MAppShell,
        MBody,
        MBottomNav,
        MCode,
        MHeading,
        MList,
        MListItem,
        MStack,
        MText,
    ],
    template: `
        <doc-article
            title="MBottomNav"
            description="Fixed app navigation bar for phones: icons with labels, badges and a current entry. Part of the free package (react-pro 2.9.1)."
        >
            <doc-section
                title="Playground"
                description="The phone frame holds the bar, which is fixed to the viewport in a real app. With more entries than fit, the row scrolls sideways and the current entry scrolls into view."
            >
                <doc-playground [controls]="controls" [code]="code()">
                    <!-- The transform makes the frame the containing block of the bar's position: fixed. -->
                    <div class="demo-phone">
                        <m-app-shell class="demo-phone-shell">
                            <m-body class="demo-phone-body">
                                <m-stack>
                                    <h3 mHeading>{{ currentLabel() }}</h3>
                                    <p mText tone="muted" size="sm">
                                        The shell keeps this content clear of the bar. Pick an entry: [(value)] changes
                                        only when the entry does.
                                    </p>
                                </m-stack>
                            </m-body>
                            <nav mBottomNav label="Demo navigation" [items]="items()" [(value)]="value"></nav>
                        </m-app-shell>
                    </div>
                </doc-playground>
            </doc-section>

            <doc-section
                title="Usage"
                description='A navigation landmark, not a tablist: a nav with a list of links (href) and buttons, the current one with aria-current="page". Tab moves through the entries. The inactive and current labels mix the secondary text and the primary colour with the text colour, so both reach 4.5 : 1 in the light and the dark theme (MineralUI for React: 3.5 : 1 inactive in the dark theme, 2.5 : 1 current in the light one). Angular only (ADR 0057).'
            >
                <doc-code-block [code]="usageCode" language="typescript" title="app.ts" />
            </doc-section>

            <doc-section
                title="Router links"
                description="Project mBottomNavLink entries for routerLink and bind [active] from routerLinkActive (or give each entry a value and bind the bar's [(value)]). [items] takes plain href links only, like the other link lists. [items] renders a ul of li, so screen readers announce the number of entries; with projection wrap the entries in your own ul / li for the same — a ul as the only child becomes the row."
            >
                <doc-preview [example]="examples.bottomNavRouter" />
            </doc-section>

            <doc-section
                title="Placement"
                description="Inside m-app-shell the bar renders outside the main column and writes its height to --mineral-bottom-nav-height on the shell; the main column reads it as bottom padding, so no content hides behind the bar."
            >
                <m-stack>
                    <doc-code-block [code]="placementCode" language="html" title="app.html" />
                    <ul mList>
                        <li mListItem>
                            Make the bar a direct child of <code mCode>m-app-shell</code> or mark your wrapper
                            <code mCode>mAppShellBottomNav</code>. A bar inside the main column logs a warning in
                            development.
                        </li>
                        <li mListItem>
                            Outside <code mCode>m-app-shell</code> nothing sets the height token, a transformed ancestor
                            can capture the fixed bar, and offsetting the content is up to you.
                        </li>
                        <li mListItem>
                            The bar pads itself for the safe area, which needs <code mCode>viewport-fit=cover</code> in
                            the viewport meta tag.
                        </li>
                        <li mListItem>
                            <code mCode>hiddenAbove</code> has no default — the bar shows at every width until you set
                            it, e.g. <code mCode>hiddenAbove="md"</code>; a hidden bar reads as 0 px.
                        </li>
                        <li mListItem>
                            <code mCode>m-scroll-top</code>, the chat launcher and toasts do not read the height token
                            and can sit under the bar.
                        </li>
                    </ul>
                </m-stack>
            </doc-section>

            <doc-section
                title="CSS tokens"
                description="Opt-in since react-pro 2.9.1 — unset, the bar uses the shell surface and the primary colour: --mineral-bottom-nav-bg (a gradient works), -text, -border, -shadow, -z, -item-min-width, -item-active-bg, -item-active-text. --mineral-bottom-nav-height is not for you to set: the bar writes it on the shell."
            >
                <doc-preview [example]="examples.bottomNavTokens" />
                <doc-tokens-table [tokens]="tokens" />
            </doc-section>

            <doc-section title="Accessibility">
                <ul mList>
                    <li mListItem>
                        The host is your <code mCode>&lt;nav&gt;</code>; without <code mCode>label</code> or
                        <code mCode>aria-labelledby</code> it is named "Bottom navigation" (<code mCode
                            >mineralui.bottomNav.label</code
                        >).
                    </li>
                    <li mListItem>
                        Icons are decorative; a count badge is read after the label (", 3"). A dot badge reads "New"
                        (<code mCode>mineralui.bottomNav.badgeDot</code>) — react-pro gives it no text. Name it yourself
                        with <code mCode>badgeLabel</code>, e.g. "3 unread".
                    </li>
                    <li mListItem>
                        A disabled link leaves the Tab order with <code mCode>aria-disabled</code>; a disabled button is
                        natively disabled.
                    </li>
                </ul>
            </doc-section>

            <doc-section title="API">
                <doc-props-table api="MBottomNav" />
                <doc-props-table api="MBottomNavLink" />
            </doc-section>
        </doc-article>
    `,
    styles: `
        .demo-phone {
            width: 100%;
            max-width: 320px;
            height: 480px;
            margin-inline: auto;
            overflow: hidden;
            border: 1px solid var(--mineral-border);
            border-radius: var(--mineral-radius-lg);
            background: var(--mineral-page-bg);
            transform: translateZ(0);
        }
        .demo-phone-shell {
            height: 100%;
            min-height: 0;
        }
        .demo-phone-body {
            min-height: 0;
            overflow-y: auto;
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BottomNavPage {
    protected readonly tokens = BOTTOM_NAV_TOKENS
    protected readonly examples = {bottomNavRouter, bottomNavTokens}

    protected readonly count = signal(4)
    protected readonly initial = signal<(typeof INITIAL)[number]>('home')
    protected readonly countBadge = signal(true)
    protected readonly dotBadge = signal(false)
    protected readonly disabledItem = signal(false)
    protected readonly value = linkedSignal<string | undefined>(() => {
        const initial = this.initial()
        return initial === 'none' ? undefined : initial
    })

    protected readonly controls = [
        sliderControl('items', this.count, {min: 3, max: 8}),
        selectControl('value', this.initial, INITIAL),
        booleanControl('countBadge', this.countBadge),
        booleanControl('dotBadge', this.dotBadge),
        booleanControl('disabledItem', this.disabledItem),
    ]

    protected readonly items = computed<readonly MBottomNavItem[]>(() =>
        DEMO_ITEMS.slice(0, this.count()).map(({value, label, icon}, index) => ({
            value,
            label,
            icon,
            badge: this.badge(value),
            disabled: this.disabledItem() && index === 1,
        }))
    )

    protected readonly currentLabel = computed(
        () => DEMO_ITEMS.find((item) => item.value === this.value())?.label ?? 'Nothing current'
    )

    protected readonly code = computed(() => {
        const lines = DEMO_ITEMS.slice(0, this.count()).map((item, index) => {
            const parts = [`value: '${item.value}'`, `label: '${item.label}'`, `icon: ${item.iconName}`]
            const badge = this.badge(item.value)
            if (badge !== undefined) parts.push(`badge: ${badge}`)
            if (this.disabledItem() && index === 1) parts.push('disabled: true')
            return `    {${parts.join(', ')}},`
        })
        const initial = this.initial()
        const value = initial === 'none' ? 'signal<string | undefined>(undefined)' : `signal('${initial}')`
        return [
            'readonly items: MBottomNavItem[] = [',
            ...lines,
            ']',
            `readonly section = ${value}`,
            '',
            '<nav mBottomNav hiddenAbove="md" [items]="items" [(value)]="section"></nav>',
        ].join('\n')
    })

    protected readonly usageCode = [
        "import {MBottomNav} from '@banzamel/mineralui-angular/layout/bottom-nav'",
        "import type {MBottomNavItem} from '@banzamel/mineralui-angular/layout/bottom-nav'",
        '',
        '@Component({',
        '    imports: [MAppShell, MBody, MBottomNav],',
        '    template: `',
        '        <m-app-shell>',
        '            <m-body>…</m-body>',
        '            <nav mBottomNav hiddenAbove="md" [items]="items" [(value)]="section"></nav>',
        '        </m-app-shell>',
        '    `,',
        '})',
        'export class App {',
        '    readonly items: MBottomNavItem[] = [',
        "        {value: 'home', label: 'Home', icon: mHomeIcon},",
        "        {value: 'search', label: 'Search', icon: mSearchIcon},",
        "        {value: 'alerts', label: 'Alerts', icon: mBellIcon, badge: 3, badgeLabel: '3 new alerts'},",
        "        {value: 'profile', label: 'Profile', icon: mUserIcon, badge: true, badgeColor: 'success'},",
        '    ]',
        "    readonly section = signal('home')",
        '}',
    ].join('\n')

    protected readonly placementCode = [
        '<m-app-shell>',
        '    <m-sidebar>…</m-sidebar>',
        '    <m-body>…</m-body>',
        '    <!-- Direct child, or <app-bottom-bar mAppShellBottomNav /> for your own wrapper -->',
        '    <nav mBottomNav hiddenAbove="md">',
        '        <ul>',
        '            <li>',
        '                <a mBottomNavLink routerLink="/" routerLinkActive #home="routerLinkActive" [active]="home.isActive">',
        '                    <m-icon mStart [icon]="homeIcon" />Home',
        '                </a>',
        '            </li>',
        '        </ul>',
        '    </nav>',
        '</m-app-shell>',
    ].join('\n')

    private badge(value: string): number | true | undefined {
        if (value === 'alerts' && this.countBadge()) return 3
        if (value === 'profile' && this.dotBadge()) return true
        return undefined
    }
}
