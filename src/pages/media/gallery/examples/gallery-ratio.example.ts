import {ChangeDetectionStrategy, Component} from '@angular/core'
import {MGallery} from '@banzamel/mineralui-angular/media/gallery'
import type {MGalleryItem} from '@banzamel/mineralui-angular/media/gallery'

const SHOTS: readonly MGalleryItem[] = [
    {src: 'https://picsum.photos/seed/ratio-a/800/450', alt: 'Harbour at dawn'},
    {src: 'https://picsum.photos/seed/ratio-b/800/450', alt: 'Mountain road'},
    {src: 'https://picsum.photos/seed/ratio-c/800/450', alt: 'City lights'},
]

const MIXED: readonly MGalleryItem[] = [
    {src: 'https://picsum.photos/seed/ratio-d/600/800', alt: 'Portrait of a lighthouse'},
    {src: 'https://picsum.photos/seed/ratio-e/800/500', alt: 'Wide beach'},
    {src: 'https://picsum.photos/seed/ratio-f/600/600', alt: 'Square window'},
]

@Component({
    selector: 'app-gallery-ratio',
    imports: [MGallery],
    template: `
        <!-- 16:9 frames for screenshots and video stills. -->
        <m-gallery [items]="shots" ratio="16:9" />
        <!-- auto keeps the proportions of every image; contain shows each one whole on a faint tint. -->
        <m-gallery [items]="mixed" ratio="auto" />
        <m-gallery [items]="mixed" ratio="4:3" fit="contain" />
    `,
    styles: ':host { display: grid; gap: var(--mineral-spacing-lg); }',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class GalleryRatioExample {
    protected readonly shots = SHOTS
    protected readonly mixed = MIXED
}
