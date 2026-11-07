import {ChangeDetectionStrategy, Component, signal} from '@angular/core'
import {MLanguageSwitch} from '@banzamel/mineralui-angular/controls/language-switch'
import {mFlagUsIconV2} from '@banzamel/mineralui-angular/icons/v2'
import {MInline} from '@banzamel/mineralui-angular/layout/inline'

@Component({
    selector: 'app-language-switch-flags',
    imports: [MInline, MLanguageSwitch],
    template: `
        <m-inline align="center">
            <!-- English with the US flag; the other languages keep the built-in one. -->
            <m-language-switch [options]="languages" [flags]="{en: usFlag}" [(value)]="locale" />
            <!-- Codes only / flag only (the button is still named "Change language (current: …)"). -->
            <m-language-switch [options]="languages" [showFlag]="false" [(value)]="locale" />
            <m-language-switch variant="button" [options]="languages" [showCode]="false" [(value)]="locale" />
        </m-inline>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LanguageSwitchFlagsExample {
    protected readonly usFlag = mFlagUsIconV2
    protected readonly languages = ['pl', 'en']
    protected readonly locale = signal<string | undefined>('en')
}
