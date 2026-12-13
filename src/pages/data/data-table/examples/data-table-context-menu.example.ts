import {ChangeDetectionStrategy, Component, signal} from '@angular/core'
import {MDataTable, MDataTableCell} from '@banzamel/mineralui-angular/data/data-table'
import type {MDataTableColumn, MDataTableRowContextMenuEvent} from '@banzamel/mineralui-angular/data/data-table'
import {MIcon, mEditIcon, mTrashIcon} from '@banzamel/mineralui-angular/icons'
import {MDropdownDivider, MDropdownItem, MDropdownMenu} from '@banzamel/mineralui-angular/overlays/dropdown-menu'
import {MLink} from '@banzamel/mineralui-angular/typography/link'
import {MText} from '@banzamel/mineralui-angular/typography/text'

interface Member {
    readonly id: string
    readonly name: string
    readonly email: string
    readonly role: string
}

const MEMBERS: readonly Member[] = [
    {id: 'M-1', name: 'Anna Kowalska', email: 'anna@example.com', role: 'Admin'},
    {id: 'M-2', name: 'Jan Nowak', email: 'jan@example.com', role: 'Editor'},
    {id: 'M-3', name: 'Ewa Zielińska', email: 'ewa@example.com', role: 'Viewer'},
]

@Component({
    selector: 'app-data-table-context-menu',
    imports: [MDataTable, MDataTableCell, MDropdownDivider, MDropdownItem, MDropdownMenu, MIcon, MLink, MText],
    template: `
        <!-- Right click a row (long press on touch), or Tab to a row and press the Menu key or Shift+F10. -->
        <m-data-table
            label="Members"
            rowClick="activate"
            [columns]="columns"
            [data]="members"
            [rowContextMenu]="menu"
            (rowContextMenuOpened)="onOpened($event)"
        >
            <ng-template mCell="email" [mCellOf]="members" let-member>
                <!-- A link keeps the browser's own menu. -->
                <a mLink [href]="'mailto:' + member.email">{{ member.email }}</a>
            </ng-template>
        </m-data-table>
        <m-dropdown-menu #menu>
            <button mDropdownItem (click)="run('Edit')"><m-icon mStart [icon]="icons.edit" />Edit</button>
            <button mDropdownItem (click)="run('Change role')">Change role</button>
            <m-dropdown-divider />
            <button mDropdownItem color="error" (click)="run('Remove')">
                <m-icon mStart [icon]="icons.trash" />Remove
            </button>
        </m-dropdown-menu>
        <p mText size="sm" tone="muted" class="app-row-menu-state" aria-live="polite">{{ status() }}</p>
    `,
    styles: `
        .app-row-menu-state {
            margin-top: var(--mineral-spacing-sm);
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DataTableContextMenuExample {
    protected readonly members = MEMBERS
    protected readonly columns: readonly MDataTableColumn[] = [
        {key: 'name', label: 'Name', rowHeader: true},
        {key: 'email', label: 'Email'},
        {key: 'role', label: 'Role'},
    ]
    protected readonly icons = {edit: mEditIcon, trash: mTrashIcon}
    private readonly target = signal<Member | null>(null)
    protected readonly status = signal('Right click a row')

    protected onOpened(opened: MDataTableRowContextMenuEvent<Member>): void {
        this.target.set(opened.row)
        const how = opened.event.type === 'keydown' ? 'from the keyboard' : 'at the pointer'
        this.status.set(`Menu of ${opened.row.name} opened ${how}`)
    }

    protected run(action: string): void {
        const member = this.target()
        if (member) this.status.set(`${action}: ${member.name}`)
    }
}
