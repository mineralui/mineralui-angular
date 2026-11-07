import {ChangeDetectionStrategy, Component, signal} from '@angular/core'
import {mBellIcon, mHomeIcon, MIcon, mSearchIcon, mUserIcon} from '@banzamel/mineralui-angular/icons'
import {MAppShell, MBody} from '@banzamel/mineralui-angular/layout/app-shell'
import {MBottomNav, MBottomNavLink} from '@banzamel/mineralui-angular/layout/bottom-nav'
import {MText} from '@banzamel/mineralui-angular/typography/text'

@Component({
    selector: 'app-bottom-nav-router',
    imports: [MAppShell, MBody, MBottomNav, MBottomNavLink, MIcon, MText],
    template: `
        <!-- The transform makes the frame the containing block of the fixed bar — only for this demo. -->
        <div class="app-phone">
            <m-app-shell class="app-phone-shell">
                <m-body>
                    <p mText tone="muted" size="sm">Current: {{ section() }}</p>
                </m-body>
                <!-- In an app: routerLink="/inbox" routerLinkActive #inbox="routerLinkActive" [active]="inbox.isActive" -->
                <!-- A ul of li entries (optional) lets screen readers announce the number of entries. -->
                <nav mBottomNav label="Demo navigation">
                    <ul>
                        @for (link of links; track link.id) {
                            <li>
                                <a
                                    mBottomNavLink
                                    [href]="'#' + link.id"
                                    [active]="section() === link.id"
                                    [badge]="link.badge"
                                    [badgeLabel]="link.badgeLabel"
                                    (click)="go($event, link.id)"
                                >
                                    <m-icon mStart [icon]="link.icon" />{{ link.label }}
                                </a>
                            </li>
                        }
                    </ul>
                </nav>
            </m-app-shell>
        </div>
    `,
    styles: `
        .app-phone {
            width: 100%;
            max-width: 320px;
            height: 240px;
            margin-inline: auto;
            overflow: hidden;
            border: 1px solid var(--mineral-border);
            border-radius: var(--mineral-radius-lg);
            transform: translateZ(0);
        }
        .app-phone-shell {
            height: 100%;
            min-height: 0;
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BottomNavRouterExample {
    protected readonly links = [
        {id: 'home', label: 'Home', icon: mHomeIcon, badge: undefined, badgeLabel: undefined},
        {id: 'search', label: 'Search', icon: mSearchIcon, badge: undefined, badgeLabel: undefined},
        {id: 'inbox', label: 'Inbox', icon: mBellIcon, badge: 12, badgeLabel: '12 unread'},
        {id: 'me', label: 'Me', icon: mUserIcon, badge: true, badgeLabel: 'Profile incomplete'},
    ]
    protected readonly section = signal('home')

    protected go(event: Event, id: string): void {
        event.preventDefault()
        this.section.set(id)
    }
}
