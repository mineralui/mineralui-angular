import {ChangeDetectionStrategy, Component, inject} from '@angular/core'
import {MLanguageSwitch} from '@banzamel/mineralui-angular/controls/language-switch'
import {MI18nService, MTranslatePipe} from '@banzamel/mineralui-angular/i18n'
import {MInline} from '@banzamel/mineralui-angular/layout/inline'
import {MStack} from '@banzamel/mineralui-angular/layout/stack'
import {MCode} from '@banzamel/mineralui-angular/typography/code'
import {MText} from '@banzamel/mineralui-angular/typography/text'

// The app registers provideMineralI18n({locales: {pl, en, de}}): without [value] the switches list
// availableLocales() and a choice calls setLocale().
@Component({
    selector: 'app-language-switch-service',
    imports: [MCode, MInline, MLanguageSwitch, MStack, MText, MTranslatePipe],
    template: `
        <m-stack>
            <m-inline align="center">
                <m-language-switch />
                <m-language-switch variant="button" />
            </m-inline>
            <p mText weight="semibold">{{ 'greeting' | mT }}</p>
            <p mText size="sm" tone="muted">
                locale: <code mCode>{{ i18n.locale() }}</code> · availableLocales:
                <code mCode>{{ i18n.availableLocales().join(', ') }}</code>
            </p>
        </m-stack>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LanguageSwitchServiceExample {
    protected readonly i18n = inject(MI18nService)
}
