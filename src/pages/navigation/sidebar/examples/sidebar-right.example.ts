import {ChangeDetectionStrategy, Component, signal} from '@angular/core'
import {mChartIcon, mDashboardIcon, MIcon, mSettingsIcon, mUsersIcon} from '@banzamel/mineralui-angular/icons'
import {MAppShell, MBody} from '@banzamel/mineralui-angular/layout/app-shell'
import {
    MSidebar,
    MSidebarBody,
    MSidebarGroup,
    MSidebarHeader,
    MSidebarItem,
    MSidebarNav,
} from '@banzamel/mineralui-angular/layout/sidebar'
import type {MSidebarMode} from '@banzamel/mineralui-angular/layout/sidebar'
import {MText} from '@banzamel/mineralui-angular/typography/text'

@Component({
    selector: 'app-sidebar-right',
    imports: [
        MAppShell,
        MBody,
        MIcon,
        MSidebar,
        MSidebarBody,
        MSidebarGroup,
        MSidebarHeader,
        MSidebarItem,
        MSidebarNav,
        MText,
    ],
    template: `
        <!-- Breakpoints at 0: the demo stays docked at any window width. -->
        <m-app-shell class="app-sidebar-right">
            <m-body>
                <p mText tone="muted">Page content. Collapse the sidebar: the group opens its flyout to the left.</p>
            </m-body>
            <m-sidebar
                side="right"
                indicator="bar"
                ariaLabel="Details"
                [(mode)]="mode"
                [mobileBreakpoint]="0"
                [compactBreakpoint]="0"
            >
                <m-sidebar-header>Details</m-sidebar-header>
                <m-sidebar-body>
                    <nav mSidebarNav aria-label="Details">
                        <a
                            mSidebarItem
                            href="#overview"
                            [active]="current() === 'overview'"
                            (click)="go($event, 'overview')"
                        >
                            <m-icon mStart [icon]="icons.dashboard" />Overview
                        </a>
                        <a mSidebarItem href="#people" [active]="current() === 'people'" (click)="go($event, 'people')">
                            <m-icon mStart [icon]="icons.users" />People
                        </a>
                        <m-sidebar-group label="Reports" [icon]="icons.chart" [active]="current() === 'sales'">
                            <a
                                mSidebarItem
                                href="#sales"
                                [active]="current() === 'sales'"
                                (click)="go($event, 'sales')"
                            >
                                Sales
                            </a>
                        </m-sidebar-group>
                        <a
                            mSidebarItem
                            href="#settings"
                            [active]="current() === 'settings'"
                            (click)="go($event, 'settings')"
                        >
                            <m-icon mStart [icon]="icons.settings" />Settings
                        </a>
                    </nav>
                </m-sidebar-body>
            </m-sidebar>
        </m-app-shell>
    `,
    styles: `
        .app-sidebar-right {
            --sidebar-height: 22rem;
            min-height: 22rem;
            width: 100%;
            border: 1px solid var(--mineral-border);
            border-radius: var(--mineral-radius-md);
            overflow: hidden;
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SidebarRightExample {
    protected readonly icons = {
        dashboard: mDashboardIcon,
        users: mUsersIcon,
        chart: mChartIcon,
        settings: mSettingsIcon,
    }
    protected readonly mode = signal<MSidebarMode>('expanded')
    protected readonly current = signal('overview')

    protected go(event: Event, section: string): void {
        event.preventDefault()
        this.current.set(section)
    }
}
