import {ChangeDetectionStrategy, Component} from '@angular/core'
import {MQrCode, qrByteLimit} from '@banzamel/mineralui-angular/display/qr-code'
import type {MQrCodeErrorCorrection} from '@banzamel/mineralui-angular/display/qr-code'
import {MInline} from '@banzamel/mineralui-angular/layout/inline'
import {MStack} from '@banzamel/mineralui-angular/layout/stack'
import {MText} from '@banzamel/mineralui-angular/typography/text'

// 50 bytes: between the limits of every level, so L / M / Q / H need versions 3 / 4 / 5 / 6.
const VALUE = 'https://mineralui.io/docs/qr-code#error-correction'

// The smallest version whose byte-mode capacity at the level fits the value — what MQrCode picks.
function versionFor(level: MQrCodeErrorCorrection): number {
    const bytes = new TextEncoder().encode(VALUE).length
    let version = 1
    while (version < 40 && qrByteLimit(version, level) < bytes) version += 1
    return version
}

@Component({
    selector: 'app-qr-code-error-correction',
    imports: [MInline, MQrCode, MStack, MText],
    template: `
        <m-inline align="start" spacing="lg">
            @for (level of levels; track level.level) {
                <m-stack align="center" spacing="xs">
                    <m-qr-code [value]="value" [errorCorrection]="level.level" [size]="120" />
                    <span mText size="sm" tone="muted">{{ level.level }} · version {{ level.version }}</span>
                </m-stack>
            }
        </m-inline>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class QrCodeErrorCorrectionExample {
    protected readonly value = VALUE
    protected readonly levels = (['L', 'M', 'Q', 'H'] as const).map((level) => ({level, version: versionFor(level)}))
}
