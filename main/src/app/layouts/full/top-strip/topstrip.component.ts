import { Component, ChangeDetectionStrategy } from '@angular/core';
import { MatButtonModule } from '@angular/material/button';
import { MatMenuModule } from '@angular/material/menu';
import { TablerIconsModule } from 'angular-tabler-icons';

@Component({
    selector: 'app-topstrip',
    imports: [TablerIconsModule, MatButtonModule, MatMenuModule],
    changeDetection: ChangeDetectionStrategy.Eager,
    templateUrl: './topstrip.component.html',
})
export class AppTopstripComponent {
    constructor() { }

}
