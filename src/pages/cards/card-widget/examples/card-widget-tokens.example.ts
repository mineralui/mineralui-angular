import {ChangeDetectionStrategy, Component} from '@angular/core'
import {MCardWidget} from '@banzamel/mineralui-angular/cards/card-widget'

@Component({
    selector: 'app-card-widget-tokens',
    imports: [MCardWidget],
    template: `
        <div class="app-card-widget-tokens">
            <m-card-widget heading="Default" value="$12,480" [trend]="8.2" />
            <!-- The token is inherited: set it on a wrapper, a page section or :root. -->
            <m-card-widget class="app-card-widget-themed" heading="Themed" value="$12,480" [trend]="8.2" />
        </div>
    `,
    styles: `
        .app-card-widget-tokens {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
            gap: 16px;
        }

        .app-card-widget-themed {
            --mineral-card-widget-bg: linear-gradient(
                135deg,
                rgba(var(--mineral-info-rgb), 0.22),
                var(--mineral-surface) 70%
            );
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CardWidgetTokensExample {}
