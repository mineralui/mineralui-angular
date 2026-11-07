import {ChangeDetectionStrategy, Component} from '@angular/core'
import {MButton} from '@banzamel/mineralui-angular/controls/button'
import {mFolderIcon, mHomeIcon, MIcon, mMenuIcon} from '@banzamel/mineralui-angular/icons'
import {
    MSidebar,
    MSidebarBody,
    MSidebarHeader,
    MSidebarItem,
    MSidebarNav,
    MSidebarToggle,
} from '@banzamel/mineralui-angular/layout/sidebar'
import {MText} from '@banzamel/mineralui-angular/typography/text'

@Component({
    selector: 'app-sidebar-toggle',
    imports: [MButton, MIcon, MSidebar, MSidebarBody, MSidebarHeader, MSidebarItem, MSidebarNav, MSidebarToggle, MText],
    template: `
        <!-- In an app this is your navbar. The button is hidden while the sidebar is docked. -->
        <div class="app-toolbar">
            <span mText weight="semibold">Acme</span>
            <button
                mButton
                mSidebarToggle
                side="right"
                variant="ghost"
                color="neutral"
                iconOnly
                aria-label="Open demo menu"
            >
                <m-icon [icon]="icons.menu" />
            </button>
        </div>

        <!-- The docs page has its own left sidebar, so the demo is on the right; a huge mobileBreakpoint keeps it
             a dialog at any width, just for this demo. -->
        <m-sidebar side="right" ariaLabel="Demo navigation" [mobileBreakpoint]="100000" [mobileTrigger]="false">
            <m-sidebar-header bordered>Acme</m-sidebar-header>
            <m-sidebar-body>
                <nav mSidebarNav aria-label="Demo">
                    <a mSidebarItem href="#home" [active]="true" (click)="$event.preventDefault()">
                        <m-icon mStart [icon]="icons.home" />Home
                    </a>
                    <a mSidebarItem href="#projects" (click)="$event.preventDefault()">
                        <m-icon mStart [icon]="icons.folder" />Projects
                    </a>
                </nav>
            </m-sidebar-body>
        </m-sidebar>
    `,
    styles: `
        .app-toolbar {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: var(--mineral-spacing-md);
            width: 100%;
            padding: var(--mineral-spacing-sm) var(--mineral-spacing-md);
            border: 1px solid var(--mineral-border);
            border-radius: var(--mineral-radius-md);
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SidebarToggleExample {
    protected readonly icons = {menu: mMenuIcon, home: mHomeIcon, folder: mFolderIcon}
}
