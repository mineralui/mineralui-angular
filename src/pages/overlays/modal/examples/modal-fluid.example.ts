import {NgTemplateOutlet} from '@angular/common'
import {ChangeDetectionStrategy, Component, signal} from '@angular/core'
import {MButton} from '@banzamel/mineralui-angular/controls/button'
import {MGrid, MGridItem} from '@banzamel/mineralui-angular/layout/grid'
import {MInline} from '@banzamel/mineralui-angular/layout/inline'
import {MStack} from '@banzamel/mineralui-angular/layout/stack'
import {MModal, MModalFooter} from '@banzamel/mineralui-angular/overlays/modal'
import {MText} from '@banzamel/mineralui-angular/typography/text'

// Above 1280 px the fluid lg modal grows with the screen (up to 1200 px); the plain one keeps 760 px.
@Component({
    selector: 'app-modal-fluid',
    imports: [MButton, MGrid, MGridItem, MInline, MModal, MModalFooter, MStack, MText, NgTemplateOutlet],
    template: `
        <m-inline>
            <button mButton (click)="fluidOpen.set(true)">Open fluid lg</button>
            <button mButton variant="outlined" (click)="fixedOpen.set(true)">Open fixed lg</button>
        </m-inline>

        <m-modal [(open)]="fluidOpen" heading="Athlete details" description="size='lg' with fluid" size="lg" fluid>
            <ng-container [ngTemplateOutlet]="details" />
            <button mButton mModalFooter (click)="fluidOpen.set(false)">Close</button>
        </m-modal>

        <m-modal [(open)]="fixedOpen" heading="Athlete details" description="size='lg' without fluid" size="lg">
            <ng-container [ngTemplateOutlet]="details" />
            <button mButton mModalFooter (click)="fixedOpen.set(false)">Close</button>
        </m-modal>

        <ng-template #details>
            <m-grid>
                @for (field of fields; track field.label) {
                    <m-grid-item [md]="6">
                        <m-stack spacing="xs">
                            <span mText size="sm" tone="muted">{{ field.label }}</span>
                            <span mText weight="semibold">{{ field.value }}</span>
                        </m-stack>
                    </m-grid-item>
                }
            </m-grid>
        </ng-template>
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ModalFluidExample {
    protected readonly fluidOpen = signal(false)
    protected readonly fixedOpen = signal(false)
    protected readonly fields = [
        {label: 'Name', value: 'Anna Kowalska'},
        {label: 'Club', value: 'City Sports Club'},
        {label: 'Category', value: 'Senior women, 60 kg'},
        {label: 'Licence', value: 'PL-2026-0418'},
        {label: 'Coach', value: 'Marek Nowak'},
        {label: 'Medical check', value: 'Valid until 30 June 2027'},
    ]
}
