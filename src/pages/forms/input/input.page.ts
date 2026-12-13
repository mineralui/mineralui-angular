import {ChangeDetectionStrategy, Component, computed, signal} from '@angular/core'
import {MIcon, mMailIcon, mSearchIcon} from '@banzamel/mineralui-angular/icons'
import {MInput} from '@banzamel/mineralui-angular/inputs/input'
import type {MInputVariant} from '@banzamel/mineralui-angular/inputs/input'
import type {MColor, MSize} from '@banzamel/mineralui-angular/theme'
import inputCombobox from '@generated/examples/forms/input/input-combobox'
import inputCopyable from '@generated/examples/forms/input/input-copyable'
import inputForm from '@generated/examples/forms/input/input-form'
import inputPlaceholder from '@generated/examples/forms/input/input-placeholder'
import inputSlots from '@generated/examples/forms/input/input-slots'
import {DocArticle, DocSection} from '@kit/doc-article/doc-article'
import {DocPlayground} from '@kit/doc-playground/doc-playground'
import {booleanControl, selectControl, sliderControl} from '@kit/doc-playground/playground-controls'
import {DocPreview} from '@kit/doc-preview/doc-preview'
import {DocPropsTable} from '@kit/doc-props-table/doc-props-table'
import {FIELD_TOKENS} from '@kit/doc-tokens-table/component-tokens'
import {DocTokensTable} from '@kit/doc-tokens-table/doc-tokens-table'

const VARIANTS: readonly MInputVariant[] = ['outlined', 'filled', 'underlined']
const SIZES: readonly MSize[] = ['xs', 'sm', 'md', 'lg', 'xl']
const COLORS: readonly MColor[] = ['primary', 'neutral', 'success', 'error', 'warning', 'info', 'light', 'dark', 'news']

