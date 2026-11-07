import {ChangeDetectionStrategy, Component} from '@angular/core'
import {MButton} from '@banzamel/mineralui-angular/controls/button'

@Component({
    selector: 'app-button-tokens',
    imports: [MButton],
    template: `
        <div class="app-button-row">
            <button mButton color="warning">Default text</button>
            <button mButton color="light">Default text</button>
            <!-- The token is inherited: set it on a wrapper, a page section or :root. -->
            <span class="app-button-dark-text">
                <button mButton color="warning">Dark text</button>
                <button mButton color="light">Dark text</button>
            </span>
        </div>
    `,
    styles: `
        .app-button-row,
        .app-button-dark-text {
            display: flex;
            flex-wrap: wrap;
            gap: 12px;
        }

        .app-button-dark-text {
            --mineral-filled-text: rgba(15, 23, 42, 1);
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ButtonTokensExample {}
