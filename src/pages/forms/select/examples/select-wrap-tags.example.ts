import {ChangeDetectionStrategy, Component, signal} from '@angular/core'
import {MSelect} from '@banzamel/mineralui-angular/dropdowns/select'
import type {MSelectOption} from '@banzamel/mineralui-angular/dropdowns/select'
import {MStack} from '@banzamel/mineralui-angular/layout/stack'

@Component({
    selector: 'app-select-wrap-tags',
    imports: [MSelect, MStack],
    template: `
        <!-- A width limit: without it the one-line field grows with its tags. -->
        <m-stack class="skills">
            <m-select label="Skills (one line)" [options]="skills" [(value)]="skills1" multiple fullWidth />
            <m-select label="Skills (wrapTags)" [options]="skills" [(value)]="skills2" multiple wrapTags fullWidth />
        </m-stack>
    `,
    styles: `
        .skills {
            max-width: 300px;
        }
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SelectWrapTagsExample {
    protected readonly skills: readonly MSelectOption[] = [
        {value: 'ts', label: 'TypeScript'},
        {value: 'a11y', label: 'Accessibility'},
        {value: 'css', label: 'CSS architecture'},
        {value: 'testing', label: 'Testing'},
        {value: 'ssr', label: 'Server-side rendering'},
        {value: 'perf', label: 'Performance'},
    ]
    protected readonly skills1 = signal<string | string[] | null>(['ts', 'a11y', 'css', 'testing'])
    protected readonly skills2 = signal<string | string[] | null>(['ts', 'a11y', 'css', 'testing'])
}
