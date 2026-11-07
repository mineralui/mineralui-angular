import {ChangeDetectionStrategy, Component, signal} from '@angular/core'
import {MLanguageSwitch} from '@banzamel/mineralui-angular/controls/language-switch'
import type {MLanguageSwitchOption} from '@banzamel/mineralui-angular/controls/language-switch'
import {MInline} from '@banzamel/mineralui-angular/layout/inline'
import {MStack} from '@banzamel/mineralui-angular/layout/stack'
import {MCode} from '@banzamel/mineralui-angular/typography/code'
import {MText} from '@banzamel/mineralui-angular/typography/text'

// Controlled: [(value)] — MI18nService is left alone (the language of a post, a locale stored in the profile).
@Component({
    selector: 'app-language-switch-controlled',
    imports: [MCode, MInline, MLanguageSwitch, MStack, MText],
    template: `
        <m-stack>
            <m-inline align="center">
                <m-language-switch ariaLabel="Profile language" [options]="options" [(value)]="locale" />
                <m-language-switch variant="button" [options]="options" [(value)]="locale" />
            </m-inline>
            <p mText size="sm" tone="muted">
                value: <code mCode>{{ locale() }}</code>
            </p>
        </m-stack>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LanguageSwitchControlledExample {
    protected readonly locale = signal<string | undefined>('pl')
    // Locale keys or objects with your own label, code and flag (null: no flag, the code shows).
    protected readonly options: readonly (string | MLanguageSwitchOption)[] = [
        'pl',
        {value: 'en-US', label: 'English (US)'},
        {value: 'eo', label: 'Esperanto', code: 'EO', flag: null},
    ]
}
