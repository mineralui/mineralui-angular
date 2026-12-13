import {ChangeDetectionStrategy, Component} from '@angular/core'
import {MDataTable} from '@banzamel/mineralui-angular/data/data-table'
import type {MDataTableColumn} from '@banzamel/mineralui-angular/data/data-table'

interface Ticket {
    readonly id: string
    readonly title: string
    readonly note: string
    readonly status: string
}

const TICKETS: readonly Ticket[] = [
    {
        id: 't1',
        title: 'Payment terminal at the north entrance rejects every contactless card since the last update',
        note: 'Vendor contacted, waiting for a firmware patch',
        status: 'Open',
    },
    {id: 't2', title: 'Broken locker', note: 'Key replaced', status: 'Closed'},
    {
        id: 't3',
        title: 'Booking confirmation e-mails land in the spam folder for some providers',
        note: 'SPF record fixed; DKIM still to check',
        status: 'In progress',
    },
    {id: 't4', title: 'Court 3 light flickers', note: 'Electrician booked for Friday', status: 'Open'},
]

@Component({
    selector: 'app-data-table-truncate',
    imports: [MDataTable],
    template: `
        <!-- Hover, focus (Tab) or tap a cut title for the full text; short titles have no tooltip. -->
        <m-data-table label="Tickets" [columns]="columns" [data]="tickets" />
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DataTableTruncateExample {
    protected readonly tickets = TICKETS
    protected readonly columns: readonly MDataTableColumn[] = [
        // One line cut with an ellipsis at 240 px; the full text in a tooltip only when it is cut.
        {key: 'title', label: 'Title', truncate: true, maxWidth: 240},
        // maxWidth alone caps the column and lets the text wrap.
        {key: 'note', label: 'Note', maxWidth: '14rem'},
        {key: 'status', label: 'Status'},
    ]
}
