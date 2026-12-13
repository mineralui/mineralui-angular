import {ChangeDetectionStrategy, Component} from '@angular/core'
import {MQrCode, qrByteLimit} from '@banzamel/mineralui-angular/display/qr-code'
import {MInline} from '@banzamel/mineralui-angular/layout/inline'
import {MStack} from '@banzamel/mineralui-angular/layout/stack'
import {MText} from '@banzamel/mineralui-angular/typography/text'

// A vCard of 357 UTF-8 bytes — version 14 (73 × 73 modules) at error correction M.
const CONTACT = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    'N:Kowalska;Anna;;;',
    'FN:Anna Kowalska',
    'ORG:MineralUI',
    'TITLE:Product designer',
    'TEL;TYPE=WORK,VOICE:+48 22 123 45 67',
    'EMAIL;TYPE=WORK:anna.kowalska@example.com',
    'URL:https://mineralui.io/team/anna-kowalska',
    'ADR;TYPE=WORK:;;ul. Przykładowa 12;Warszawa;;00-001;Polska',
    'NOTE:Scan to save the contact. Office hours Mon–Fri 9:00–17:00.',
    'END:VCARD',
].join('\n')

@Component({
    selector: 'app-qr-code-long-value',
    imports: [MInline, MQrCode, MStack, MText],
    template: `
        <m-inline align="start" spacing="lg">
            <m-qr-code [value]="contact" errorCorrection="M" [size]="240" label="Contact card of Anna Kowalska" />
            <m-stack align="start" spacing="xs">
                <p mText>{{ bytes }} of {{ limit }} bytes ({{ fits ? 'fits' : 'too long' }} at M)</p>
                <p mText size="sm" tone="muted">Checked before render with qrByteLimit(40, 'M').</p>
            </m-stack>
        </m-inline>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class QrCodeLongValueExample {
    protected readonly contact = CONTACT
    protected readonly bytes = new TextEncoder().encode(CONTACT).length
    protected readonly limit = qrByteLimit(40, 'M')
    protected readonly fits = this.bytes <= this.limit
}
