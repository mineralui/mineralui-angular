import {ChangeDetectionStrategy, Component, signal} from '@angular/core'
import {MAutocomplete} from '@banzamel/mineralui-angular/dropdowns/autocomplete'

interface City {
    readonly name: string
    readonly country?: string
}

@Component({
    selector: 'app-autocomplete-groups',
    imports: [MAutocomplete],
    template: `
        <m-autocomplete
            label="City"
            placeholder="Try “w” or “n”..."
            clearable
            [options]="cities"
            [optionLabel]="nameOf"
            [optionValue]="nameOf"
            [optionGroup]="countryOf"
            [(value)]="city"
        />
    `,
    changeDetection: ChangeDetectionStrategy.OnPush,
})
export class AutocompleteGroupsExample {
    // Groups follow the first appearance of each country; cities without one are listed last, without a header.
    protected readonly cities: readonly City[] = [
        {name: 'Warsaw', country: 'Poland'},
        {name: 'Berlin', country: 'Germany'},
        {name: 'Kraków', country: 'Poland'},
        {name: 'Lisbon', country: 'Portugal'},
        {name: 'Munich', country: 'Germany'},
        {name: 'Wrocław', country: 'Poland'},
        {name: 'Porto', country: 'Portugal'},
        {name: 'Vatican City'},
    ]
    protected readonly city = signal<City | City[] | null>(null)
    protected readonly nameOf = (city: City) => city.name
    protected readonly countryOf = (city: City) => city.country
}
