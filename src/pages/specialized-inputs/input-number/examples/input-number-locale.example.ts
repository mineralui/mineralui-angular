import {ChangeDetectionStrategy, Component, signal} from '@angular/core'
import {MInputNumber} from '@banzamel/mineralui-angular/inputs/input-number'
import {MInline} from '@banzamel/mineralui-angular/layout/inline'
import {MStack} from '@banzamel/mineralui-angular/layout/stack'
import {MText} from '@banzamel/mineralui-angular/typography/text'

@Component({
    selector: 'app-input-number-locale',
    imports: [MInline, MInputNumber, MStack, MText],
    template: `
        <m-stack align="start">
            <!-- Both fields share one number: the separator is only how it is shown. -->
            <m-inline align="start">
                <m-input-number label="Width (pl)" locale="pl" [step]="0.5" [precision]="1" [(value)]="width" />
                <m-input-number label="Width (en-US)" locale="en-US" [step]="0.5" [precision]="1" [(value)]="width" />
            </m-inline>
            <p mText size="sm" tone="muted">Value: {{ width() }}</p>
        </m-stack>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InputNumberLocaleExample {
    protected readonly width = signal<number | null>(280.5)
}
