import {ChangeDetectionStrategy, Component} from '@angular/core'
import {MContainer} from '@banzamel/mineralui-angular/layout/container'
import {MText} from '@banzamel/mineralui-angular/typography/text'

@Component({
    selector: 'app-container-wide-token',
    imports: [MContainer, MText],
    template: `
        <!-- The token is inherited: set it on a wrapper, a page section or :root. -->
        <div class="app-container-narrow-wide">
            <m-container size="wide" class="app-container-frame">
                <p mText tone="muted">size="wide" capped at 480px by --mineral-container-wide</p>
            </m-container>
        </div>
    `,
    styles: `
        .app-container-narrow-wide {
            --mineral-container-wide: 480px;
        }

        .app-container-frame {
            border: 1px dashed var(--mineral-border);
            border-radius: var(--mineral-radius-md);
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ContainerWideTokenExample {}
