import {ChangeDetectionStrategy, Component} from '@angular/core'
import {MButton} from '@banzamel/mineralui-angular/controls/button'
import {mBoltIcon, MIcon} from '@banzamel/mineralui-angular/icons'
import {MInline} from '@banzamel/mineralui-angular/layout/inline'

@Component({
    selector: 'app-button-gradient',
    imports: [MButton, MIcon, MInline],
    template: `
        <m-inline>
            <!-- Default fill: a gradient from the button color towards the news accent. -->
            <button mButton variant="gradient" size="2xl">Start free trial</button>
            <button mButton variant="gradient" color="success" size="xl">Get started</button>
        </m-inline>
        <!-- Custom fill and halo, scoped to one wrapper (neither token is set on :root). -->
        <m-inline class="app-button-gradient-custom">
            <button mButton variant="gradient" size="2xl"><m-icon mStart [icon]="boltIcon" />Launch the app</button>
        </m-inline>
    `,
    styles: `
        :host {
            display: grid;
            gap: var(--mineral-spacing-lg);
        }

        .app-button-gradient-custom {
            --mineral-button-gradient: linear-gradient(120deg, #6366f1 0%, #ec4899 100%);
            --mineral-button-glow: 0 12px 32px rgba(236, 72, 153, 0.35);
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ButtonGradientExample {
    protected readonly boltIcon = mBoltIcon
}
