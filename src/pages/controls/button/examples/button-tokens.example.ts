import {ChangeDetectionStrategy, Component} from '@angular/core'
import {MButton} from '@banzamel/mineralui-angular/controls/button'

@Component({
    selector: 'app-button-tokens',
    imports: [MButton],
    template: `
        <div class="app-button-row">
            <button mButton>Default text</button>
            <button mButton color="success">Default text</button>
            <!-- The token is inherited: set it on a wrapper, a page section or :root. -->
            <span class="app-button-brand-text">
                <button mButton>Custom text</button>
                <button mButton color="success">Custom text</button>
            </span>
        </div>
    `,
    styles: `
        .app-button-row,
        .app-button-brand-text {
            display: flex;
            flex-wrap: wrap;
            gap: 12px;
        }

        /* Overrides the readable default of every colour: check the contrast with each fill you use. */
        .app-button-brand-text {
            --mineral-filled-text: rgba(254, 243, 199, 1);
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ButtonTokensExample {}
