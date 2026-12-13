import {ChangeDetectionStrategy, Component, signal} from '@angular/core'
import {MButton} from '@banzamel/mineralui-angular/controls/button'
import {MQrScanner, MQrScannerStatusDef} from '@banzamel/mineralui-angular/display/qr-scanner'
import {MStack} from '@banzamel/mineralui-angular/layout/stack'
import {MText} from '@banzamel/mineralui-angular/typography/text'

@Component({
    selector: 'app-qr-scanner-status',
    imports: [MButton, MQrScanner, MQrScannerStatusDef, MStack, MText],
    template: `
        <m-stack class="app-qr-scanner-frame" align="start">
            <m-qr-scanner [(active)]="active" #scanner>
                <ng-template mQrScannerStatus let-status let-message="message" let-retry="retry">
                    @switch (status) {
                        @case ('idle') {
                            <button mButton type="button" (click)="retry()">Scan a start card</button>
                        }
                        @case ('scanning') {
                            <p mText size="sm" tone="inherit">Hold the start card about 20 cm from the camera.</p>
                        }
                        @case ('denied') {
                            <p mText size="sm" tone="inherit">
                                The camera is blocked. Use the lock icon in the address bar to allow it, or type the
                                start number instead.
                            </p>
                            <button mButton type="button" size="sm" (click)="retry()">I allowed it</button>
                        }
                        @case ('unsupported') {
                            <p mText size="sm" tone="inherit">
                                Scanning is not available here — type the start number.
                            </p>
                        }
                        @default {
                            <p mText size="sm" tone="inherit">{{ message }}</p>
                        }
                    }
                </ng-template>
            </m-qr-scanner>
            <p mText size="sm" tone="muted">status(): {{ scanner.status() }}</p>
        </m-stack>
    `,
    styles: `
        .app-qr-scanner-frame {
            max-width: 320px;
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class QrScannerStatusExample {
    protected readonly active = signal(false)
}
