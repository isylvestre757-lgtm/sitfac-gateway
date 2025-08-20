import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { SitfacgatewaySharedModule } from 'app/shared';
import {
    MotifRejetFactureComponent,
    MotifRejetFactureDetailComponent,
    MotifRejetFactureUpdateComponent,
    MotifRejetFactureDeletePopupComponent,
    MotifRejetFactureDeleteDialogComponent,
    motifRejetFactureRoute,
    motifRejetFacturePopupRoute
} from './';

const ENTITY_STATES = [...motifRejetFactureRoute, ...motifRejetFacturePopupRoute];

@NgModule({
    imports: [SitfacgatewaySharedModule, RouterModule.forChild(ENTITY_STATES)],
    declarations: [
        MotifRejetFactureComponent,
        MotifRejetFactureDetailComponent,
        MotifRejetFactureUpdateComponent,
        MotifRejetFactureDeleteDialogComponent,
        MotifRejetFactureDeletePopupComponent
    ],
    entryComponents: [
        MotifRejetFactureComponent,
        MotifRejetFactureUpdateComponent,
        MotifRejetFactureDeleteDialogComponent,
        MotifRejetFactureDeletePopupComponent
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class SitfacgatewayMotifRejetFactureModule {}
