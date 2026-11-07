import {ChangeDetectionStrategy, Component} from '@angular/core'
import {MDataTable} from '@banzamel/mineralui-angular/data/data-table'
import type {MDataTableColumn} from '@banzamel/mineralui-angular/data/data-table'

@Component({
    selector: 'app-data-table-tokens',
    imports: [MDataTable],
    template: `
        <!-- The tokens are inherited: set them on a wrapper, a page section or :root. -->
        <div class="app-data-table-themed">
            <m-data-table label="Team" sortable [columns]="columns" [data]="people" />
        </div>
    `,
    styles: `
        .app-data-table-themed {
            --mineral-table-head-bg: linear-gradient(
                90deg,
                rgba(var(--mineral-primary-rgb), 1),
                rgba(var(--mineral-news-rgb), 1)
            );
            --mineral-table-head-text: #fff;
            --mineral-table-body-bg: var(--mineral-surface);
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DataTableTokensExample {
    protected readonly columns: readonly MDataTableColumn[] = [
        {key: 'name', label: 'Name'},
        {key: 'role', label: 'Role'},
        {key: 'city', label: 'City'},
    ]
    protected readonly people = [
        {name: 'Ada Lovelace', role: 'Engineer', city: 'London'},
        {name: 'Grace Hopper', role: 'Admiral', city: 'New York'},
        {name: 'Alan Turing', role: 'Researcher', city: 'Manchester'},
    ]
}
