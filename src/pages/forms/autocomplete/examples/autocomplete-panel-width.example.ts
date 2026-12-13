import {ChangeDetectionStrategy, Component, signal} from '@angular/core'
import {MAutocomplete} from '@banzamel/mineralui-angular/dropdowns/autocomplete'
import {MInline} from '@banzamel/mineralui-angular/layout/inline'

@Component({
    selector: 'app-autocomplete-panel-width',
    imports: [MAutocomplete, MInline],
    template: `
        <m-inline align="start">
            <m-autocomplete
                class="code"
                label="Airport"
                placeholder="Type “a”..."
                [options]="airports"
                [(value)]="first"
            />
            <m-autocomplete
                class="code"
                label="Airport"
                placeholder="Type “a”..."
                panelWidth="content"
                [options]="airports"
                [(value)]="second"
            />
        </m-inline>
    `,
    styles: `
        .code {
            width: 140px;
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AutocompletePanelWidthExample {
    protected readonly airports: readonly string[] = [
        'WAW — Warsaw Chopin Airport',
        'KRK — Kraków John Paul II International Airport',
        'GDN — Gdańsk Lech Wałęsa Airport',
        'WRO — Wrocław Copernicus Airport',
    ]
    protected readonly first = signal<string | string[] | null>(null)
    protected readonly second = signal<string | string[] | null>(null)
}
