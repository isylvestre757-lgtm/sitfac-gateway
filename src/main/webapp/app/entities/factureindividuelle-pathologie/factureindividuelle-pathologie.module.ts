import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { SitfacgatewaySharedModule } from 'app/shared';
import {
    FactureindividuellePathologieComponent,
    FactureindividuellePathologieDetailComponent,
    FactureindividuellePathologieUpdateComponent,
    FactureindividuellePathologieDeletePopupComponent,
    FactureindividuellePathologieDeleteDialogComponent,
    factureindividuellePathologieRoute,
    factureindividuellePathologiePopupRoute
} from './';

const ENTITY_STATES = [...factureindividuellePathologieRoute, ...factureindividuellePathologiePopupRoute];

@NgModule({
    imports: [SitfacgatewaySharedModule, RouterModule.forChild(ENTITY_STATES)],
    declarations: [
        FactureindividuellePathologieComponent,
        FactureindividuellePathologieDetailComponent,
        FactureindividuellePathologieUpdateComponent,
        FactureindividuellePathologieDeleteDialogComponent,
        FactureindividuellePathologieDeletePopupComponent
    ],
    entryComponents: [
        FactureindividuellePathologieComponent,
        FactureindividuellePathologieUpdateComponent,
        FactureindividuellePathologieDeleteDialogComponent,
        FactureindividuellePathologieDeletePopupComponent
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class SitfacgatewayFactureindividuellePathologieModule {}
