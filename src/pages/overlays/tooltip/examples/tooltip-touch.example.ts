import {ChangeDetectionStrategy, Component} from '@angular/core'
import {MButton} from '@banzamel/mineralui-angular/controls/button'
import {MInline} from '@banzamel/mineralui-angular/layout/inline'
import {MTooltip} from '@banzamel/mineralui-angular/overlays/tooltip'
import {MText} from '@banzamel/mineralui-angular/typography/text'

@Component({
    selector: 'app-tooltip-touch',
    imports: [MButton, MInline, MText, MTooltip],
    template: `
        <m-inline>
            <!-- A tap toggles the bubble; a tap elsewhere, Escape or scrolling closes it. -->
            <button mButton variant="outlined" [mTooltip]="'Saves your changes as a draft'" tooltipTouch>Tap me</button>
            <!-- Not focusable by itself: tabindex="0" lets keyboard users reach the same hint. -->
            <span mText tabindex="0" [mTooltip]="'Net amount after the 5% fee'" tooltipTouch>Net: 114g</span>
            <!-- A disabled button that explains itself: focusableWhenDisabled keeps it in the Tab order. -->
            <button
                mButton
                disabled
                focusableWhenDisabled
                [mTooltip]="'Fill in the required fields first'"
                tooltipTouch
            >
                Publish
            </button>
        </m-inline>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TooltipTouchExample {}
