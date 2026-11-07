import {ChangeDetectionStrategy, Component} from '@angular/core'
import {MIcon} from '@banzamel/mineralui-angular/icons'
import {mFlagDeIconV2, mFlagGbIconV2, mFlagPlIconV2} from '@banzamel/mineralui-angular/icons/v2'

@Component({
    selector: 'app-icon-v2-flag-fit',
    imports: [MIcon],
    template: `
        <!-- The default 24×24 box draws the flag at about half its size; fit="flag" crops to the 3:2 flag. -->
        <m-icon [icon]="pl" size="lg" label="Polski" />
        <m-icon [icon]="pl" size="lg" fit="flag" label="Polski" />
        <m-icon [icon]="gb" size="lg" fit="flag" label="English" />
        <m-icon [icon]="de" size="lg" fit="flag" label="Deutsch" />
    `,
    styles: ':host { display: flex; align-items: center; gap: 1.25rem; }',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class IconV2FlagFitExample {
    protected readonly pl = mFlagPlIconV2
    protected readonly gb = mFlagGbIconV2
    protected readonly de = mFlagDeIconV2
}
