import {ChangeDetectionStrategy, Component} from '@angular/core'
import {MCardDaySchedule} from '@banzamel/mineralui-angular/cards/card-day-schedule'
import type {MDayScheduleEntry} from '@banzamel/mineralui-angular/cards/card-day-schedule'

const HOURS = ['08:00', '09:00', '10:30', '11:30', '13:00', '14:00', '15:30', '16:30']

@Component({
    selector: 'app-card-day-schedule-scroll',
    imports: [MCardDaySchedule],
    template: `
        <!-- A busy day: the timeline scrolls inside the card as a focusable region named by the heading (an h3 here). -->
        <m-card-day-schedule heading="Thursday" [headingLevel]="3" [timelineMaxHeight]="220" [timeline]="timeline" />
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CardDayScheduleScrollExample {
    protected readonly timeline: readonly MDayScheduleEntry[] = HOURS.map((time, index) => ({
        id: `slot-${index}`,
        time,
        title: `Meeting ${index + 1}`,
        description: index % 2 ? 'Room B2' : 'Video call',
    }))
}
