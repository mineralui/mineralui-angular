import {
    ChangeDetectionStrategy,
    Component,
    computed,
    createEnvironmentInjector,
    DestroyRef,
    EnvironmentInjector,
    inject,
    signal,
} from '@angular/core'
import {MLanguageSwitch} from '@banzamel/mineralui-angular/controls/language-switch'
import type {MLanguageSwitchSize, MLanguageSwitchVariant} from '@banzamel/mineralui-angular/controls/language-switch'
import {provideMineralI18n} from '@banzamel/mineralui-angular/i18n'
import type {MColor} from '@banzamel/mineralui-angular/theme'
import {MCode} from '@banzamel/mineralui-angular/typography/code'
import {MText} from '@banzamel/mineralui-angular/typography/text'
import languageSwitchControlled from '@generated/examples/controls/language-switch/language-switch-controlled'
import languageSwitchFlags from '@generated/examples/controls/language-switch/language-switch-flags'
import languageSwitchService from '@generated/examples/controls/language-switch/language-switch-service'
import languageSwitchSidebar from '@generated/examples/controls/language-switch/language-switch-sidebar'
import languageSwitchUnavailable from '@generated/examples/controls/language-switch/language-switch-unavailable'
import {DocArticle, DocSection} from '@kit/doc-article/doc-article'
import {DocPlayground} from '@kit/doc-playground/doc-playground'
import {booleanControl, selectControl} from '@kit/doc-playground/playground-controls'
import {DocPreview} from '@kit/doc-preview/doc-preview'
import {DocProNotice} from '@kit/doc-pro-notice/doc-pro-notice'
import {DocPropsTable} from '@kit/doc-props-table/doc-props-table'

const VARIANTS: readonly MLanguageSwitchVariant[] = ['segment', 'button']
const SIZES: readonly MLanguageSwitchSize[] = ['xs', 'sm', 'md', 'lg', 'xl', 'sidebar']
const COLORS: readonly MColor[] = ['primary', 'neutral', 'success', 'error', 'warning', 'info', 'light', 'dark', 'news']
const LANGUAGE_SETS = {
    '2': ['pl', 'en'],
    '3': ['pl', 'en', 'de'],
    '4': ['pl', 'en-US', 'uk', 'fr'],
} as const satisfies Record<string, readonly string[]>
type LanguageCount = keyof typeof LANGUAGE_SETS
const LANGUAGE_COUNTS: readonly LanguageCount[] = ['2', '3', '4']

// The demo locales. `mineralui.languageSwitch.*` translates the switch's accessible names.
const DEMO_LOCALES = {
    pl: {
        greeting: 'Dzień dobry!',
        mineralui: {languageSwitch: {label: 'Język', change: 'Zmień język (obecny: {language})'}},
    },
    en: {greeting: 'Good morning!', mineralui: {languageSwitch: {label: 'Language'}}},
    de: {
        greeting: 'Guten Morgen!',
        mineralui: {languageSwitch: {label: 'Sprache', change: 'Sprache ändern (aktuell: {language})'}},
    },
}

