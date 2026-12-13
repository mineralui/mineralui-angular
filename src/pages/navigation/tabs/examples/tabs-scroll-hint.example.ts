import {ChangeDetectionStrategy, Component, signal} from '@angular/core'
import {MTabs} from '@banzamel/mineralui-angular/layout/tabs'
import type {MTabsItem} from '@banzamel/mineralui-angular/layout/tabs'

@Component({
    selector: 'app-tabs-scroll-hint',
    imports: [MTabs],
    template: `
        <!-- scrollHint fades the edges that hide more tabs — a cue that does not depend on the system scrollbar,
             which touch devices hide. Scroll the list: the fade follows. -->
        <div class="doc-tabs-narrow">
            <m-tabs size="sm" scrollHint ariaLabel="Competition" [items]="sections" [(value)]="section" />
        </div>
    `,
    styles: `
        .doc-tabs-narrow {
            max-width: 320px;
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TabsScrollHintExample {
    protected readonly sections: readonly MTabsItem[] = [
        {value: 'overview', label: 'Overview'},
        {value: 'events', label: 'Competition events'},
        {value: 'entries', label: 'Entries'},
        {value: 'officials', label: 'Officials'},
        {value: 'results', label: 'Results'},
    ]
    protected readonly section = signal('entries')
}
