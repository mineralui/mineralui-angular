import {ChangeDetectionStrategy, Component} from '@angular/core'
import {MButton} from '@banzamel/mineralui-angular/controls/button'
import {MBadge} from '@banzamel/mineralui-angular/feedback/badge'
import {mArrowRightIcon, MIcon} from '@banzamel/mineralui-angular/icons'
import {MHero} from '@banzamel/mineralui-angular/layout/hero'
import {MInline} from '@banzamel/mineralui-angular/layout/inline'
import {MHeading} from '@banzamel/mineralui-angular/typography/heading'
import {MText} from '@banzamel/mineralui-angular/typography/text'

@Component({
    selector: 'app-hero-gradient',
    imports: [MBadge, MButton, MHeading, MHero, MIcon, MInline, MText],
    template: `
        <section mHero color="news" [minHeight]="320">
            <m-badge color="news">New in 2.8</m-badge>
            <h3 mHeading [size]="2">Build the launcher your team opens first</h3>
            <p mText tone="muted">One framework for the landing page, the dashboard and everything in between.</p>
            <m-inline>
                <button mButton variant="gradient" size="xl">Get started<m-icon mEnd [icon]="arrowIcon" /></button>
                <button mButton variant="secondary" size="xl">View docs</button>
            </m-inline>
        </section>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroGradientExample {
    protected readonly arrowIcon = mArrowRightIcon
}
