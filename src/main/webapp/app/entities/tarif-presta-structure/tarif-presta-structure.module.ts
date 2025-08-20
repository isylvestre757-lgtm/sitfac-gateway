import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { SitfacgatewaySharedModule } from 'app/shared';
import {
    TarifPrestaStructureComponent,
    TarifPrestaStructureDetailComponent,
    TarifPrestaStructureUpdateComponent,
    TarifPrestaStructureDeletePopupComponent,
    TarifPrestaStructureDeleteDialogComponent,
    tarifPrestaStructureRoute,
    tarifPrestaStructurePopupRoute
} from '.';

const ENTITY_STATES = [...tarifPrestaStructureRoute, ...tarifPrestaStructurePopupRoute];

@NgModule({
    imports: [SitfacgatewaySharedModule, RouterModule.forChild(ENTITY_STATES)],
    declarations: [
        TarifPrestaStructureComponent,
        TarifPrestaStructureDetailComponent,
        TarifPrestaStructureUpdateComponent,
        TarifPrestaStructureDeleteDialogComponent,
        TarifPrestaStructureDeletePopupComponent
    ],
    entryComponents: [
        TarifPrestaStructureComponent,
        TarifPrestaStructureUpdateComponent,
        TarifPrestaStructureDeleteDialogComponent,
        TarifPrestaStructureDeletePopupComponent
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class SitfacgatewayTarifPrestaStructureModule {}
