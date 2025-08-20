import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { SitfacgatewaySharedModule } from 'app/shared';
import {
    OrdonnanceComponent,
    OrdonnanceDetailComponent,
    OrdonnanceUpdateComponent,
    OrdonnanceDeletePopupComponent,
    OrdonnanceDeleteDialogComponent,
    OrdonnanceViewPdfComponent,
    ordonnanceRoute,
    ordonnancePopupRoute
} from './';
import { OrdonnanceTraitementComponent } from './ordonnance-traitement.component';
import { AutocompleteLibModule } from 'angular-ng-autocomplete';
import { NgxBarcodeModule } from 'ngx-barcode';

const ENTITY_STATES = [...ordonnanceRoute, ...ordonnancePopupRoute];

@NgModule({
    imports: [SitfacgatewaySharedModule, RouterModule.forChild(ENTITY_STATES), AutocompleteLibModule, NgxBarcodeModule],
    declarations: [
        OrdonnanceComponent,
        OrdonnanceDetailComponent,
        OrdonnanceUpdateComponent,
        OrdonnanceDeleteDialogComponent,
        OrdonnanceViewPdfComponent,
        OrdonnanceDeletePopupComponent,
        OrdonnanceTraitementComponent
    ],
    entryComponents: [
        OrdonnanceComponent,
        OrdonnanceDetailComponent,
        OrdonnanceUpdateComponent,
        OrdonnanceDeleteDialogComponent,
        OrdonnanceViewPdfComponent,
        OrdonnanceDeletePopupComponent,
        OrdonnanceTraitementComponent
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class SitfacgatewayOrdonnanceModule {}
