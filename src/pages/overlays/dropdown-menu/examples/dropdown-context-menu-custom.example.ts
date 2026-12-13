import {ChangeDetectionStrategy, Component, signal} from '@angular/core'
import {MButton} from '@banzamel/mineralui-angular/controls/button'
import {MCard, MCardBody} from '@banzamel/mineralui-angular/cards/card'
import {MIcon, mCopyIcon, mEditIcon, mTrashIcon} from '@banzamel/mineralui-angular/icons'
import {MInline} from '@banzamel/mineralui-angular/layout/inline'
import {MStack} from '@banzamel/mineralui-angular/layout/stack'
import {MDropdownDivider, MDropdownItem, MDropdownMenu} from '@banzamel/mineralui-angular/overlays/dropdown-menu'
import {MPopoverTrigger} from '@banzamel/mineralui-angular/primitives/popover'
import {MText} from '@banzamel/mineralui-angular/typography/text'

interface Row {
    readonly id: string
    readonly name: string
}

// Right click a row with the mouse: its menu opens at the pointer. A long press on a touch screen keeps the
// browser's own behaviour; the "More" button opens the same menu from the keyboard and on touch.
@Component({
    selector: 'app-dropdown-context-menu-custom',
    imports: [
        MButton,
        MCard,
        MCardBody,
        MDropdownDivider,
        MDropdownItem,
        MDropdownMenu,
        MIcon,
        MInline,
        MPopoverTrigger,
        MStack,
        MText,
    ],
    template: `
        <m-stack spacing="sm" class="app-context-rows">
            @for (row of rows; track row.id) {
                <m-card (pointerdown)="pointerType = $event.pointerType" (contextmenu)="openAt($event, menu, row)">
                    <m-card-body>
                        <m-inline justify="between" wrap="nowrap">
                            <span mText weight="semibold">{{ row.name }}</span>
                            <button mButton size="sm" variant="ghost" [mPopoverTrigger]="menu">More</button>
                        </m-inline>
                        <!-- placement serves the button; at the pointer the menu always opens like a native one. -->
                        <m-dropdown-menu #menu placement="bottom-end">
                            <button mDropdownItem (click)="run('Rename', row)">
                                <m-icon mStart [icon]="icons.edit" />Rename
                            </button>
                            <button mDropdownItem (click)="run('Duplicate', row)">
                                <m-icon mStart [icon]="icons.copy" />Duplicate
                            </button>
                            <m-dropdown-divider />
                            <button mDropdownItem color="error" (click)="run('Delete', row)">
                                <m-icon mStart [icon]="icons.trash" />Delete
                            </button>
                        </m-dropdown-menu>
                    </m-card-body>
                </m-card>
            }
        </m-stack>
        <p mText size="sm" tone="muted" aria-live="polite">{{ status() }}</p>
    `,
    styles: `
        .app-context-rows {
            max-width: 360px;
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DropdownContextMenuCustomExample {
    protected readonly rows: readonly Row[] = [
        {id: 'r1', name: 'Invoice 2026/12'},
        {id: 'r2', name: 'Invoice 2026/11'},
    ]
    protected readonly icons = {edit: mEditIcon, copy: mCopyIcon, trash: mTrashIcon}
    protected readonly status = signal('Right click a row')
    /** Pointer of the last press: a mouse right click opens the menu, a long press on touch does not. */
    protected pointerType = ''

    protected openAt(event: MouseEvent, menu: MDropdownMenu, row: Row): void {
        const mouse = this.pointerType === 'mouse'
        this.pointerType = ''
        const anchor = event.currentTarget
        // Already handled: a right click on the open menu inside the row.
        if (!mouse || event.shiftKey || event.defaultPrevented || !(anchor instanceof HTMLElement)) return
        event.preventDefault()
        const box = anchor.getBoundingClientRect()
        menu.openAsContextMenu({
            anchor,
            // In pixels from the anchor's top-left corner.
            point: {x: event.clientX - box.left, y: event.clientY - box.top},
            // The row is no tab stop (the keyboard has "More"): on close focus is not sent back to it.
            restoreFocus: false,
            labelledBy: null,
            label: `Actions for ${row.name}`,
            data: row,
        })
    }

    protected run(action: string, row: Row): void {
        this.status.set(`${action}: ${row.name}`)
    }
}
