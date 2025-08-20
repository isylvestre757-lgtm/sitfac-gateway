import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { SitfacgatewaySharedModule } from 'app/shared';
import {
    DetailFactureGlobalComponent,
    DetailFactureGlobalDetailComponent,
    DetailFactureGlobalUpdateComponent,
    DetailFactureGlobalDeletePopupComponent,
    DetailFactureGlobalDeleteDialogComponent,
    detailFactureGlobalRoute,
    detailFactureGlobalPopupRoute
} from './';

const ENTITY_STATES = [...detailFactureGlobalRoute, ...detailFactureGlobalPopupRoute];

@NgModule({
    imports: [SitfacgatewaySharedModule, RouterModule.forChild(ENTITY_STATES)],
    declarations: [
        DetailFactureGlobalComponent,
        DetailFactureGlobalDetailComponent,
        DetailFactureGlobalUpdateComponent,
        DetailFactureGlobalDeleteDialogComponent,
        DetailFactureGlobalDeletePopupComponent
    ],
    entryComponents: [
        DetailFactureGlobalComponent,
        DetailFactureGlobalUpdateComponent,
        DetailFactureGlobalDeleteDialogComponent,
        DetailFactureGlobalDeletePopupComponent
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class SitfacgatewayDetailFactureGlobalModule {}
