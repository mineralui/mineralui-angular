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
            /* Mixed with --mineral-text, which follows the mode: at least 5.4 : 1 on the stronger tint in both modes. */
            --mineral-badge-bg-opacity: 0.28;
            --mineral-badge-text-success: color-mix(in srgb, var(--mineral-success) 40%, var(--mineral-text));
            --mineral-badge-text-error: color-mix(in srgb, var(--mineral-error) 40%, var(--mineral-text));
            --mineral-badge-text-warning: color-mix(in srgb, var(--mineral-warning) 40%, var(--mineral-text));
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BadgeTokensExample {}
