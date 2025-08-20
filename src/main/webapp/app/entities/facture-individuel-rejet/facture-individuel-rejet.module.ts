import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { SitfacgatewaySharedModule } from 'app/shared';
import {
    FactureIndividuelRejetComponent,
    FactureIndividuelRejetDetailComponent,
    FactureIndividuelRejetUpdateComponent,
    FactureIndividuelRejetDeletePopupComponent,
    FactureIndividuelRejetDeleteDialogComponent,
    factureIndividuelRejetRoute,
    factureIndividuelRejetPopupRoute
} from './';

const ENTITY_STATES = [...factureIndividuelRejetRoute, ...factureIndividuelRejetPopupRoute];

@NgModule({
    imports: [SitfacgatewaySharedModule, RouterModule.forChild(ENTITY_STATES)],
    declarations: [
        FactureIndividuelRejetComponent,
        FactureIndividuelRejetDetailComponent,
        FactureIndividuelRejetUpdateComponent,
        FactureIndividuelRejetDeleteDialogComponent,
        FactureIndividuelRejetDeletePopupComponent
    ],
    entryComponents: [
        FactureIndividuelRejetComponent,
        FactureIndividuelRejetUpdateComponent,
        FactureIndividuelRejetDeleteDialogComponent,
        FactureIndividuelRejetDeletePopupComponent
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class SitfacgatewayFactureIndividuelRejetModule {}
