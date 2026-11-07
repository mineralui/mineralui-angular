import {ChangeDetectionStrategy, Component, computed, inject, input} from '@angular/core'
import {MDataTable, MDataTableCell} from '@banzamel/mineralui-angular/data/data-table'
import type {MDataTableColumn} from '@banzamel/mineralui-angular/data/data-table'
import {MI18nService} from '@banzamel/mineralui-angular/i18n'
import {MCode} from '@banzamel/mineralui-angular/typography/code'
import {MText} from '@banzamel/mineralui-angular/typography/text'
import type {DocToken} from './component-tokens'

/**
 * CSS token reference: token, the fallback used while it is unset and what it controls (counterpart of docs-react
 * `DocsTokensTable`). Rows come from `component-tokens.ts` — one source for the component pages and Theming.
 */
@Component({
    selector: 'doc-tokens-table',
    imports: [MCode, MDataTable, MDataTableCell, MText],
    template: `
        <m-data-table compact class="doc-reference-table" [columns]="columns()" [data]="tokens()" [label]="label()">
            <ng-template mCell="name" let-value="value"
                ><code mCode>{{ value }}</code></ng-template
            >
            <ng-template mCell="component" let-value="value"
                ><span mText tone="muted">{{ value }}</span></ng-template
            >
            <ng-template mCell="default" let-value="value"
                ><span mText tone="muted">{{ value }}</span></ng-template
            >
        </m-data-table>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class DocTokensTable {
    /** Rows of the table. */
    readonly tokens = input.required<readonly DocToken[]>()
    /** Adds the Component column (the Theming page lists every component). */
    readonly showComponent = input(false)
    /** Accessible name of the table. */
    readonly label = input('CSS tokens')

    private readonly i18n = inject(MI18nService)

    protected readonly columns = computed<readonly MDataTableColumn[]>(() => {
        const t = (key: string, fallback: string) => this.i18n.t(key, fallback)
        const wide = this.showComponent()
        return [
            {key: 'name', label: t('ui.tokensToken', 'Token'), width: wide ? '30%' : '34%', rowHeader: true},
            ...(wide ? [{key: 'component', label: t('ui.tokensComponent', 'Component'), width: '14%'}] : []),
            {key: 'default', label: t('ui.propsDefault', 'Default'), width: wide ? '24%' : '28%'},
            {key: 'description', label: t('ui.propsDescription', 'Description')},
        ]
    })
}
