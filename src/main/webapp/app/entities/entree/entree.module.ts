import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { SitfacgatewaySharedModule } from 'app/shared';
import {
    EntreeComponent,
    EntreeDetailComponent,
    EntreeUpdateComponent,
    EntreeDeletePopupComponent,
    EntreeDeleteDialogComponent,
    entreeRoute,
    entreePopupRoute
} from './';

import { AutocompleteLibModule } from 'angular-ng-autocomplete';

const ENTITY_STATES = [...entreeRoute, ...entreePopupRoute];

@NgModule({
    imports: [SitfacgatewaySharedModule, RouterModule.forChild(ENTITY_STATES), AutocompleteLibModule],
    declarations: [EntreeComponent, EntreeDetailComponent, EntreeUpdateComponent, EntreeDeleteDialogComponent, EntreeDeletePopupComponent],
    entryComponents: [EntreeComponent, EntreeUpdateComponent, EntreeDeleteDialogComponent, EntreeDeletePopupComponent],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class SitfacgatewayEntreeModule {}
