import {ChangeDetectionStrategy, Component, computed, inject, signal} from '@angular/core'
import {MButton} from '@banzamel/mineralui-angular/controls/button'
import {MButtonGroup} from '@banzamel/mineralui-angular/controls/button-group'
import {MI18nService, MTranslatePipe} from '@banzamel/mineralui-angular/i18n'
import {MStack} from '@banzamel/mineralui-angular/layout/stack'
import {MText} from '@banzamel/mineralui-angular/typography/text'

@Component({
    selector: 'app-interpolation',
    imports: [MButton, MButtonGroup, MStack, MText, MTranslatePipe],
    template: `
        <m-stack spacing="sm" align="start">
            <!-- availableLocales(): the keys of \`locales\`, in declaration order. -->
            <m-button-group variant="outlined" color="neutral" size="sm" aria-label="Language">
                @for (locale of i18n.availableLocales(); track locale) {
                    <button
                        mButton
                        [active]="i18n.locale() === locale"
                        [attr.aria-pressed]="i18n.locale() === locale"
                        (click)="i18n.setLocale(locale)"
                    >
                        {{ locale.toUpperCase() }}
                    </button>
                }
            </m-button-group>
            <p mText>{{ 'welcome' | mT: {name: 'Ada', count: count()} }}</p>
            <p mText>{{ 'missing.key' | mT: 'Fallback for {name}' : {name: 'Ada'} }}</p>
            <p mText>{{ summary() }}</p>
            <button mButton size="sm" variant="outlined" (click)="count.update((value) => value + 1)">
                New message
            </button>
        </m-stack>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InterpolationExample {
    protected readonly i18n = inject(MI18nService)
    protected readonly count = signal(3)

    // t() reads signals: computed() follows both the locale and the count.
    protected readonly summary = computed(() => this.i18n.t('welcome', {name: 'Bo', count: this.count()}))
}