@Component({
    selector: 'doc-input-page',
    imports: [DocArticle, DocSection, DocPlayground, DocPreview, DocPropsTable, DocTokensTable, MIcon, MInput],
    template: `
        <doc-article
            title="MInput"
            description="The foundation of MineralUI text inputs with variants, icons, helper text, loading, clear actions, state styling and Angular forms."
        >
            <doc-section title="Playground" description="Toggle inputs to preview every input combination.">
                <doc-playground [controls]="controls" [code]="code()">
                    <m-input
                        label="Email"
                        placeholder="Enter your email..."
                        [variant]="variant()"
                        [size]="size()"
                        [color]="color()"
                        [clearable]="clearable()"
                        [showCharCount]="showCharCount()"
                        [maxLength]="showCharCount() ? maxLength() : undefined"
                        [loading]="loading()"
                        [rounded]="rounded()"
                        [readOnly]="readOnly()"
                        [required]="required()"
                        [error]="error()"
                        [errorText]="error() ? 'This field is required' : undefined"
                        [fullWidth]="fullWidth()"
                        [disabled]="disabled()"
                    >
                        @if (startIcon()) {
                            <m-icon mStart [icon]="searchIcon" />
                        }
                        @if (endIcon()) {
                            <m-icon mEnd [icon]="mailIcon" />
                        }
                    </m-input>
                </doc-playground>
            </doc-section>

            <doc-section
                title="Slots and states"
                description="mStart / mEnd take any element — an m-icon, a unit or a short text. loading swaps the end slot for a spinner; clearable shows a clear button while the field has content. The placeholder mixes the secondary text with the text colour (no opacity), so it reaches 4.5 : 1 on every field variant in both themes and in a brand surface — the same for the select, input group, chat and ghost text hints. MineralUI for React: about 2.3 : 1. Angular only (ADR 0057)."
            >
                <doc-preview [example]="examples.inputSlots" />
            </doc-section>

            <doc-section
                title="Placeholder colour"
                description="--mineral-field-placeholder replaces the placeholder colour of every field — also the empty select and expiry-date trigger, the input group, the chat input and the ghost text hint. Unset, nothing changes. Angular only."
            >
                <doc-preview [example]="examples.inputPlaceholder" />
                <doc-tokens-table [tokens]="fieldTokens" />
            </doc-section>

            <doc-section
                title="Forms and validation"
                description="MInput is a ControlValueAccessor. The control's first error shows by itself once the field is touched or the form submitted; Validators.required marks the field required. errorMessages replaces a message per error key, MValidators adds the MineralUI rules."
            >
                <doc-preview [example]="examples.inputForm" />
            </doc-section>

            <doc-section
                title="Combobox field"
                description="[combobox] makes the native input the combobox of a popup list (WAI-ARIA APG): role, aria-controls, aria-expanded, aria-autocomplete and aria-haspopup land on the input itself. Point [mKeyboardNav]'s keyTarget at the input (reach it through inputId) and it keeps aria-activedescendant up to date. MineralUI for React passes such attributes through a free-form inputProps object; here they are a typed input."
            >
                <doc-preview [example]="examples.inputCombobox" />
            </doc-section>

            <doc-section
                title="Copy button"
                description="copyable adds a copy button after the end slot — also on a read-only field. It writes the value with the Clipboard API (browser, secure context; disabled otherwise and while the value is empty), shows a check for 2 s and announces 'Copied' in a polite live region; (copied) emits the text. Names from i18n (mineralui.input.copy / .copied) or copyLabel / copiedLabel. Also on MInputEmail, MInputUrl, MInputIBAN and MInputTaxId. In touch mode (touchTargets: 'coarse') the 24 px button gets a 44 × 44 hit area and the field keeps its height."
            >
                <doc-preview [example]="examples.inputCopyable" />
            </doc-section>

            <doc-section
                title="Accessibility"
                description="The native field is named by its visible label (label for). ariaLabel wins over it while the label stays visible — give each of several fields under one shared label its own name (e.g. ariaLabel='Email of guest 2'); without a label it is the only name. The same holds for every field built on MInput (MInputEmail, MDatePicker, …). Helper and error texts are linked with aria-describedby; an error sets aria-invalid."
            />

            <doc-section title="API">
                <doc-props-table api="MInput" />
            </doc-section>
        </doc-article>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InputPage {
    protected readonly examples = {inputCombobox, inputCopyable, inputForm, inputPlaceholder, inputSlots}
    protected readonly fieldTokens = FIELD_TOKENS
    protected readonly searchIcon = mSearchIcon
    protected readonly mailIcon = mMailIcon

    protected readonly variant = signal<MInputVariant>('outlined')
    protected readonly size = signal<MSize>('md')
    protected readonly color = signal<MColor>('primary')
    protected readonly startIcon = signal(false)
    protected readonly endIcon = signal(false)
    protected readonly clearable = signal(true)
    protected readonly showCharCount = signal(false)
    protected readonly maxLength = signal(80)
    protected readonly loading = signal(false)
    protected readonly rounded = signal(false)
    protected readonly readOnly = signal(false)
    protected readonly required = signal(false)
    protected readonly error = signal(false)
    protected readonly fullWidth = signal(false)
    protected readonly disabled = signal(false)

    protected readonly controls = [
        selectControl('variant', this.variant, VARIANTS),
        selectControl('size', this.size, SIZES),
        selectControl('color', this.color, COLORS),
        booleanControl('startIcon', this.startIcon),
        booleanControl('endIcon', this.endIcon),
        booleanControl('clearable', this.clearable),
        booleanControl('showCharCount', this.showCharCount),
        sliderControl('maxLength', this.maxLength, {min: 10, max: 200, step: 10}),
        booleanControl('loading', this.loading),
        booleanControl('rounded', this.rounded),
        booleanControl('readOnly', this.readOnly),
        booleanControl('required', this.required),
        booleanControl('error', this.error),
        booleanControl('fullWidth', this.fullWidth),
        booleanControl('disabled', this.disabled),
    ]

    protected readonly code = computed(() => {
        const attrs = [
            'label="Email"',
            'placeholder="Enter your email..."',
            this.variant() !== 'outlined' && `variant="${this.variant()}"`,
            this.size() !== 'md' && `size="${this.size()}"`,
            this.color() !== 'primary' && `color="${this.color()}"`,
            this.clearable() && 'clearable',
            this.showCharCount() && `showCharCount [maxLength]="${this.maxLength()}"`,
            this.loading() && 'loading',
            this.rounded() && 'rounded',
            this.readOnly() && 'readOnly',
            this.required() && 'required',
            this.error() && 'errorText="This field is required"',
            this.fullWidth() && 'fullWidth',
            this.disabled() && 'disabled',
        ].filter((attr) => typeof attr === 'string')
        const slots = [
            this.startIcon() && '    <m-icon mStart [icon]="mSearchIcon" />',
            this.endIcon() && '    <m-icon mEnd [icon]="mMailIcon" />',
        ].filter((slot) => typeof slot === 'string')
        const open = `<m-input\n    ${attrs.join('\n    ')}\n`
        return slots.length > 0 ? `${open}>\n${slots.join('\n')}\n</m-input>` : `${open}/>`
    })
}
