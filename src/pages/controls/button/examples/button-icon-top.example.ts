import {ChangeDetectionStrategy, Component} from '@angular/core'
import {MButton} from '@banzamel/mineralui-angular/controls/button'
import {mBoltIcon, MIcon, mSearchIcon, mTagIcon} from '@banzamel/mineralui-angular/icons'
import {MInline} from '@banzamel/mineralui-angular/layout/inline'

@Component({
    selector: 'app-button-icon-top',
    imports: [MButton, MIcon, MInline],
    template: `
        <!-- iconPosition="top" stacks the [mStart] icon above the label: tool palettes, quick actions. -->
        <m-inline>
            <button mButton variant="secondary" iconPosition="top"><m-icon mStart [icon]="searchIcon" />Search</button>
            <button mButton variant="secondary" iconPosition="top"><m-icon mStart [icon]="boltIcon" />Boost</button>
            <button mButton variant="ghost" iconPosition="top"><m-icon mStart [icon]="tagIcon" />Tags</button>
        </m-inline>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ButtonIconTopExample {
    protected readonly searchIcon = mSearchIcon
    protected readonly boltIcon = mBoltIcon
    protected readonly tagIcon = mTagIcon
}
