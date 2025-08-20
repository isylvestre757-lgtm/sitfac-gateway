import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { SitfacgatewaySharedModule } from 'app/shared';
import {
    PathologieComponent,
    PathologieDetailComponent,
    PathologieUpdateComponent,
    PathologieDeletePopupComponent,
    PathologieDeleteDialogComponent,
    pathologieRoute,
    pathologiePopupRoute
} from './';

const ENTITY_STATES = [...pathologieRoute, ...pathologiePopupRoute];

@NgModule({
    imports: [SitfacgatewaySharedModule, RouterModule.forChild(ENTITY_STATES)],
    declarations: [
        PathologieComponent,
        PathologieDetailComponent,
        PathologieUpdateComponent,
        PathologieDeleteDialogComponent,
        PathologieDeletePopupComponent
    ],
    entryComponents: [PathologieComponent, PathologieUpdateComponent, PathologieDeleteDialogComponent, PathologieDeletePopupComponent],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class SitfacgatewayPathologieModule {}
