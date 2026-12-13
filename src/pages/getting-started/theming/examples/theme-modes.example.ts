import {ChangeDetectionStrategy, Component, computed, signal} from '@angular/core'
import {MButton} from '@banzamel/mineralui-angular/controls/button'
import {MBadge} from '@banzamel/mineralui-angular/feedback/badge'
import type {MMode, MTheme} from '@banzamel/mineralui-angular/theme'
import {MThemeScope} from '@banzamel/mineralui-angular/theme'
import {MLink} from '@banzamel/mineralui-angular/typography/link'
import {MText} from '@banzamel/mineralui-angular/typography/text'
import {RouterLink} from '@angular/router'

@Component({
    selector: 'app-theme-modes',
    imports: [MBadge, MButton, MLink, MText, MThemeScope, RouterLink],
    template: `
        <!-- The same object works for provideMineralUI({theme}), MThemeService.setTheme() and [mTheme]. -->
        <div class="scope" [mTheme]="mode()" [theme]="brand">
            <button mButton variant="outlined" color="neutral" size="sm" (click)="toggle()">
                Switch to {{ other() }}
            </button>
            <div class="row">
                <button mButton variant="outlined">Outlined primary</button>
                <m-badge color="primary">Primary</m-badge>
                <m-badge color="warning">Warning</m-badge>
                <a mLink tone="accent" routerLink="/docs/link">Accent link</a>
            </div>
            <p mText tone="muted" size="sm">
                {{ mode() }}: --mineral-primary-rgb = {{ mode() === 'light' ? lightPrimary : darkPrimary }}
            </p>
        </div>
    `,
    styles: `
        .scope {
            display: grid;
            gap: 1rem;
            justify-items: start;
            padding: 1.25rem;
            border: 1px solid var(--mineral-border);
            border-radius: var(--mineral-radius-md);
            background: var(--mineral-page-bg);
            color: var(--mineral-page-text);
        }
        .row {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            gap: 0.75rem;
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ThemeModesExample {
    protected readonly lightPrimary = '0, 116, 158'
    protected readonly darkPrimary = '56, 189, 248'
    // A primary picked for the light page is too dark on the dark one (3.4 : 1); each mode gets its own.
    // primaryDark (badge text) is set too: the default is computed once from the global primary, not this one.
    protected readonly brand: MTheme = {
        radiusMd: '10px',
        modes: {
            light: {
                primaryRgb: this.lightPrimary,
                primary: `rgba(${this.lightPrimary}, 1)`,
                primaryDark: 'rgba(0, 92, 126, 1)',
            },
            dark: {
                primaryRgb: this.darkPrimary,
                primary: `rgba(${this.darkPrimary}, 1)`,
                primaryDark: 'rgba(125, 211, 252, 1)',
            },
        },
    }
    protected readonly mode = signal<MMode>('light')
    protected readonly other = computed(() => (this.mode() === 'light' ? 'dark' : 'light'))

    protected toggle(): void {
        this.mode.set(this.other())
    }
}
