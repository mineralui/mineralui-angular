import {ChangeDetectionStrategy, Component} from '@angular/core'
import {MButton} from '@banzamel/mineralui-angular/controls/button'
import {MBadge} from '@banzamel/mineralui-angular/feedback/badge'
import {MInline} from '@banzamel/mineralui-angular/layout/inline'
import {MSimpleGrid} from '@banzamel/mineralui-angular/layout/simple-grid'
import {MStack} from '@banzamel/mineralui-angular/layout/stack'
import {MSurface} from '@banzamel/mineralui-angular/layout/surface'
import {MAvatar} from '@banzamel/mineralui-angular/media/avatar'
import {MHeading} from '@banzamel/mineralui-angular/typography/heading'
import {MText} from '@banzamel/mineralui-angular/typography/text'

@Component({
    selector: 'app-surface-brand',
    imports: [MAvatar, MBadge, MButton, MHeading, MInline, MSimpleGrid, MStack, MSurface, MText],
    template: `
        <m-simple-grid [columns]="2" minItemWidth="260px">
            <!-- Primary by default. -->
            <section mSurface tone="brand">
                <m-stack spacing="sm">
                    <m-inline>
                        <m-avatar name="Ada Lovelace" size="sm" />
                        <h3 mHeading [size]="5">Pro plan</h3>
                        <m-badge size="sm">New</m-badge>
                    </m-inline>
                    <p mText tone="muted" size="sm">Everything inside switches to the on-colour.</p>
                    <m-inline>
                        <button mButton size="sm">Upgrade</button>
                        <button mButton size="sm" variant="outlined">Compare</button>
                        <button mButton size="sm" variant="ghost">Later</button>
                        <button mButton size="sm" variant="secondary">Details</button>
                    </m-inline>
                </m-stack>
            </section>
            <!-- Another accent: an m-color-* class on the surface. -->
            <section mSurface tone="brand" class="m-color-success">
                <m-stack spacing="sm">
                    <m-inline>
                        <h3 mHeading [size]="5">Payments on</h3>
                        <m-badge size="sm" color="success">Live</m-badge>
                    </m-inline>
                    <p mText tone="muted" size="sm">Payouts every Monday.</p>
                    <m-inline>
                        <button mButton size="sm">Open dashboard</button>
                        <button mButton size="sm" variant="outlined">Settings</button>
                    </m-inline>
                </m-stack>
            </section>
        </m-simple-grid>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SurfaceBrandExample {}
