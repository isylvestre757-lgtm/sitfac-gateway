import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { SitfacgatewaySharedModule } from 'app/shared';
import {
    PrestataireSoinsComponent,
    PrestataireSoinsDetailComponent,
    PrestataireSoinsUpdateComponent,
    PrestataireSoinsDeletePopupComponent,
    PrestataireSoinsDeleteDialogComponent,
    prestataireSoinsRoute,
    prestataireSoinsPopupRoute
} from './';

const ENTITY_STATES = [...prestataireSoinsRoute, ...prestataireSoinsPopupRoute];

@NgModule({
    imports: [SitfacgatewaySharedModule, RouterModule.forChild(ENTITY_STATES)],
    declarations: [
        PrestataireSoinsComponent,
        PrestataireSoinsDetailComponent,
        PrestataireSoinsUpdateComponent,
        PrestataireSoinsDeleteDialogComponent,
        PrestataireSoinsDeletePopupComponent
    ],
    entryComponents: [
        PrestataireSoinsComponent,
        PrestataireSoinsUpdateComponent,
        PrestataireSoinsDeleteDialogComponent,
        PrestataireSoinsDeletePopupComponent
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class SitfacPrestataireSoinsModule {}
