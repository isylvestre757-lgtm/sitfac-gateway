import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { SitfacgatewaySharedModule } from 'app/shared';
import {
    FactureIndivSortieComponent,
    FactureIndivSortieDetailComponent,
    FactureIndivSortieUpdateComponent,
    FactureIndivSortieDeletePopupComponent,
    FactureIndivSortieDeleteDialogComponent,
    factureIndivSortieRoute,
    factureIndivSortiePopupRoute
} from './';

const ENTITY_STATES = [...factureIndivSortieRoute, ...factureIndivSortiePopupRoute];

@NgModule({
    imports: [SitfacgatewaySharedModule, RouterModule.forChild(ENTITY_STATES)],
    declarations: [
        FactureIndivSortieComponent,
        FactureIndivSortieDetailComponent,
        FactureIndivSortieUpdateComponent,
        FactureIndivSortieDeleteDialogComponent,
        FactureIndivSortieDeletePopupComponent
    ],
    entryComponents: [
        FactureIndivSortieComponent,
        FactureIndivSortieUpdateComponent,
        FactureIndivSortieDeleteDialogComponent,
        FactureIndivSortieDeletePopupComponent
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class SitfacgatewayFactureIndivSortieModule {}
