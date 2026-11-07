import {ChangeDetectionStrategy, Component} from '@angular/core'
import {MCardTile} from '@banzamel/mineralui-angular/cards/card-tile'
import {mFolderIcon, MIcon} from '@banzamel/mineralui-angular/icons'

@Component({
    selector: 'app-card-tile-tokens',
    imports: [MCardTile, MIcon],
    template: `
        <div class="app-card-tile-tokens">
            <m-card-tile heading="Default" description="var(--mineral-surface)">
                <m-icon mStart [icon]="folderIcon" />
            </m-card-tile>
            <!-- The token is inherited: set it on a wrapper, a page section or :root. -->
            <m-card-tile class="app-card-tile-themed" heading="Themed" description="--mineral-card-tile-bg">
                <m-icon mStart [icon]="folderIcon" />
            </m-card-tile>
        </div>
    `,
    styles: `
        .app-card-tile-tokens {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
            gap: 16px;
        }

        .app-card-tile-themed {
            --mineral-card-tile-bg: linear-gradient(
                180deg,
                rgba(var(--mineral-primary-rgb), 0.14),
                var(--mineral-surface)
            );
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CardTileTokensExample {
    protected readonly folderIcon = mFolderIcon
}
