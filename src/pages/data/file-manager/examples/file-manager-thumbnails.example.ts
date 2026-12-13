import {ChangeDetectionStrategy, Component, signal} from '@angular/core'
import {MFileManager, MFileManagerPreview} from '@banzamel/mineralui-angular/data/file-manager'
import type {MFileManagerNode, MFileManagerView} from '@banzamel/mineralui-angular/data/file-manager'
import {MImage} from '@banzamel/mineralui-angular/media/image'
import {MText} from '@banzamel/mineralui-angular/typography/text'

const PHOTOS: readonly MFileManagerNode[] = [
    {
        id: 'trips',
        label: 'Trips',
        kind: 'folder',
        children: [
            {id: 'beach', label: 'beach.jpg', size: 1_840_000, thumbnail: 'img/data/file-beach.jpg'},
            {id: 'forest', label: 'forest.jpg', size: 2_260_000, thumbnail: 'img/data/file-forest.jpg'},
            {id: 'krakow', label: 'krakow.jpg', size: 1_420_000, thumbnail: 'img/cards/tile-krakow.jpg'},
            {id: 'lisbon', label: 'lisbon.jpg', size: 1_610_000, thumbnail: 'img/cards/tile-lisbon.jpg'},
            {id: 'reykjavik', label: 'reykjavik.jpg', size: 1_980_000, thumbnail: 'img/cards/tile-reykjavik.jpg'},
            // A broken URL: the item falls back to its icon.
            {id: 'missing', label: 'missing.jpg', size: 900_000, thumbnail: 'img/data/no-such-file.jpg'},
            {id: 'itinerary', label: 'itinerary.pdf', size: 214_000},
        ],
    },
]

// Thumbnails in the list / grid and the preview next to the list from 640 px of component width.
@Component({
    selector: 'app-file-manager-thumbnails',
    imports: [MFileManager, MFileManagerPreview, MImage, MText],
    template: `
        <m-file-manager
            thumbnails
            previewPosition="side"
            [items]="files"
            [showSidebar]="false"
            [(folderId)]="folderId"
            [(selected)]="selected"
            [(view)]="view"
        >
            <ng-template mFileManagerPreview let-node>
                @if (node.thumbnail) {
                    <m-image ratio="4:3" fallback="img/media/image-fallback.jpg">
                        <img [src]="node.thumbnail" [alt]="node.label" />
                    </m-image>
                } @else {
                    <span mText tone="muted">No preview for {{ node.label }}</span>
                }
            </ng-template>
        </m-file-manager>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FileManagerThumbnailsExample {
    protected readonly files = PHOTOS
    protected readonly folderId = signal<string | null>('trips')
    protected readonly selected = signal<string | null>('beach')
    protected readonly view = signal<MFileManagerView>('grid')
}
