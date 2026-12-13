import {ChangeDetectionStrategy, Component} from '@angular/core'
import {MCalendarBoard} from '@banzamel/mineralui-angular/calendar/calendar-board'
import type {MCalendarEvent} from '@banzamel/mineralui-angular/calendar/calendar-event'

const today = new Date()
const inDays = (offset: number) => new Date(today.getFullYear(), today.getMonth(), today.getDate() + offset)

@Component({
    selector: 'app-calendar-board-view-label',
    imports: [MCalendarBoard],
    template: `
        <m-calendar-board
            viewLabel="sr-only"
            cellContent="labels"
            [views]="['month']"
            [events]="events"
            [showTimeline]="false"
        />
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class CalendarBoardViewLabelExample {
    protected readonly events: readonly MCalendarEvent[] = [
        {id: 'a', title: 'Qualifiers', date: inDays(2), startTime: '09:00', endTime: '15:00'},
        {id: 'b', title: 'Regional finals', date: inDays(9), endDate: inDays(10)},
        {id: 'c', title: 'Registration closes', date: inDays(-4), status: 'done'},
    ]
}
