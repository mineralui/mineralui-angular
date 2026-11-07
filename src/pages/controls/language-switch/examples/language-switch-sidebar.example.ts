import {ChangeDetectionStrategy, Component, signal} from '@angular/core'
import {MLanguageSwitch} from '@banzamel/mineralui-angular/controls/language-switch'
import {MInline} from '@banzamel/mineralui-angular/layout/inline'

// size="sidebar": a square like an MSidebar row — the flag on top, the code below. The second one follows a
// 52px rail (--mineral-sidebar-item-size, set on the sidebar in an app).
@Component({
    selector: 'app-language-switch-sidebar',
    imports: [MInline, MLanguageSwitch],
    template: `
        <m-inline align="center">
            <m-language-switch variant="button" size="sidebar" [options]="languages" [(value)]="locale" />
            <m-language-switch
                variant="button"
                size="sidebar"
                style="--mineral-sidebar-item-size: 52px"
                [options]="languages"
                [(value)]="locale"
            />
            <m-language-switch size="sidebar" [options]="languages" [(value)]="locale" />
        </m-inline>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class LanguageSwitchSidebarExample {
    protected readonly languages = ['pl', 'en']
    protected readonly locale = signal<string | undefined>('pl')
}
