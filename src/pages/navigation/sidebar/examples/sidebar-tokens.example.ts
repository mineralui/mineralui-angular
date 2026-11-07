import {ChangeDetectionStrategy, Component} from '@angular/core'
import {mChartIcon, mDashboardIcon, MIcon, mUsersIcon} from '@banzamel/mineralui-angular/icons'
import {MAppShell, MBody} from '@banzamel/mineralui-angular/layout/app-shell'
import {
    MSidebar,
    MSidebarBody,
    MSidebarGroup,
    MSidebarHeader,
    MSidebarItem,
    MSidebarNav,
} from '@banzamel/mineralui-angular/layout/sidebar'
import {MText} from '@banzamel/mineralui-angular/typography/text'

@Component({
    selector: 'app-sidebar-tokens',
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
        <!-- The tokens are inherited: set them on a wrapper, a page section or :root. -->
        <m-app-shell class="app-sidebar-themed">
            <m-sidebar ariaLabel="Themed" [mobileBreakpoint]="0" [compactBreakpoint]="0">
                <m-sidebar-header bordered>Acme</m-sidebar-header>
                <m-sidebar-body>
                    <nav mSidebarNav aria-label="Themed">
                        <a mSidebarItem href="#dashboard" [active]="true" (click)="$event.preventDefault()">
                            <m-icon mStart [icon]="icons.dashboard" />Dashboard
                        </a>
                        <a mSidebarItem href="#team" (click)="$event.preventDefault()">
                            <m-icon mStart [icon]="icons.users" />Team
                        </a>
                        <m-sidebar-group label="Reports" [icon]="icons.chart">
                            <a mSidebarItem href="#sales" (click)="$event.preventDefault()">Sales</a>
                            <a mSidebarItem href="#costs" (click)="$event.preventDefault()">Costs</a>
                        </m-sidebar-group>
                    </nav>
                </m-sidebar-body>
            </m-sidebar>
            <m-body><p mText tone="muted" class="app-sidebar-content">Page content</p></m-body>
        </m-app-shell>
    `,
    styles: `
        .app-sidebar-themed {
            --sidebar-height: 24rem;
            --mineral-sidebar-bg: linear-gradient(
                180deg,
                rgba(var(--mineral-primary-rgb), 1),
                rgba(var(--mineral-news-rgb), 1)
            );
            --mineral-sidebar-text: rgba(255, 255, 255, 0.86);
            --mineral-sidebar-item-hover-bg: rgba(255, 255, 255, 0.14);
            --mineral-sidebar-item-hover-text: #fff;
            --mineral-sidebar-item-active-bg: rgba(255, 255, 255, 0.24);
            --mineral-sidebar-item-active-text: #fff;
            --mineral-sidebar-item-size: 44px;
            --mineral-sidebar-icon-size: 1.4em;
            min-height: 24rem;
            border: 1px solid var(--mineral-border);
            border-radius: var(--mineral-radius-md);
            overflow: hidden;
        }

        .app-sidebar-content {
            padding: var(--mineral-spacing-lg);
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SidebarTokensExample {
    protected readonly icons = {dashboard: mDashboardIcon, users: mUsersIcon, chart: mChartIcon}
}
