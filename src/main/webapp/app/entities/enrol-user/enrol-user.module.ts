import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { SitfacgatewaySharedModule } from 'app/shared';
import {
    EnrolUserComponent,
    EnrolUserDetailComponent,
    EnrolUserUpdateComponent,
    EnrolUserDeletePopupComponent,
    EnrolUserDeleteDialogComponent,
    enrolUserRoute,
    enrolUserPopupRoute
} from './';

const ENTITY_STATES = [...enrolUserRoute, ...enrolUserPopupRoute];

@NgModule({
    imports: [SitfacgatewaySharedModule, RouterModule.forChild(ENTITY_STATES)],
    declarations: [
        EnrolUserComponent,
        EnrolUserDetailComponent,
        EnrolUserUpdateComponent,
        EnrolUserDeleteDialogComponent,
        EnrolUserDeletePopupComponent
    ],
    entryComponents: [EnrolUserComponent, EnrolUserUpdateComponent, EnrolUserDeleteDialogComponent, EnrolUserDeletePopupComponent],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class SitfacgatewayEnrolUserModule {}
