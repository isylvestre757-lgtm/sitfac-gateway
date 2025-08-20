import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { SitfacgatewaySharedModule } from 'app/shared';
import {
    PrestationProduitComponent,
    PrestationProduitDetailComponent,
    PrestationProduitUpdateComponent,
    PrestationProduitDeletePopupComponent,
    PrestationProduitDeleteDialogComponent,
    prestationProduitRoute,
    prestationProduitPopupRoute
} from './';

const ENTITY_STATES = [...prestationProduitRoute, ...prestationProduitPopupRoute];

@NgModule({
    imports: [SitfacgatewaySharedModule, RouterModule.forChild(ENTITY_STATES)],
    declarations: [
        PrestationProduitComponent,
        PrestationProduitDetailComponent,
        PrestationProduitUpdateComponent,
        PrestationProduitDeleteDialogComponent,
        PrestationProduitDeletePopupComponent
    ],
    entryComponents: [
        PrestationProduitComponent,
        PrestationProduitUpdateComponent,
        PrestationProduitDeleteDialogComponent,
        PrestationProduitDeletePopupComponent
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class SitfacgatewayPrestationProduitModule {}
