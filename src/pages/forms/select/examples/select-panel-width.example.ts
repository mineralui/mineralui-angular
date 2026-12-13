import {ChangeDetectionStrategy, Component, signal} from '@angular/core'
import {MSelect} from '@banzamel/mineralui-angular/dropdowns/select'
import type {MSelectOption} from '@banzamel/mineralui-angular/dropdowns/select'
import {MInline} from '@banzamel/mineralui-angular/layout/inline'

@Component({
    selector: 'app-select-panel-width',
    imports: [MSelect, MInline],
    template: `
        <m-inline align="start">
            <m-select class="status" label="Status" [options]="statuses" [(value)]="first" />
            <m-select class="status" label="Status" panelWidth="content" [options]="statuses" [(value)]="second" />
        </m-inline>
    `,
    styles: `
        .status {
            width: 120px;
            min-width: 0;
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SelectPanelWidthExample {
    protected readonly statuses: readonly MSelectOption[] = [
        {value: 'OK', label: 'OK — finished'},
        {value: 'DNF', label: 'DNF — did not finish'},
        {value: 'DNS', label: 'DNS — did not start'},
        {value: 'DSQ', label: 'DSQ — disqualified'},
    ]
    protected readonly first = signal<string | string[] | null>('DNS')
    protected readonly second = signal<string | string[] | null>('DNS')
}
