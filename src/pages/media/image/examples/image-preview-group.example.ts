import {ChangeDetectionStrategy, Component} from '@angular/core'
import {MImage} from '@banzamel/mineralui-angular/media/image'
import {MInline} from '@banzamel/mineralui-angular/layout/inline'

@Component({
    selector: 'app-image-preview-group',
    imports: [MImage, MInline],
    template: `
        <m-inline wrap="wrap">
            @for (photo of photos; track photo.seed) {
                <m-image
                    class="app-image-tile"
                    ratio="4:3"
                    rounded
                    shadow
                    preview
                    previewGroup="trip"
                    hoverEffect="zoom-dim"
                >
                    <img
                        [src]="'img/media/image-preview-' + photo.seed + '.jpg'"
                        [alt]="photo.alt"
                        [title]="photo.caption"
                        loading="lazy"
                    />
                </m-image>
            }
        </m-inline>
    `,
    styles: `
        .app-image-tile {
            width: 160px;
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ImagePreviewGroupExample {
    protected readonly photos = [
        {seed: 'a', alt: 'Harbour at dawn', caption: 'Day 1 — the harbour'},
        {seed: 'b', alt: 'Old town street', caption: 'Day 2 — old town'},
        {seed: 'c', alt: 'Coastal cliffs', caption: 'Day 3 — the cliffs'},
    ]
}
