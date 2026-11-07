import {ChangeDetectionStrategy, Component, signal} from '@angular/core'
import {MButton} from '@banzamel/mineralui-angular/controls/button'
import {MToggle} from '@banzamel/mineralui-angular/controls/toggle'
import {MFloatingPanel, MFloatingPanelActions} from '@banzamel/mineralui-angular/layout/floating-panel'
import {MInline} from '@banzamel/mineralui-angular/layout/inline'
import {MStack} from '@banzamel/mineralui-angular/layout/stack'
import {MText} from '@banzamel/mineralui-angular/typography/text'

@Component({
    selector: 'app-floating-panel-controlled',
    imports: [MButton, MFloatingPanel, MFloatingPanelActions, MInline, MStack, MText, MToggle],
    template: `
        <m-stack>
            <m-inline>
                <button mButton variant="secondary" size="sm" (click)="collapsed.set(!collapsed())">
                    {{ collapsed() ? 'Show filters' : 'Hide filters' }}
                </button>
                <span mText tone="muted" size="sm">collapsed: {{ collapsed() }}</span>
            </m-inline>
            <div class="app-scene">
                <m-floating-panel
                    heading="Filters"
                    [width]="280"
                    [backdropBlur]="false"
                    collapsible
                    [(collapsed)]="collapsed"
                >
                    <button mFloatingPanelActions mButton variant="ghost" size="sm" (click)="reset()">Reset</button>
                    <m-stack>
                        <m-toggle [(checked)]="roads">Roads</m-toggle>
                        <m-toggle [(checked)]="parks">Parks</m-toggle>
                        <m-toggle [(checked)]="transit">Transit</m-toggle>
                        <p mText tone="muted" size="sm">
                            The scene behind stays interactive: no focus trap, no scroll lock.
                        </p>
                    </m-stack>
                </m-floating-panel>
            </div>
        </m-stack>
    `,
    styles: `
        .app-scene {
            position: relative;
            height: 340px;
            overflow: hidden;
            border: 1px solid var(--mineral-border);
            border-radius: var(--mineral-radius-lg);
            background-image:
                repeating-linear-gradient(0deg, transparent 0 39px, var(--mineral-border) 39px 40px),
                repeating-linear-gradient(90deg, transparent 0 39px, var(--mineral-border) 39px 40px);
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FloatingPanelControlledExample {
    protected readonly collapsed = signal(false)
    protected readonly roads = signal(true)
    protected readonly parks = signal(true)
    protected readonly transit = signal(false)

    protected reset(): void {
        this.roads.set(true)
        this.parks.set(true)
        this.transit.set(false)
    }
}
