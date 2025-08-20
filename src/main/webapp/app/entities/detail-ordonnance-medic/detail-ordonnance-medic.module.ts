import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { SitfacgatewaySharedModule } from 'app/shared';
import {
    DetailOrdonnanceMedicComponent,
    DetailOrdonnanceMedicDetailComponent,
    DetailOrdonnanceMedicUpdateComponent,
    DetailOrdonnanceMedicDeletePopupComponent,
    DetailOrdonnanceMedicDeleteDialogComponent,
    detailOrdonnanceMedicRoute,
    detailOrdonnanceMedicPopupRoute
} from './';

const ENTITY_STATES = [...detailOrdonnanceMedicRoute, ...detailOrdonnanceMedicPopupRoute];

@NgModule({
    imports: [SitfacgatewaySharedModule, RouterModule.forChild(ENTITY_STATES)],
    declarations: [
        DetailOrdonnanceMedicComponent,
        DetailOrdonnanceMedicDetailComponent,
        DetailOrdonnanceMedicUpdateComponent,
        DetailOrdonnanceMedicDeleteDialogComponent,
        DetailOrdonnanceMedicDeletePopupComponent
    ],
    entryComponents: [
        DetailOrdonnanceMedicComponent,
        DetailOrdonnanceMedicUpdateComponent,
        DetailOrdonnanceMedicDeleteDialogComponent,
        DetailOrdonnanceMedicDeletePopupComponent
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class SitfacgatewayDetailOrdonnanceMedicModule {}
