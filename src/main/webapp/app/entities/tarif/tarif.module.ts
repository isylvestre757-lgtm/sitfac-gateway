import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { SitfacgatewaySharedModule } from 'app/shared';
import {
    TarifComponent,
    TarifDetailComponent,
    TarifUpdateComponent,
    TarifDeletePopupComponent,
    TarifDeleteDialogComponent,
    tarifRoute,
    tarifPopupRoute
} from './';
import { TarifCreateComponent } from './tarif-create.component';

const ENTITY_STATES = [...tarifRoute, ...tarifPopupRoute];

@NgModule({
    imports: [SitfacgatewaySharedModule, RouterModule.forChild(ENTITY_STATES)],
    declarations: [
        TarifComponent,
        TarifDetailComponent,
        TarifUpdateComponent,
        TarifDeleteDialogComponent,
        TarifDeletePopupComponent,
        TarifCreateComponent
    ],
    entryComponents: [TarifComponent, TarifUpdateComponent, TarifDeleteDialogComponent, TarifDeletePopupComponent, TarifCreateComponent],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class SitfacgatewayTarifModule {}
