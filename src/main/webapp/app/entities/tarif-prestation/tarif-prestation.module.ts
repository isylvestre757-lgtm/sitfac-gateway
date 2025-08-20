import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { SitfacgatewaySharedModule } from 'app/shared';
import {
    TarifPrestationComponent,
    TarifPrestationDetailComponent,
    TarifPrestationUpdateComponent,
    TarifPrestationDeletePopupComponent,
    TarifPrestationDeleteDialogComponent,
    tarifPrestationRoute,
    tarifPrestationPopupRoute
} from './';

const ENTITY_STATES = [...tarifPrestationRoute, ...tarifPrestationPopupRoute];

@NgModule({
    imports: [SitfacgatewaySharedModule, RouterModule.forChild(ENTITY_STATES)],
    declarations: [
        TarifPrestationComponent,
        TarifPrestationDetailComponent,
        TarifPrestationUpdateComponent,
        TarifPrestationDeleteDialogComponent,
        TarifPrestationDeletePopupComponent
    ],
    entryComponents: [
        TarifPrestationComponent,
        TarifPrestationUpdateComponent,
        TarifPrestationDeleteDialogComponent,
        TarifPrestationDeletePopupComponent
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class SitfacgatewayTarifPrestationModule {}
