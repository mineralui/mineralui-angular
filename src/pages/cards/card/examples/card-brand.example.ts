import {ChangeDetectionStrategy, Component} from '@angular/core'
import {MCard, MCardBody, MCardFooter, MCardHeader} from '@banzamel/mineralui-angular/cards/card'
import {MButton} from '@banzamel/mineralui-angular/controls/button'
import {MDataTable} from '@banzamel/mineralui-angular/data/data-table'
import type {MDataTableColumn} from '@banzamel/mineralui-angular/data/data-table'
import {MBadge} from '@banzamel/mineralui-angular/feedback/badge'
import {MHeading} from '@banzamel/mineralui-angular/typography/heading'
import {MText} from '@banzamel/mineralui-angular/typography/text'

interface Invoice {
    readonly id: string
    readonly client: string
    readonly amount: string
}

@Component({
    selector: 'app-card-brand',
    imports: [MBadge, MButton, MCard, MCardBody, MCardFooter, MCardHeader, MDataTable, MHeading, MText],
    template: `
        <div class="app-card-brand">
            <m-card tone="brand">
                <m-card-header><h3 mHeading [size]="5">Quarterly goal</h3></m-card-header>
                <m-card-body>
                    <p mText tone="muted">82% of the target reached, 9 days left.</p>
                    <p><m-badge size="sm">On track</m-badge></p>
                </m-card-body>
                <m-card-footer><button mButton size="sm">View report</button></m-card-footer>
            </m-card>
            <!-- color picks the fill; a data table inside follows the on-colour too. -->
            <m-card tone="brand" color="news">
                <m-card-header><h3 mHeading [size]="5">Open invoices</h3></m-card-header>
                <m-card-body>
                    <m-data-table label="Open invoices" compact [columns]="columns" [data]="invoices" />
                </m-card-body>
            </m-card>
        </div>
    `,
    styles: `
        .app-card-brand {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(260px, 1fr));
            gap: 16px;
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CardBrandExample {
    protected readonly columns: readonly MDataTableColumn[] = [
        {key: 'id', label: 'Invoice', rowHeader: true, sortable: true},
        {key: 'client', label: 'Client'},
        {key: 'amount', label: 'Amount', align: 'right'},
    ]
    protected readonly invoices: readonly Invoice[] = [
        {id: 'INV-204', client: 'Northwind', amount: '$1,240'},
        {id: 'INV-205', client: 'Contoso', amount: '$860'},
        {id: 'INV-206', client: 'Fabrikam', amount: '$2,105'},
    ]
}
