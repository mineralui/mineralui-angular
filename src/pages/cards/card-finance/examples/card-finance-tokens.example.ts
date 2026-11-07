import {ChangeDetectionStrategy, Component} from '@angular/core'
import {MCardFinance} from '@banzamel/mineralui-angular/cards/card-finance'
import {MIcon, mWalletIcon} from '@banzamel/mineralui-angular/icons'

@Component({
    selector: 'app-card-finance-tokens',
    imports: [MCardFinance, MIcon],
    template: `
        <div class="app-card-finance-tokens">
            <m-card-finance label="Default" value="$24,500" [change]="12.5" [sparkline]="sparkline">
                <m-icon mCardFinanceIcon [icon]="walletIcon" />
            </m-card-finance>
            <!-- The token is inherited: set it on a wrapper, a page section or :root. -->
            <m-card-finance
                class="app-card-finance-themed"
                label="Themed"
                value="$24,500"
                [change]="12.5"
                [sparkline]="sparkline"
            >
                <m-icon mCardFinanceIcon [icon]="walletIcon" />
            </m-card-finance>
        </div>
    `,
    styles: `
        .app-card-finance-tokens {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
            gap: 16px;
        }

        .app-card-finance-themed {
            --mineral-card-finance-bg: linear-gradient(
                160deg,
                rgba(var(--mineral-success-rgb), 0.2),
                var(--mineral-surface) 65%
            );
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CardFinanceTokensExample {
    protected readonly walletIcon = mWalletIcon
    protected readonly sparkline = [12, 15, 13, 18, 22, 20, 24, 28, 26, 31]
}
