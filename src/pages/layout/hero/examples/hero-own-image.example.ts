import {ChangeDetectionStrategy, Component} from '@angular/core'
import {MHero, MHeroImage} from '@banzamel/mineralui-angular/layout/hero'
import {MImage} from '@banzamel/mineralui-angular/media/image'
import {MHeading} from '@banzamel/mineralui-angular/typography/heading'
import {MText} from '@banzamel/mineralui-angular/typography/text'

@Component({
    selector: 'app-hero-own-image',
    imports: [MHeading, MHero, MHeroImage, MImage, MText],
    template: `
        <!-- Your own image (NgOptimizedImage, srcset, a skeleton) instead of the image URL; text at the bottom. -->
        <header mHero scrim="bottom" align="end" [minHeight]="360">
            <m-image mHeroImage skeleton>
                <img
                    src="img/hero/banner-light-1200.jpg"
                    srcset="img/hero/banner-light-800.jpg 800w, img/hero/banner-light-1200.jpg 1200w"
                    sizes="100vw"
                    alt=""
                />
            </m-image>
            <h3 mHeading [size]="2" tone="inherit">Offices in six cities</h3>
            <p mText tone="inherit">Desks, meeting rooms and a kitchen that never runs out of coffee.</p>
        </header>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class HeroOwnImageExample {}
