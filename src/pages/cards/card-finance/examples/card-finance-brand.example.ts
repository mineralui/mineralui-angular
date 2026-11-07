import {ChangeDetectionStrategy, Component} from '@angular/core'
import {MCardFinance} from '@banzamel/mineralui-angular/cards/card-finance'
import {MIcon, mWalletIcon} from '@banzamel/mineralui-angular/icons'

@Component({
    selector: 'app-card-finance-brand',
    imports: [MCardFinance, MIcon],
    template: `
        <div class="app-card-finance-brand">
            <m-card-finance
                tone="brand"
                label="Revenue"
                currency="USD"
                value="$48,210"
                changeLabel="vs last month"
                [change]="12.4"
                [sparkline]="[12, 14, 13, 17, 19, 22, 21, 26]"
            >
                <m-icon mCardFinanceIcon [icon]="walletIcon" />
            </m-card-finance>
            <m-card-finance
                tone="brand"
                color="info"
                label="Refunds"
                value="$1,920"
                changeLabel="vs last month"
                [change]="-3.1"
                [sparkline]="[9, 8, 9, 7, 6, 7, 5, 5]"
            />
        </div>
    `,
    styles: `
        .app-card-finance-brand {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
            gap: 16px;
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CardFinanceBrandExample {
    protected readonly walletIcon = mWalletIcon
}
