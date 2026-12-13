import {ChangeDetectionStrategy, Component, signal} from '@angular/core'
import {MSegmented} from '@banzamel/mineralui-angular/controls/segmented'
import type {MSegmentedItem} from '@banzamel/mineralui-angular/controls/segmented'
import {MToggle} from '@banzamel/mineralui-angular/controls/toggle'
import {MQrScanner} from '@banzamel/mineralui-angular/display/qr-scanner'
import type {MQrScannerFacingMode} from '@banzamel/mineralui-angular/display/qr-scanner'
import {MInline} from '@banzamel/mineralui-angular/layout/inline'
import {MStack} from '@banzamel/mineralui-angular/layout/stack'

@Component({
    selector: 'app-qr-scanner-facing-mode',
    imports: [MInline, MQrScanner, MSegmented, MStack, MToggle],
    template: `
        <m-stack class="app-qr-scanner-frame" align="start">
            <m-inline spacing="md" align="center">
                <m-toggle [(checked)]="active">Camera</m-toggle>
                <m-segmented
                    ariaLabel="Camera side"
                    size="sm"
                    [items]="cameras"
                    [value]="facingMode()"
                    (valueChange)="facingMode.set($event === 'environment' ? 'environment' : 'user')"
                />
            </m-inline>
            <m-qr-scanner [(active)]="active" [facingMode]="facingMode()" [viewfinder]="false" />
        </m-stack>
    `,
    styles: `
        .app-qr-scanner-frame {
            max-width: 320px;
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class QrScannerFacingModeExample {
    protected readonly active = signal(false)
    // A selfie preview, e.g. a kiosk where people hold their ticket up to the screen.
    protected readonly facingMode = signal<MQrScannerFacingMode>('user')
    protected readonly cameras: readonly MSegmentedItem[] = [
        {value: 'environment', label: 'Back'},
        {value: 'user', label: 'Front'},
    ]
}
