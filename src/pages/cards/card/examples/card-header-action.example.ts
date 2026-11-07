import {ChangeDetectionStrategy, Component} from '@angular/core'
import {MCard, MCardBody, MCardHeader, MCardHeaderAction} from '@banzamel/mineralui-angular/cards/card'
import {MButton} from '@banzamel/mineralui-angular/controls/button'
import {MHeading} from '@banzamel/mineralui-angular/typography/heading'
import {MText} from '@banzamel/mineralui-angular/typography/text'

@Component({
    selector: 'app-card-header-action',
    imports: [MButton, MCard, MCardBody, MCardHeader, MCardHeaderAction, MHeading, MText],
    template: `
        <m-card>
            <!-- [mCardHeaderAction] turns the header into a row: content left, the action right. -->
            <m-card-header>
                <h3 mHeading>Team</h3>
                <p mText size="sm" tone="muted">6 members</p>
                <button mButton mCardHeaderAction variant="ghost" size="sm">Invite</button>
            </m-card-header>
            <m-card-body>
                <p mText>Without the slot the header stays a plain block, as before.</p>
            </m-card-body>
        </m-card>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CardHeaderActionExample {}
