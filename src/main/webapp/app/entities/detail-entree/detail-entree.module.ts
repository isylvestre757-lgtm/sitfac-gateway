import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { SitfacgatewaySharedModule } from 'app/shared';
import {
    DetailEntreeComponent,
    DetailEntreeDetailComponent,
    DetailEntreeUpdateComponent,
    DetailEntreeDeletePopupComponent,
    DetailEntreeDeleteDialogComponent,
    detailEntreeRoute,
    detailEntreePopupRoute
} from './';

const ENTITY_STATES = [...detailEntreeRoute, ...detailEntreePopupRoute];

@NgModule({
    imports: [SitfacgatewaySharedModule, RouterModule.forChild(ENTITY_STATES)],
    declarations: [
        DetailEntreeComponent,
        DetailEntreeDetailComponent,
        DetailEntreeUpdateComponent,
        DetailEntreeDeleteDialogComponent,
        DetailEntreeDeletePopupComponent
    ],
    entryComponents: [
        DetailEntreeComponent,
        DetailEntreeUpdateComponent,
        DetailEntreeDeleteDialogComponent,
        DetailEntreeDeletePopupComponent
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class SitfacgatewayDetailEntreeModule {}
