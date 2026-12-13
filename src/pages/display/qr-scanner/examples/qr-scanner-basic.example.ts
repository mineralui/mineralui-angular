import {ChangeDetectionStrategy, Component, signal} from '@angular/core'
import {MButton} from '@banzamel/mineralui-angular/controls/button'
import {MQrScanner} from '@banzamel/mineralui-angular/display/qr-scanner'
import type {MQrScannerResult} from '@banzamel/mineralui-angular/display/qr-scanner'
import {MStack} from '@banzamel/mineralui-angular/layout/stack'
import {MText} from '@banzamel/mineralui-angular/typography/text'

@Component({
    selector: 'app-qr-scanner-basic',
    imports: [MButton, MQrScanner, MStack, MText],
    template: `
        <m-stack class="app-qr-scanner-frame" align="start">
            <m-qr-scanner [(active)]="active" (detected)="last.set($event)" />
            <button mButton type="button" size="sm" variant="outlined" (click)="active.set(!active())">
                {{ active() ? 'Stop camera' : 'Start camera' }}
            </button>
            <p mText size="sm" tone="muted">
                @if (last(); as result) {
                    Read: <strong>{{ result.value }}</strong>
                } @else {
                    Nothing read yet.
                }
            </p>
        </m-stack>
    `,
    styles: `
        .app-qr-scanner-frame {
            max-width: 320px;
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class QrScannerBasicExample {
    // Off until the reader asks — a page should not open the camera on load.
    protected readonly active = signal(false)
    protected readonly last = signal<MQrScannerResult | null>(null)
}
