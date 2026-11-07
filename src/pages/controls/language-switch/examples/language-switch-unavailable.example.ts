import {ChangeDetectionStrategy, Component, signal} from '@angular/core'
import {MLanguageSwitch} from '@banzamel/mineralui-angular/controls/language-switch'
import {MStack} from '@banzamel/mineralui-angular/layout/stack'
import {MText} from '@banzamel/mineralui-angular/typography/text'

@Component({
    selector: 'app-language-switch-unavailable',
    imports: [MLanguageSwitch, MStack, MText],
    template: `
        <m-stack align="start">
            <!-- English is listed but cannot be chosen yet: the button opens a menu even with two languages. -->
            <m-language-switch
                variant="button"
                unavailableText="Coming soon"
                [options]="['pl', 'en']"
                [disabledLocales]="['en']"
                [(value)]="menuLanguage"
            />
            <m-language-switch
                unavailableText="Coming soon"
                [options]="['pl', 'en', 'de']"
                [disabledLocales]="['en']"
                [(value)]="segmentLanguage"
            />
            <p mText size="sm" tone="muted">Button: {{ menuLanguage() }} · Segment: {{ segmentLanguage() }}</p>
        </m-stack>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LanguageSwitchUnavailableExample {
    protected readonly menuLanguage = signal<string | undefined>('pl')
    protected readonly segmentLanguage = signal<string | undefined>('pl')
}
