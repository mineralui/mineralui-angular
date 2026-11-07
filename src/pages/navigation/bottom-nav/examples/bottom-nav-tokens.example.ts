import {ChangeDetectionStrategy, Component, signal} from '@angular/core'
import {mBellIcon, mHomeIcon, mSearchIcon, mUserIcon} from '@banzamel/mineralui-angular/icons'
import {MAppShell, MBody} from '@banzamel/mineralui-angular/layout/app-shell'
import {MBottomNav} from '@banzamel/mineralui-angular/layout/bottom-nav'
import type {MBottomNavItem} from '@banzamel/mineralui-angular/layout/bottom-nav'
import {MText} from '@banzamel/mineralui-angular/typography/text'

@Component({
    selector: 'app-bottom-nav-tokens',
    imports: [MAppShell, MBody, MBottomNav, MText],
    template: `
        <!-- The tokens are inherited: set them on a wrapper, a page section or :root. -->
        <div class="app-phone app-bottom-nav-themed">
            <m-app-shell class="app-phone-shell">
                <m-body><p mText tone="muted" size="sm">Themed bar</p></m-body>
                <nav mBottomNav label="Demo navigation" [items]="items" [(value)]="section"></nav>
            </m-app-shell>
        </div>
    `,
    styles: `
        .app-bottom-nav-themed {
            --mineral-bottom-nav-bg: linear-gradient(90deg, #312e81 0%, #1e1b4b 100%);
            --mineral-bottom-nav-text: rgba(226, 232, 240, 0.85);
            --mineral-bottom-nav-item-active-bg: rgba(255, 255, 255, 0.14);
            --mineral-bottom-nav-item-active-text: #fff;
            --mineral-bottom-nav-border: none;
        }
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
export class BottomNavTokensExample {
    protected readonly items: readonly MBottomNavItem[] = [
        {value: 'home', label: 'Home', icon: mHomeIcon},
        {value: 'search', label: 'Search', icon: mSearchIcon},
        {value: 'alerts', label: 'Alerts', icon: mBellIcon, badge: 3},
        {value: 'profile', label: 'Profile', icon: mUserIcon},
    ]
    protected readonly section = signal<string | undefined>('search')
}
