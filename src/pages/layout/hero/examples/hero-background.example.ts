import {ChangeDetectionStrategy, Component} from '@angular/core'
import {MButton} from '@banzamel/mineralui-angular/controls/button'
import {MHero} from '@banzamel/mineralui-angular/layout/hero'
import {MInline} from '@banzamel/mineralui-angular/layout/inline'
import {MHeading} from '@banzamel/mineralui-angular/typography/heading'
import {MText} from '@banzamel/mineralui-angular/typography/text'

@Component({
    selector: 'app-hero-background',
    imports: [MButton, MHeading, MHero, MInline, MText],
    template: `
        <!-- Full-bleed photo; the scrim darkens it so the white text stays readable. -->
        <section mHero image="https://picsum.photos/seed/mineral-hero/1600/900" scrim="left" [minHeight]="360">
            <h3 mHeading [size]="2" tone="inherit">Build the launcher your team opens first</h3>
            <p mText tone="inherit">One framework for the landing page, the dashboard and everything in between.</p>
            <m-inline>
                <button mButton variant="gradient" size="xl">Get started</button>
            </m-inline>
        </section>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroBackgroundExample {}
