import {ChangeDetectionStrategy, Component} from '@angular/core'
import {MBadge} from '@banzamel/mineralui-angular/feedback/badge'

@Component({
    selector: 'app-badge-tokens',
    imports: [MBadge],
    template: `
        <div class="app-badge-row">
            <m-badge color="success">Paid</m-badge>
            <m-badge color="error">Overdue</m-badge>
            <m-badge color="warning">Pending</m-badge>
        </div>
        <!-- The tokens are inherited: set them on a wrapper, a page section or :root. -->
        <div class="app-badge-row app-badge-themed">
            <m-badge color="success">Paid</m-badge>
            <m-badge color="error">Overdue</m-badge>
            <m-badge color="warning">Pending</m-badge>
        </div>
    `,
    styles: `
        .app-badge-row {
            display: flex;
            flex-wrap: wrap;
            gap: 12px;
            margin-bottom: 12px;
        }

        .app-badge-themed {
            --mineral-badge-bg-opacity: 0.28;
            --mineral-badge-text-success: rgba(21, 128, 61, 1);
            --mineral-badge-text-error: rgba(185, 28, 28, 1);
            --mineral-badge-text-warning: rgba(180, 83, 9, 1);
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BadgeTokensExample {}
