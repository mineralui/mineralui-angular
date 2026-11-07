import {ChangeDetectionStrategy, Component} from '@angular/core'
import {MCard, MCardBody, MCardHeader} from '@banzamel/mineralui-angular/cards/card'
import {MHeading} from '@banzamel/mineralui-angular/typography/heading'
import {MText} from '@banzamel/mineralui-angular/typography/text'

@Component({
    selector: 'app-card-tokens',
    imports: [MCard, MCardBody, MCardHeader, MHeading, MText],
    template: `
        <div class="app-card-tokens">
            <m-card>
                <m-card-header><h3 mHeading [size]="5">Default</h3></m-card-header>
                <m-card-body><p mText tone="muted">No tokens set — the tone colour and the gleam.</p></m-card-body>
            </m-card>
            <!-- The tokens are inherited: set them on a wrapper, a page section or :root. -->
            <div class="app-card-tokens-themed">
                <m-card>
                    <m-card-header><h3 mHeading [size]="5">Themed</h3></m-card-header>
                    <m-card-body
                        ><p mText tone="muted">Background, border, shadow and header from tokens.</p></m-card-body
                    >
                </m-card>
            </div>
        </div>
    `,
    styles: `
        .app-card-tokens {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
            gap: 16px;
        }

        .app-card-tokens-themed {
            --mineral-card-bg: linear-gradient(160deg, rgba(var(--mineral-primary-rgb), 0.16), var(--mineral-surface));
            --mineral-card-border: 1px solid rgba(var(--mineral-primary-rgb), 0.4);
            --mineral-card-shadow: 0 12px 32px rgba(15, 23, 42, 0.18);
            --mineral-card-header-bg: rgba(var(--mineral-primary-rgb), 0.12);
            --mineral-card-header-min-height: 64px;
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CardTokensExample {}
