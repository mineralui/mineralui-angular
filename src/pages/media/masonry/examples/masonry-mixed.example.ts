import {ChangeDetectionStrategy, Component} from '@angular/core'
import {MCard, MCardBody} from '@banzamel/mineralui-angular/cards/card'
import {MMasonry} from '@banzamel/mineralui-angular/media/masonry'
import {MMasonryItem} from '@banzamel/mineralui-angular/media/masonry-item'
import {MHeading} from '@banzamel/mineralui-angular/typography/heading'
import {MText} from '@banzamel/mineralui-angular/typography/text'

@Component({
    selector: 'app-masonry-mixed',
    imports: [MCard, MCardBody, MHeading, MMasonry, MMasonryItem, MText],
    template: `
        <m-masonry [columns]="3">
            <m-masonry-item
                src="img/media/landscapes/mountain-lake.jpg"
                alt="Mountain lake"
                interactive
                imageClickEffect="zoom"
            >
                <h5 mHeading>Mountain lake</h5>
                <span mText tone="muted" size="sm" mMasonryItemFooter>Saved by 24 people</span>
            </m-masonry-item>
            <m-card padded color="info">
                <m-card-body>
                    <h5 mHeading>Weekly picks</h5>
                    <p mText tone="muted" size="sm">Six places our editors could not stop talking about this week.</p>
                </m-card-body>
            </m-card>
            <m-masonry-item src="img/media/landscapes/forest-path.jpg" alt="Forest path" [height]="320" />
            <m-card padded color="success">
                <m-card-body>
                    <p mText>“The best trail of the season — go early, the light is unreal.”</p>
                    <p mText tone="muted" size="sm">— Ewa, trail runner</p>
                </m-card-body>
            </m-card>
            <m-masonry-item src="img/media/landscapes/autumn-road.jpg" alt="Autumn road" imageClickEffect="dim" />
        </m-masonry>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class MasonryMixedExample {}
