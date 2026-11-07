import {ChangeDetectionStrategy, Component} from '@angular/core'
import {MSimpleGrid} from '@banzamel/mineralui-angular/layout/simple-grid'
import {MSurface} from '@banzamel/mineralui-angular/layout/surface'
import {MText} from '@banzamel/mineralui-angular/typography/text'

@Component({
    selector: 'app-simple-grid-responsive',
    imports: [MSimpleGrid, MSurface, MText],
    template: `
        <!-- 1 column on phones, 2 from 768 px, 4 from 1280 px; sm and lg inherit the step below. -->
        <m-simple-grid [columns]="{base: 1, md: 2, xl: 4}">
            @for (tile of tiles; track tile) {
                <div mSurface>
                    <p mText weight="semibold">{{ tile }}</p>
                    <p mText tone="muted" size="sm">Mobile-first column counts.</p>
                </div>
            }
        </m-simple-grid>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SimpleGridResponsiveExample {
    protected readonly tiles = ['Analytics', 'Billing', 'Team', 'Settings']
}
