import {ChangeDetectionStrategy, Component} from '@angular/core'
import {MCardTile} from '@banzamel/mineralui-angular/cards/card-tile'
import {MBadge} from '@banzamel/mineralui-angular/feedback/badge'

@Component({
    selector: 'app-card-tile-media',
    imports: [MBadge, MCardTile],
    template: `
        <div class="app-card-tile-media-grid">
            <!-- variant="media": no frame, the caption sits under the photo; hover outlines it and zooms the image. -->
            <m-card-tile
                variant="media"
                ratio="4:3"
                heading="Lisbon"
                description="Five days by the ocean"
                href="#lisbon"
                image="https://picsum.photos/seed/tile-lisbon/640/480"
                badge="12 photos"
                ribbon="New"
            />
            <m-card-tile
                variant="media"
                ratio="4:3"
                heading="Kraków"
                description="Old town weekend"
                color="error"
                href="#krakow"
                image="https://picsum.photos/seed/tile-krakow/640/480"
                [ribbon]="{label: 'Sale', color: 'warning'}"
            >
                <m-badge mCardTileBadge class="app-card-tile-discount" color="success" rounded>-20%</m-badge>
            </m-card-tile>
            <!-- Any variant and ratio work together; without media the badge (and a ribbon) sit on the tile itself. -->
            <m-card-tile
                ratio="1:1"
                heading="Reykjavík"
                description="Square frame, default variant"
                color="info"
                image="https://picsum.photos/seed/tile-reykjavik/480/480"
                [badge]="3"
            />
            <m-card-tile heading="Draft trip" description="No media yet" color="neutral" badge="Soon" />
        </div>
    `,
    styles: `
        .app-card-tile-media-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: var(--mineral-spacing-md);
            align-items: start;
        }

        /* Your own badge: a solid pill, readable on any photo. */
        .app-card-tile-discount.m-badge {
            background: var(--mineral-success);
            color: #fff;
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CardTileMediaExample {}
