import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { SitfacgatewaySharedModule } from 'app/shared';
import {
    DetailOrdonnanceComponent,
    DetailOrdonnanceDetailComponent,
    DetailOrdonnanceUpdateComponent,
    DetailOrdonnanceDeletePopupComponent,
    DetailOrdonnanceDeleteDialogComponent,
    detailOrdonnanceRoute,
    detailOrdonnancePopupRoute
} from './';

const ENTITY_STATES = [...detailOrdonnanceRoute, ...detailOrdonnancePopupRoute];

@NgModule({
    imports: [SitfacgatewaySharedModule, RouterModule.forChild(ENTITY_STATES)],
    declarations: [
        DetailOrdonnanceComponent,
        DetailOrdonnanceDetailComponent,
        DetailOrdonnanceUpdateComponent,
        DetailOrdonnanceDeleteDialogComponent,
        DetailOrdonnanceDeletePopupComponent
    ],
    entryComponents: [
        DetailOrdonnanceComponent,
        DetailOrdonnanceUpdateComponent,
        DetailOrdonnanceDeleteDialogComponent,
        DetailOrdonnanceDeletePopupComponent
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class SitfacgatewayDetailOrdonnanceModule {}
