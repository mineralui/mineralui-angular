import {ChangeDetectionStrategy, Component} from '@angular/core'
import {MQrCode} from '@banzamel/mineralui-angular/display/qr-code'
import type {MQrCodeErrorCorrection} from '@banzamel/mineralui-angular/display/qr-code'
import {MInline} from '@banzamel/mineralui-angular/layout/inline'
import {MStack} from '@banzamel/mineralui-angular/layout/stack'
import {MText} from '@banzamel/mineralui-angular/typography/text'

@Component({
    selector: 'app-qr-code-error-correction',
    imports: [MInline, MQrCode, MStack, MText],
    template: `
        <m-inline align="start" spacing="lg">
            @for (level of levels; track level) {
                <m-stack align="center" spacing="xs">
                    <m-qr-code value="https://mineralui.io/docs/qr-code" [errorCorrection]="level" [size]="120" />
                    <span mText size="sm" tone="muted">{{ level }}</span>
                </m-stack>
            }
        </m-inline>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class QrCodeErrorCorrectionExample {
    protected readonly levels: readonly MQrCodeErrorCorrection[] = ['L', 'M', 'Q', 'H']
}
