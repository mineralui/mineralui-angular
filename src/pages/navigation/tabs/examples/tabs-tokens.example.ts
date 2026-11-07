import {ChangeDetectionStrategy, Component, signal} from '@angular/core'
import {MTabs} from '@banzamel/mineralui-angular/layout/tabs'
import type {MTabsItem} from '@banzamel/mineralui-angular/layout/tabs'

@Component({
    selector: 'app-tabs-tokens',
    imports: [MTabs],
    template: `
        <!-- The token is inherited: set it on a wrapper, a page section or :root. An RGB triplet, so the tints
             (pill fill, ripple) follow it too. -->
        <div class="app-tabs-accent">
            <m-tabs ariaLabel="Accent underline" [items]="items" [(value)]="value" />
            <m-tabs ariaLabel="Accent pills" variant="pills" [items]="items" [(value)]="value" />
        </div>
    `,
    styles: `
        .app-tabs-accent {
            --mineral-tabs-accent-rgb: var(--mineral-news-rgb);
            display: grid;
            gap: 16px;
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TabsTokensExample {
    protected readonly items: readonly MTabsItem[] = [
        {value: 'overview', label: 'Overview'},
        {value: 'activity', label: 'Activity'},
        {value: 'settings', label: 'Settings'},
    ]
    protected readonly value = signal('overview')
}
