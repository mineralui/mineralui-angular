import {ChangeDetectionStrategy, Component, signal} from '@angular/core'
import {MButton} from '@banzamel/mineralui-angular/controls/button'
import {MInline} from '@banzamel/mineralui-angular/layout/inline'
import {MTooltip} from '@banzamel/mineralui-angular/overlays/tooltip'
import {MText} from '@banzamel/mineralui-angular/typography/text'

@Component({
    selector: 'app-button-focusable-disabled',
    imports: [MButton, MInline, MText, MTooltip],
    template: `
        <m-inline>
            <!-- Natively disabled: skipped by Tab, its tooltip never shows from the keyboard. -->
            <button mButton disabled>Disabled</button>
            <!-- aria-disabled, still in the Tab order: the tooltip explains why. -->
            <button
                mButton
                disabled
                focusableWhenDisabled
                [mTooltip]="'Fill in the required fields first'"
                tooltipTouch
                (click)="clicks.set(clicks() + 1)"
            >
                Publish
            </button>
            <span mText size="sm" tone="muted">Clicks: {{ clicks() }}</span>
        </m-inline>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ButtonFocusableDisabledExample {
    protected readonly clicks = signal(0)
}