@Component({
    selector: 'doc-language-switch-page',
    imports: [
        DocArticle,
        DocSection,
        DocPlayground,
        DocPreview,
        DocProNotice,
        DocPropsTable,
        MCode,
        MLanguageSwitch,
        MText,
    ],
    template: `
        <doc-article
            title="MLanguageSwitch"
            description="Interface language picker with flags and short codes: a segmented radio group, or one flag button that switches to the other language or opens a menu. Works with MI18nService out of the box or fully controlled."
        >
            <doc-pro-notice
                [components]="['MLanguageSwitch']"
                reason="The switch ships with the built-in V2 flag scenes (icons/v2), which are part of MineralUI Pro."
            />

            <doc-section
                title="Playground"
                description="Controlled preview — switch the variant and the number of languages. With more than two languages the button opens a menu."
            >
                <doc-playground [controls]="controls" [code]="code()">
                    <m-language-switch
                        [options]="languages()"
                        [(value)]="locale"
                        [variant]="variant()"
                        [size]="size()"
                        [color]="color()"
                        [showCode]="showCode()"
                        [showFlag]="showFlag()"
                    />
                    <p mText size="sm" tone="muted">
                        value: <code mCode>{{ locale() }}</code>
                    </p>
                </doc-playground>
            </doc-section>

            <doc-section
                title="With MI18nService"
                description="Without [value] the switch reads MI18nService: the options are availableLocales() (the keys of the provideMineralI18n() locales, in declaration order) and a choice calls setLocale() — the service updates <html lang>, the stored choice and every mT text. (valueChange) still fires, e.g. to save the choice on the server."
            >
                <doc-preview [example]="examples.languageSwitchService" [injector]="demoInjector" />
            </doc-section>

            <doc-section
                title="Controlled"
                description="With [(value)] the switch is fully controlled: it only writes the value and never touches the service. Pass options as locale keys or as MLanguageSwitchOption objects with your own label, code and flag."
            >
                <doc-preview [example]="examples.languageSwitchControlled" />
            </doc-section>

            <doc-section
                title="Flags"
                description='Each language gets a built-in V2 flag (m-icon fit="flag"): the region subtag first (en-US → US), then the language (en → GB, uk → UA, zh → CN, cs → CZ, ja → JP, sv → SE, nb / nn → NO, ko → KR, hi → IN, ga → IE), otherwise the code itself (pl, de, fr…). Built-in: pl us gb de fr ua es it cn cz sk jp ru ar br in ca mx nl se no kr tr au ch ie at pt. flags replaces the flag per locale key, option.flag per option; null hides it. showFlag and showCode pick what is visible — a language without a flag always shows its code. getMLanguageFlagName() / getMLanguageFlagIcon() expose the mapping.'
            >
                <doc-preview [example]="examples.languageSwitchFlags" />
            </doc-section>

            <doc-section
                title="In a sidebar rail"
                description='size="sidebar" turns the button into a square that matches MSidebar rows — flag on top, code below. It follows --mineral-sidebar-item-size (default 40px) and --mineral-sidebar-icon-size for the flag; the segment variant takes the row height.'
            >
                <doc-preview [example]="examples.languageSwitchSidebar" />
            </doc-section>

            <doc-section
                title="Unavailable languages"
                description="disabledLocales lists a language that is not ready yet (“English — coming soon”). In the button variant it forces the menu, even with two languages: the item is a disabled menuitemradio (aria-disabled; the arrow keys reach it, so a screen reader announces it, but Enter, Space and a click do nothing) with a second line, “Unavailable” (mineralui.languageSwitch.unavailable, overridden by unavailableText). In the segment variant the option is disabled but still reachable with the arrows, and the text is its tooltip and accessible description. Not in MineralUI for React."
            >
                <doc-preview [example]="examples.languageSwitchUnavailable" />
            </doc-section>

            <doc-section
                title="Accessibility and i18n"
                description="The segment variant is the m-segmented radio group: one tab stop, arrow keys move and select (mirrored in RTL), Home / End jump to the ends. The button is a WAI-ARIA menu button with menuitemradio items from three languages. Every visible code is part of the accessible name (WCAG 2.5.3 — “PL, Polski”, “PL, Change language (current: Polski)”, “Polski, PL”), and every language name is in its own language and marked with its lang, so a screen reader reads it with the right voice. Names come from mineralui.languageSwitch.label (the group, overridden by ariaLabel) and mineralui.languageSwitch.change ({language} is the current language). After the two-language button switches, a polite status message announces the new language (mineralui.languageSwitch.changed, “Language changed: {language}”, the name in its own lang). In MineralUI for React the names leave the code out, the language names follow the active locale and the switch is silent."
            />

            <doc-section title="MLanguageSwitch API">
                <doc-props-table api="MLanguageSwitch" />
            </doc-section>
        </doc-article>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LanguageSwitchPage {
    protected readonly examples = {
        languageSwitchService,
        languageSwitchControlled,
        languageSwitchFlags,
        languageSwitchSidebar,
        languageSwitchUnavailable,
    }

    protected readonly variant = signal<MLanguageSwitchVariant>('segment')
    protected readonly count = signal<LanguageCount>('2')
    protected readonly size = signal<MLanguageSwitchSize>('md')
    protected readonly color = signal<MColor>('primary')
    protected readonly showCode = signal(true)
    protected readonly showFlag = signal(true)
    protected readonly locale = signal<string | undefined>('pl')
    protected readonly languages = computed(() => LANGUAGE_SETS[this.count()])

    protected readonly controls = [
        selectControl('variant', this.variant, VARIANTS),
        selectControl('languages', this.count, LANGUAGE_COUNTS),
        selectControl('size', this.size, SIZES),
        selectControl('color', this.color, COLORS),
        booleanControl('showCode', this.showCode),
        booleanControl('showFlag', this.showFlag),
    ]

    protected readonly code = computed(() => {
        const options = this.languages()
            .map((locale) => `'${locale}'`)
            .join(', ')
        const attrs = [
            this.variant() !== 'segment' && `variant="${this.variant()}"`,
            this.size() !== 'md' && `size="${this.size()}"`,
            this.color() !== 'primary' && `color="${this.color()}"`,
            !this.showCode() && '[showCode]="false"',
            !this.showFlag() && '[showFlag]="false"',
        ].filter((attr) => typeof attr === 'string')
        return `<m-language-switch [options]="[${options}]" [(value)]="locale"${attrs.map((attr) => ` ${attr}`).join('')} />`
    })

    /** The service demo gets its own MI18nService (the docs themselves are English-only); it leaves <html lang> alone. */
    protected readonly demoInjector = createEnvironmentInjector(
        [provideMineralI18n({locales: DEMO_LOCALES, defaultLocale: 'pl', persist: false, setDocumentLang: false})],
        inject(EnvironmentInjector)
    )

    constructor() {
        inject(DestroyRef).onDestroy(() => this.demoInjector.destroy())
    }
}
