import {ChangeDetectionStrategy, Component} from '@angular/core'
import {MCard, MCardBody, MCardHeader} from '@banzamel/mineralui-angular/cards/card'
import {MHeading} from '@banzamel/mineralui-angular/typography/heading'
import {MText} from '@banzamel/mineralui-angular/typography/text'

@Component({
    selector: 'app-card-contrast',
    imports: [MCard, MCardBody, MCardHeader, MHeading, MText],
    template: `
        <div class="app-card-contrast">
            <m-card>
                <m-card-header><h3 mHeading [size]="5">Default</h3></m-card-header>
                <m-card-body><p mText tone="muted">Theme border and tone colour.</p></m-card-body>
            </m-card>
            <!-- Set on a wrapper, a page section or :root; field borders keep --mineral-border. -->
            <div class="app-card-contrast-strong">
                <m-card>
                    <m-card-header><h3 mHeading [size]="5">Higher contrast</h3></m-card-header>
                    <m-card-body><p mText tone="muted">Border at least 3 : 1 to the card and the page.</p></m-card-body>
                </m-card>
            </div>
        </div>
    `,
    styles: `
        .app-card-contrast {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
            gap: 16px;
        }

        /* The text colour mixed into the surface: 3.2 : 1 (light) / 5 : 1 (dark) against the page and the card. */
        .app-card-contrast-strong {
            --mineral-card-border: 1px solid color-mix(in srgb, var(--mineral-text) 55%, var(--mineral-surface));
            --mineral-card-bg: var(--mineral-surface);
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CardContrastExample {}
