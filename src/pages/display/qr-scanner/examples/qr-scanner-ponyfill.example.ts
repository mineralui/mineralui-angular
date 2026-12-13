import {ChangeDetectionStrategy, Component, signal} from '@angular/core'
import {MButton} from '@banzamel/mineralui-angular/controls/button'
import {MQrScanner} from '@banzamel/mineralui-angular/display/qr-scanner'
import type {MQrDetector, MQrDetectorLoader} from '@banzamel/mineralui-angular/display/qr-scanner'
import {MStack} from '@banzamel/mineralui-angular/layout/stack'
import {MText} from '@banzamel/mineralui-angular/typography/text'

/**
 * The `barcode-detector` ponyfill (ZXing compiled to WebAssembly) reads QR codes in every browser, Safari and Firefox
 * included. The scanner calls the loader in the browser only, when the camera starts, so the ponyfill stays out of
 * the server render and of the main bundle. The .wasm file comes from a CDN by default — see `prepareZXingModule` in
 * the package README to serve it yourself.
 */
const loadDetector: MQrDetectorLoader = async () => {
    const {BarcodeDetector} = await import('barcode-detector/ponyfill')
    const detector: MQrDetector = new BarcodeDetector({formats: ['qr_code']})
    return detector
}

@Component({
    selector: 'app-qr-scanner-ponyfill',
    imports: [MButton, MQrScanner, MStack, MText],
    template: `
        <m-stack class="app-qr-scanner-frame" align="start">
            <m-qr-scanner
                [(active)]="active"
                [detector]="detector"
                (detected)="values.update((v) => [$event.value, ...v])"
            />
            <button mButton type="button" size="sm" variant="outlined" (click)="active.set(!active())">
                {{ active() ? 'Stop camera' : 'Start camera' }}
            </button>
            @for (value of values(); track $index) {
                <p mText size="sm">{{ value }}</p>
            } @empty {
                <p mText size="sm" tone="muted">Every new code lands here — the same code is reported once.</p>
            }
        </m-stack>
    `,
    styles: `
        .app-qr-scanner-frame {
            max-width: 320px;
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class QrScannerPonyfillExample {
    protected readonly detector = loadDetector
    protected readonly active = signal(false)
    protected readonly values = signal<readonly string[]>([])
}
