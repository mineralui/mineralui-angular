import {ChangeDetectionStrategy, Component, signal} from '@angular/core'
import {MCard, MCardBody} from '@banzamel/mineralui-angular/cards/card'
import {MIcon, mCopyIcon, mEditIcon, mTrashIcon} from '@banzamel/mineralui-angular/icons'
import {MInput} from '@banzamel/mineralui-angular/inputs/input'
import {MStack} from '@banzamel/mineralui-angular/layout/stack'
import {
    MContextMenu,
    MDropdownDivider,
    MDropdownItem,
    MDropdownMenu,
} from '@banzamel/mineralui-angular/overlays/dropdown-menu'
import type {MContextMenuOpenedEvent} from '@banzamel/mineralui-angular/overlays/dropdown-menu'
import {MLink} from '@banzamel/mineralui-angular/typography/link'
import {MText} from '@banzamel/mineralui-angular/typography/text'

interface Doc {
    readonly id: string
    readonly name: string
    readonly size: string
}

// Right click (long press on a touch screen) a card, or focus it and press the Menu key or Shift+F10.
@Component({
    selector: 'app-dropdown-context-menu',
    imports: [
        MCard,
        MCardBody,
        MContextMenu,
        MDropdownDivider,
        MDropdownItem,
        MDropdownMenu,
        MIcon,
        MInput,
        MLink,
        MStack,
        MText,
    ],
    template: `
        <m-stack spacing="sm" class="app-context-files">
            @for (doc of docs; track doc.id) {
                <m-card
                    tabindex="0"
                    role="group"
                    [attr.aria-label]="doc.name"
                    [mContextMenu]="menu"
                    [mContextMenuData]="doc"
                    (contextMenuOpened)="onOpened($event)"
                >
                    <m-card-body>
                        <m-stack spacing="xs">
                            <span>
                                <span mText weight="semibold">{{ doc.name }}</span>
                                <span mText tone="muted" size="sm"> · {{ doc.size }}</span>
                            </span>
                            <!-- Inside the card, a text field and a link keep the browser's menu. -->
                            <m-input size="sm" [label]="'Note on ' + doc.name" />
                            <a mLink href="#context-menu">Open {{ doc.name }}</a>
                        </m-stack>
                    </m-card-body>
                </m-card>
            }
        </m-stack>
        <m-dropdown-menu #menu>
            <button mDropdownItem (click)="run('Rename', menu.contextData())">
                <m-icon mStart [icon]="icons.edit" />Rename
            </button>
            <button mDropdownItem (click)="run('Duplicate', menu.contextData())">
                <m-icon mStart [icon]="icons.copy" />Duplicate
            </button>
            <m-dropdown-divider />
            <button mDropdownItem color="error" (click)="run('Delete', menu.contextData())">
                <m-icon mStart [icon]="icons.trash" />Delete
            </button>
        </m-dropdown-menu>
        <p mText size="sm" tone="muted" aria-live="polite">{{ status() }}</p>
    `,
    styles: `
        .app-context-files {
            max-width: 360px;
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DropdownContextMenuExample {
    protected readonly docs: readonly Doc[] = [
        {id: 'd1', name: 'Report.pdf', size: '2.4 MB'},
        {id: 'd2', name: 'Budget.xlsx', size: '310 kB'},
    ]
    protected readonly icons = {edit: mEditIcon, copy: mCopyIcon, trash: mTrashIcon}
    protected readonly status = signal('Right click a file')

    // (contextMenuOpened) is typed by mContextMenuData; menu.contextData() is the same value, untyped.
    protected onOpened(opened: MContextMenuOpenedEvent<Doc>): void {
        const how = opened.event.type === 'keydown' ? 'from the keyboard' : 'at the pointer'
        this.status.set(`Menu of ${opened.data?.name} opened ${how}`)
    }

    protected run(action: string, data: unknown): void {
        const doc = this.docs.find((item) => item === data)
        if (doc) this.status.set(`${action}: ${doc.name}`)
    }
}
