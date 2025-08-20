import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { SitfacgatewaySharedModule } from 'app/shared';
import {
    DetailOrdonnancePrestaComponent,
    DetailOrdonnancePrestaDetailComponent,
    DetailOrdonnancePrestaUpdateComponent,
    DetailOrdonnancePrestaDeletePopupComponent,
    DetailOrdonnancePrestaDeleteDialogComponent,
    detailOrdonnancePrestaRoute,
    detailOrdonnancePrestaPopupRoute
} from './';

const ENTITY_STATES = [...detailOrdonnancePrestaRoute, ...detailOrdonnancePrestaPopupRoute];

@NgModule({
    imports: [SitfacgatewaySharedModule, RouterModule.forChild(ENTITY_STATES)],
    declarations: [
        DetailOrdonnancePrestaComponent,
        DetailOrdonnancePrestaDetailComponent,
        DetailOrdonnancePrestaUpdateComponent,
        DetailOrdonnancePrestaDeleteDialogComponent,
        DetailOrdonnancePrestaDeletePopupComponent
    ],
    entryComponents: [
        DetailOrdonnancePrestaComponent,
        DetailOrdonnancePrestaUpdateComponent,
        DetailOrdonnancePrestaDeleteDialogComponent,
        DetailOrdonnancePrestaDeletePopupComponent
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class SitfacgatewayDetailOrdonnancePrestaModule {}
