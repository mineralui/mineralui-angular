import {ChangeDetectionStrategy, Component, signal} from '@angular/core'
import {MButton} from '@banzamel/mineralui-angular/controls/button'
import {MCheckbox} from '@banzamel/mineralui-angular/controls/checkbox'
import {MRadio, MRadioGroup} from '@banzamel/mineralui-angular/controls/radio'
import {MSegmented} from '@banzamel/mineralui-angular/controls/segmented'
import type {MSegmentedItem} from '@banzamel/mineralui-angular/controls/segmented'
import {MToggle} from '@banzamel/mineralui-angular/controls/toggle'
import {MAutocomplete} from '@banzamel/mineralui-angular/dropdowns/autocomplete'
import {MDatePicker} from '@banzamel/mineralui-angular/dropdowns/date-picker'
import {MSelect} from '@banzamel/mineralui-angular/dropdowns/select'
import type {MSelectOption} from '@banzamel/mineralui-angular/dropdowns/select'
import {MTimePicker} from '@banzamel/mineralui-angular/dropdowns/time-picker'
import {MInput} from '@banzamel/mineralui-angular/inputs/input'
import {MInline} from '@banzamel/mineralui-angular/layout/inline'
import {MSimpleGrid} from '@banzamel/mineralui-angular/layout/simple-grid'
import {MSurface} from '@banzamel/mineralui-angular/layout/surface'
import {MDropdownItem, MDropdownMenu} from '@banzamel/mineralui-angular/overlays/dropdown-menu'
import {MModal, MModalFooter} from '@banzamel/mineralui-angular/overlays/modal'
import {MTooltip} from '@banzamel/mineralui-angular/overlays/tooltip'
import {MPopoverTrigger} from '@banzamel/mineralui-angular/primitives/popover'
import {MText} from '@banzamel/mineralui-angular/typography/text'

@Component({
    selector: 'app-surface-brand-fields',
    imports: [
        MAutocomplete,
        MButton,
        MCheckbox,
        MDatePicker,
        MDropdownItem,
        MDropdownMenu,
        MInline,
        MInput,
        MModal,
        MModalFooter,
        MPopoverTrigger,
        MRadio,
        MRadioGroup,
        MSegmented,
        MSelect,
        MSimpleGrid,
        MSurface,
        MText,
        MTimePicker,
        MToggle,
        MTooltip,
    ],
    template: `
        <form mSurface tone="brand" class="app-brand-form" aria-label="Plan settings">
            <m-simple-grid [columns]="2" minItemWidth="220px">
                <m-input label="Workspace" placeholder="acme-team" helperText="Shown in the address" />
                <m-select label="Plan" placeholder="Choose a plan" [options]="plans" [(value)]="plan" />
                <m-autocomplete label="Region" placeholder="Start typing" [options]="regions" />
                <m-date-picker label="Start date" />
                <m-time-picker label="Daily report" />
                <m-segmented label="Billing" [items]="periods" [(value)]="period" />
            </m-simple-grid>
            <m-inline class="app-brand-controls">
                <m-checkbox [checked]="true">Send invoices</m-checkbox>
                <m-toggle [checked]="true">Auto-renew</m-toggle>
                <fieldset mRadioGroup label="Seats" direction="horizontal" [(value)]="seats">
                    <m-radio value="5">5</m-radio>
                    <m-radio value="20">20</m-radio>
                </fieldset>
            </m-inline>
            <!-- Menus, tooltips and dialogs opened from here keep the page theme. -->
            <m-inline class="app-brand-controls">
                <button mButton type="button" [mPopoverTrigger]="menu">More</button>
                <m-dropdown-menu #menu>
                    <button mDropdownItem>Duplicate plan</button>
                    <button mDropdownItem color="error">Cancel plan</button>
                </m-dropdown-menu>
                <button mButton type="button" variant="outlined" [mTooltip]="'Changes apply next month'">Why?</button>
                <button mButton type="button" variant="ghost" (click)="open.set(true)">Review</button>
                <m-modal [(open)]="open" heading="Review changes" description="Your plan changes next month.">
                    <p mText>The modal keeps the theme colours.</p>
                    <button mButton mModalFooter (click)="open.set(false)">Close</button>
                </m-modal>
            </m-inline>
        </form>
    `,
    styles: `
        .app-brand-controls {
            margin-top: var(--mineral-spacing-md);
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SurfaceBrandFieldsExample {
    protected readonly plans: readonly MSelectOption<string>[] = [
        {value: 'starter', label: 'Starter'},
        {value: 'team', label: 'Team'},
        {value: 'business', label: 'Business'},
    ]
    protected readonly regions: readonly string[] = ['Europe (Frankfurt)', 'Europe (Warsaw)', 'US East', 'Asia Pacific']
    protected readonly periods: readonly MSegmentedItem[] = [
        {value: 'month', label: 'Monthly'},
        {value: 'year', label: 'Yearly'},
    ]
    protected readonly plan = signal<string | null>('team')
    protected readonly period = signal('month')
    protected readonly seats = signal('5')
    protected readonly open = signal(false)
}
