import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { SitfacgatewaySharedModule } from 'app/shared';
import {
    DetailFactureIndivPrestaComponent,
    DetailFactureIndivPrestaDetailComponent,
    DetailFactureIndivPrestaUpdateComponent,
    DetailFactureIndivPrestaDeletePopupComponent,
    DetailFactureIndivPrestaDeleteDialogComponent,
    detailFactureIndivPrestaRoute,
    detailFactureIndivPrestaPopupRoute
} from './';

const ENTITY_STATES = [...detailFactureIndivPrestaRoute, ...detailFactureIndivPrestaPopupRoute];

@NgModule({
    imports: [SitfacgatewaySharedModule, RouterModule.forChild(ENTITY_STATES)],
    declarations: [
        DetailFactureIndivPrestaComponent,
        DetailFactureIndivPrestaDetailComponent,
        DetailFactureIndivPrestaUpdateComponent,
        DetailFactureIndivPrestaDeleteDialogComponent,
        DetailFactureIndivPrestaDeletePopupComponent
    ],
    entryComponents: [
        DetailFactureIndivPrestaComponent,
        DetailFactureIndivPrestaUpdateComponent,
        DetailFactureIndivPrestaDeleteDialogComponent,
        DetailFactureIndivPrestaDeletePopupComponent
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class SitfacgatewayDetailFactureIndivPrestaModule {}
