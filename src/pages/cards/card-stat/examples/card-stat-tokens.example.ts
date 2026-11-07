import {ChangeDetectionStrategy, Component} from '@angular/core'
import {MCardStat} from '@banzamel/mineralui-angular/cards/card-stat'
import {mChartIcon, MIcon} from '@banzamel/mineralui-angular/icons'

@Component({
    selector: 'app-card-stat-tokens',
    imports: [MCardStat, MIcon],
    template: `
        <div class="app-card-stat-tokens">
            <m-card-stat label="Default" value="48" [trend]="12" color="success">
                <m-icon mCardStatIcon [icon]="chartIcon" />
            </m-card-stat>
            <!-- The tokens are inherited: set them on a wrapper, a page section or :root. -->
            <m-card-stat class="app-card-stat-themed" label="Themed" value="48" [trend]="12" color="success">
                <m-icon mCardStatIcon [icon]="chartIcon" />
            </m-card-stat>
        </div>
    `,
    styles: `
        .app-card-stat-tokens {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
            gap: 16px;
        }

        .app-card-stat-themed {
            --mineral-stat-value-size: 2.5rem;
            --mineral-stat-value-color: var(--mineral-primary);
            --mineral-stat-icon-bg: var(--mineral-primary);
            --mineral-stat-icon-color: #fff;
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CardStatTokensExample {
    protected readonly chartIcon = mChartIcon
}
