import {ChangeDetectionStrategy, Component} from '@angular/core'
import {MTag} from '@banzamel/mineralui-angular/feedback/tag'
import {MInline} from '@banzamel/mineralui-angular/layout/inline'

@Component({
    selector: 'app-tag-dot',
    imports: [MInline, MTag],
    template: `
        <!-- A neutral tag with a status dot in its color; the dot is decorative, the text carries the meaning. -->
        <m-inline>
            <m-tag variant="dot" color="success">Online</m-tag>
            <m-tag variant="dot" color="warning">Away</m-tag>
            <m-tag variant="dot" color="error" rounded>Offline</m-tag>
            <m-tag variant="dot" color="info" size="sm">Syncing</m-tag>
        </m-inline>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TagDotExample {}
