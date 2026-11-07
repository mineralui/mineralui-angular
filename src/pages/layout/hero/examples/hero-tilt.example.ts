import {ChangeDetectionStrategy, Component} from '@angular/core'
import {MButton} from '@banzamel/mineralui-angular/controls/button'
import {MHero} from '@banzamel/mineralui-angular/layout/hero'
import {MInline} from '@banzamel/mineralui-angular/layout/inline'
import {MHeading} from '@banzamel/mineralui-angular/typography/heading'
import {MText} from '@banzamel/mineralui-angular/typography/text'

@Component({
    selector: 'app-hero-tilt',
    imports: [MButton, MHeading, MHero, MInline, MText],
    template: `
        <!-- Product screenshot tilted on the gradient, copy on the left. -->
        <section
            mHero
            tilt
            image="https://picsum.photos/seed/mineral-dashboard/1200/800"
            imageAlt="Dashboard preview"
            [minHeight]="360"
        >
            <h3 mHeading [size]="2">Every number your team needs, on one screen</h3>
            <p mText tone="muted">Charts, tables and alerts that stay in sync with your data.</p>
            <m-inline>
                <button mButton variant="gradient" size="xl">Start free trial</button>
            </m-inline>
        </section>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroTiltExample {}
