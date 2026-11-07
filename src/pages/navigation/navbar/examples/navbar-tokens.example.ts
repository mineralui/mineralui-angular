import {ChangeDetectionStrategy, Component} from '@angular/core'
import {MButton} from '@banzamel/mineralui-angular/controls/button'
import {MNavbar, MNavbarBrand, MNavbarNavs} from '@banzamel/mineralui-angular/layout/navbar'
import {MNavs} from '@banzamel/mineralui-angular/layout/navs'
import {MText} from '@banzamel/mineralui-angular/typography/text'

@Component({
    selector: 'app-navbar-tokens',
    imports: [MButton, MNavbar, MNavbarBrand, MNavbarNavs, MNavs, MText],
    template: `
        <!-- The tokens are inherited: set them on a wrapper, a page section or :root. -->
        <div class="app-navbar-themed">
            <nav mNavbar aria-label="Themed">
                <strong mNavbarBrand mText weight="bold">Acme</strong>
                <ng-template mNavbarNavs let-orientation>
                    <m-navs [orientation]="orientation" [items]="links" />
                </ng-template>
                <button mButton size="sm" color="light">Sign in</button>
            </nav>
        </div>
    `,
    styles: `
        .app-navbar-themed {
            --mineral-navbar-bg: linear-gradient(
                90deg,
                rgba(var(--mineral-primary-rgb), 1),
                rgba(var(--mineral-news-rgb), 1)
            );
            --mineral-navbar-text: #fff;
            --mineral-navbar-shadow: 0 8px 24px rgba(var(--mineral-primary-rgb), 0.35);
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class NavbarTokensExample {
    protected readonly links = [
        {href: '#overview', label: 'Overview', current: true},
        {href: '#pricing', label: 'Pricing'},
        {href: '#blog', label: 'Blog'},
    ]
}
