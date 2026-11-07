import {ChangeDetectionStrategy, Component, signal} from '@angular/core'
import {MButton} from '@banzamel/mineralui-angular/controls/button'
import {mEyeIcon, mFilterIcon, MIcon, mSearchIcon} from '@banzamel/mineralui-angular/icons'
import {MFloatingPanel, MFloatingPanelActions} from '@banzamel/mineralui-angular/layout/floating-panel'
import {MInline} from '@banzamel/mineralui-angular/layout/inline'
import {MText} from '@banzamel/mineralui-angular/typography/text'

@Component({
    selector: 'app-floating-panel-scene',
    imports: [MButton, MFloatingPanel, MFloatingPanelActions, MIcon, MInline, MText],
    template: `
        <!-- The scene must be a positioned container: the panel uses position: absolute by default. -->
        <div class="app-scene">
            <m-floating-panel heading="Search" [width]="180">
                <button
                    mFloatingPanelActions
                    mButton
                    variant="ghost"
                    color="neutral"
                    size="sm"
                    iconOnly
                    aria-label="Filters"
                >
                    <m-icon [icon]="filterIcon" />
                </button>
                <m-inline>
                    <m-icon [icon]="searchIcon" />
                    <span mText size="sm">Warsaw, Old Town</span>
                </m-inline>
            </m-floating-panel>
            <m-floating-panel side="right" heading="Layers" [width]="220" collapsible [(collapsed)]="layersHidden">
                <m-inline>
                    <m-icon [icon]="eyeIcon" />
                    <span mText size="sm">3 layers visible</span>
                </m-inline>
            </m-floating-panel>
        </div>
    `,
    styles: `
        .app-scene {
            position: relative;
            height: 320px;
            overflow: hidden;
            border: 1px solid var(--mineral-border);
            border-radius: var(--mineral-radius-lg);
            background-image:
                linear-gradient(135deg, rgba(var(--mineral-primary-rgb), 0.35), rgba(var(--mineral-news-rgb), 0.35)),
                repeating-linear-gradient(0deg, transparent 0 39px, var(--mineral-border) 39px 40px),
                repeating-linear-gradient(90deg, transparent 0 39px, var(--mineral-border) 39px 40px);
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class FloatingPanelSceneExample {
    protected readonly filterIcon = mFilterIcon
    protected readonly searchIcon = mSearchIcon
    protected readonly eyeIcon = mEyeIcon
    protected readonly layersHidden = signal(true)
}
