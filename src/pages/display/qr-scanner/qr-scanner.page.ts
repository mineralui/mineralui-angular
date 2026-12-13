import {ChangeDetectionStrategy, Component} from '@angular/core'
import qrScannerBasic from '@generated/examples/display/qr-scanner/qr-scanner-basic'
import qrScannerFacingMode from '@generated/examples/display/qr-scanner/qr-scanner-facing-mode'
import qrScannerPonyfill from '@generated/examples/display/qr-scanner/qr-scanner-ponyfill'
import qrScannerStatus from '@generated/examples/display/qr-scanner/qr-scanner-status'
import {DocArticle, DocSection} from '@kit/doc-article/doc-article'
import {DocProNotice} from '@kit/doc-pro-notice/doc-pro-notice'
import {DocPreview} from '@kit/doc-preview/doc-preview'
import {DocPropsTable} from '@kit/doc-props-table/doc-props-table'

@Component({
    selector: 'doc-qr-scanner-page',
    imports: [DocArticle, DocProNotice, DocSection, DocPreview, DocPropsTable],
    template: `
        <doc-article
            title="MQrScanner"
            description="Camera preview that reads QR codes — a decoder adapter, no runtime dependency."
        >
            <doc-pro-notice
                [components]="['MQrScanner']"
                reason="QR scanning is a paid display feature of MineralUI Pro."
            />

            <doc-section
                title="Basic"
                description="(detected) emits the value, the format and the time of every new code; the scanner keeps scanning after a read. The same value is reported again only after it has been out of view for repeatDelay (1500 ms), so a code held in front of the camera fires once. [(active)] turns the camera on and off — the examples start with it off, so the page does not ask for the camera on load. Without a decoder the scanner uses the native BarcodeDetector, which Chrome has on Android and macOS but not on Windows or Linux, and Safari and Firefox not at all — there it shows 'unsupported'."
            >
                <doc-preview [example]="examples.basic" />
            </doc-section>

            <doc-section
                title="Decoder adapter (ponyfill)"
                description="[detector] takes any object with BarcodeDetector's detect(), or a loader returning one — here the barcode-detector ponyfill (ZXing in WebAssembly, MIT), imported on demand. The scanner calls the loader once, in the browser, when the camera first starts, so the ponyfill stays out of the server render and of the main bundle. Its .wasm module is hosted with the docs (prepareZXingModule with a local locateFile), so nothing is fetched from a CDN. provideMQrScanner({detector}) sets the decoder for the whole app; the input wins. MineralUI itself has no decoder dependency."
            >
                <doc-preview [example]="examples.ponyfill" />
            </doc-section>

            <doc-section
                title="Own status content"
                description="Each status — idle, starting, scanning, denied, no-camera, unsupported, error — has a built-in icon, text (mineralui.qrScanner.*) and, after a failure, a 'Try again' button. <ng-template mQrScannerStatus> replaces them; its context has the status, the built-in message and retry(). The status is also public: status() on a template reference and (statusChange)."
            >
                <doc-preview [example]="examples.status" />
            </doc-section>

            <doc-section
                title="Camera side"
                description="facingMode asks for the back camera (environment, default) or the front one (user, shown mirrored). It is a preference: a laptop with only a webcam still opens it. Changing it restarts the camera. [viewfinder]='false' hides the aiming frame."
            >
                <doc-preview [example]="examples.facingMode" />
            </doc-section>

            <doc-section
                title="Camera lifecycle"
                description="The camera starts after the first render — never on the server, so the page prerenders without one. Every camera track stops when active turns false, when the tab is hidden (it resumes when the tab is visible again and active is still on) and when the scanner is destroyed. Decoding runs on animation frames outside change detection, at most every scanInterval (200 ms). Errors of getUserMedia map to statuses: NotAllowedError → denied, NotFoundError / OverconstrainedError → no-camera, no mediaDevices (e.g. plain http) or no decoder → unsupported, anything else → error. The camera needs a secure context (https or localhost)."
            />

            <doc-section
                title="Accessibility"
                description="The scanner is a named group (label, mineralui.qrScanner.label 'QR code scanner'); the video is hidden from screen readers. The status text lives in a polite live region, so starting, a refused permission (with the instruction to allow the camera) or a missing camera is announced. Read values are not announced — announce what your flow does with them."
            />

            <doc-section
                title="Differences from MineralUI for React"
                description="MineralUI for React has no QR scanner — MQrScanner is Angular first."
            />

            <doc-section title="MQrScanner API">
                <doc-props-table api="MQrScanner" />
            </doc-section>
        </doc-article>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class QrScannerPage {
    protected readonly examples = {
        basic: qrScannerBasic,
        ponyfill: qrScannerPonyfill,
        status: qrScannerStatus,
        facingMode: qrScannerFacingMode,
    }
}
