import {ChangeDetectionStrategy, Component, computed, signal} from '@angular/core'
import {MQrCode} from '@banzamel/mineralui-angular/display/qr-code'
import type {MQrCodeErrorCorrection, MQrCodeStatus} from '@banzamel/mineralui-angular/display/qr-code'
import {MInput} from '@banzamel/mineralui-angular/inputs/input'
import {MStack} from '@banzamel/mineralui-angular/layout/stack'
import qrCodeErrorCorrection from '@generated/examples/display/qr-code/qr-code-error-correction'
import qrCodeLongValue from '@generated/examples/display/qr-code/qr-code-long-value'
import qrCodePairing from '@generated/examples/display/qr-code/qr-code-pairing'
import {DocArticle, DocSection} from '@kit/doc-article/doc-article'
import {DocProNotice} from '@kit/doc-pro-notice/doc-pro-notice'
import {DocPlayground} from '@kit/doc-playground/doc-playground'
import {selectControl, sliderControl} from '@kit/doc-playground/playground-controls'
import {DocPreview} from '@kit/doc-preview/doc-preview'
import {DocPropsTable} from '@kit/doc-props-table/doc-props-table'

const THEMES = {
    default: {fg: '#111827', bg: '#ffffff'},
    brand: {fg: '#0f172a', bg: '#eff6ff'},
    contrast: {fg: '#f8fafc', bg: '#0f172a'},
} as const
type Theme = keyof typeof THEMES
const THEME_NAMES: readonly Theme[] = ['default', 'brand', 'contrast']
const STATUSES: readonly MQrCodeStatus[] = ['idle', 'loading', 'success', 'error']
const LEVELS: readonly MQrCodeErrorCorrection[] = ['L', 'M', 'Q', 'H']

@Component({
    selector: 'doc-qr-code-page',
    imports: [DocArticle, DocProNotice, DocSection, DocPlayground, DocPreview, DocPropsTable, MInput, MQrCode, MStack],
    template: `
        <doc-article
            title="MQrCode"
            description="Local SVG QR code generator for links, onboarding steps and share actions."
        >
            <doc-pro-notice
                [components]="['MQrCode']"
                reason="QR generation is a paid display feature of MineralUI Pro."
            />

            <doc-section
                title="Playground"
                description="Type a value — the code grows from version 1 (21 × 21 modules) up to version 40 (177 × 177) as it gets longer, and grows faster at a higher errorCorrection."
            >
                <doc-playground [controls]="controls" [code]="code()">
                    <m-stack class="doc-qr-code-stage" align="start">
                        <m-input
                            label="QR value"
                            placeholder="https://example.com"
                            clearable
                            fullWidth
                            [(value)]="value"
                        />
                        <m-qr-code
                            [value]="value()"
                            [size]="size()"
                            [padding]="padding()"
                            [errorCorrection]="errorCorrection()"
                            [fg]="colors().fg"
                            [bg]="colors().bg"
                            [status]="status()"
                        />
                    </m-stack>
                </doc-playground>
            </doc-section>

            <doc-section
                title="Error correction"
                description="errorCorrection sets how much of the code can be damaged or covered and still read: L ~7 % (default), M ~15 %, Q ~25 %, H ~30 %. A higher level stores more correction data, so the same value needs a denser code — pick H for printed codes that may get scratched."
            >
                <doc-preview [example]="examples.errorCorrection" />
            </doc-section>

            <doc-section
                title="Long values"
                description="Versions 1–40 hold up to 2953 UTF-8 bytes at L and 1273 at H. qrByteLimit(version, level) from the same entry point returns the byte-mode capacity of a version — qrByteLimit(40, level) is the longest value MQrCode renders, so a form can validate the length before rendering."
            >
                <doc-preview [example]="examples.longValue" />
            </doc-section>

            <doc-section
                title="Status overlay"
                description="status dims the code and shows a spinner, a check or an error mark in the middle — for a pairing or sign-in flow that waits for the phone. The state is announced through a polite live region (statusLabel or mineralui.qrCode.status, 'QR code loading')."
            >
                <doc-preview [example]="examples.pairing" />
            </doc-section>

            <doc-section
                title="Rendering"
                description="The code is encoded locally (byte mode, the smallest version that fits, versions 1–40) and drawn as a single SVG path, so the server renders it into prerendered pages. A value longer than qrByteLimit(40, errorCorrection) renders nothing and logs a warning in development."
            />

            <doc-section
                title="Differences from MineralUI for React"
                description="At error correction L and versions 1–5 the encoder matches the React output module for module; React stops there (106 bytes). New in Angular: errorCorrection, versions 6–40 (checked against the segno reference encoder), qrByteLimit and label for the image name. The modules are one <path> instead of a <rect> each; the status indicator is an m-badge instead of a disabled MButton, and the status text lives in a role=status region."
            />

            <doc-section title="MQrCode API">
                <doc-props-table api="MQrCode" />
            </doc-section>
        </doc-article>
    `,
    styles: `
        .doc-qr-code-stage {
            width: 100%;
            max-width: 360px;
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class QrCodePage {
    protected readonly examples = {
        errorCorrection: qrCodeErrorCorrection,
        longValue: qrCodeLongValue,
        pairing: qrCodePairing,
    }

    protected readonly value = signal('https://mineralui.io/docs')
    protected readonly size = signal(144)
    protected readonly padding = signal(4)
    protected readonly errorCorrection = signal<MQrCodeErrorCorrection>('L')
    protected readonly theme = signal<Theme>('default')
    protected readonly status = signal<MQrCodeStatus>('idle')
    protected readonly controls = [
        sliderControl('size', this.size, {min: 88, max: 240, step: 8}),
        sliderControl('padding', this.padding, {min: 2, max: 8}),
        selectControl('errorCorrection', this.errorCorrection, LEVELS),
        selectControl('theme', this.theme, THEME_NAMES),
        selectControl('status', this.status, STATUSES),
    ]

    protected readonly colors = computed(() => THEMES[this.theme()])

    protected readonly code = computed(() => {
        const {fg, bg} = this.colors()
        const attrs = [
            `value="${this.value()}"`,
            this.size() !== 144 && `[size]="${this.size()}"`,
            this.padding() !== 4 && `[padding]="${this.padding()}"`,
            this.errorCorrection() !== 'L' && `errorCorrection="${this.errorCorrection()}"`,
            this.theme() !== 'default' && `fg="${fg}" bg="${bg}"`,
            this.status() !== 'idle' && `status="${this.status()}"`,
        ].filter((attr) => typeof attr === 'string')
        return `<m-qr-code ${attrs.join(' ')} />`
    })
}
