import {ChangeDetectionStrategy, Component, provideZonelessChangeDetection, signal} from '@angular/core'
import {TestBed} from '@angular/core/testing'
import {provideMineralI18n} from '@banzamel/mineralui-angular/i18n'
import en from '@locales/en.json'
import {BADGE_TOKENS, COMPONENT_TOKENS} from './component-tokens'
import {DocTokensTable} from './doc-tokens-table'

@Component({
    imports: [DocTokensTable],
    template: '<doc-tokens-table [tokens]="tokens" [showComponent]="showComponent()" label="Badge tokens" />',
    changeDetection: ChangeDetectionStrategy.OnPush,
})
class Host {
    readonly tokens = BADGE_TOKENS
    readonly showComponent = signal(false)
}

describe('DocTokensTable', () => {
    beforeEach(() =>
        TestBed.configureTestingModule({
            providers: [provideZonelessChangeDetection(), provideMineralI18n({locales: {en}, persist: false})],
        })
    )

    it('renders one row per token with the token name as the row header', async () => {
        const fixture = TestBed.createComponent(Host)
        await fixture.whenStable()
        const table: HTMLTableElement = fixture.nativeElement.querySelector('table')
        const rows = [...table.querySelectorAll('tbody tr')].map(
            (row) => row.querySelector('th[scope="row"] code')?.textContent
        )
        const headers = [...table.querySelectorAll('thead th')].map((th) => th.textContent?.trim())

        expect(rows).toEqual(BADGE_TOKENS.map((token) => token.name))
        expect(headers).toEqual(['Token', 'Default', 'Description'])
        expect(table.getAttribute('aria-label')).toBe('Badge tokens')
    })

    it('adds the Component column on request', async () => {
        const fixture = TestBed.createComponent(Host)
        fixture.componentInstance.showComponent.set(true)
        await fixture.whenStable()
        const headers = [...fixture.nativeElement.querySelectorAll('thead th')].map((th: Element) =>
            th.textContent?.trim()
        )

        expect(headers).toEqual(['Token', 'Component', 'Default', 'Description'])
    })

    it('lists every component token once', () => {
        const names = COMPONENT_TOKENS.map((token) => token.name)

        expect(new Set(names).size).toBe(names.length)
        expect(names.every((name) => name.startsWith('--mineral-'))).toBe(true)
    })
})
