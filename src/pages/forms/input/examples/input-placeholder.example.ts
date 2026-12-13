import {ChangeDetectionStrategy, Component} from '@angular/core'
import {MInput} from '@banzamel/mineralui-angular/inputs/input'
import {MStack} from '@banzamel/mineralui-angular/layout/stack'

@Component({
    selector: 'app-input-placeholder',
    imports: [MInput, MStack],
    template: `
        <m-stack align="start">
            <m-input label="Default placeholder" placeholder="Enter your email..." />
            <!-- The token is inherited: set it on a wrapper, a form or :root. -->
            <m-input class="app-input-placeholder-brand" label="Own placeholder" placeholder="Enter your email..." />
        </m-stack>
    `,
    styles: `
        .app-input-placeholder-brand {
            --mineral-field-placeholder: color-mix(in srgb, var(--mineral-primary) 55%, var(--mineral-text));
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class InputPlaceholderExample {}
