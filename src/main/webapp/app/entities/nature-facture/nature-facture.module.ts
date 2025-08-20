import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { SitfacgatewaySharedModule } from 'app/shared';
import {
    NatureFactureComponent,
    NatureFactureDetailComponent,
    NatureFactureUpdateComponent,
    NatureFactureDeletePopupComponent,
    NatureFactureDeleteDialogComponent,
    natureFactureRoute,
    natureFacturePopupRoute
} from './';

const ENTITY_STATES = [...natureFactureRoute, ...natureFacturePopupRoute];

@NgModule({
    imports: [SitfacgatewaySharedModule, RouterModule.forChild(ENTITY_STATES)],
    declarations: [
        NatureFactureComponent,
        NatureFactureDetailComponent,
        NatureFactureUpdateComponent,
        NatureFactureDeleteDialogComponent,
        NatureFactureDeletePopupComponent
    ],
    entryComponents: [
        NatureFactureComponent,
        NatureFactureUpdateComponent,
        NatureFactureDeleteDialogComponent,
        NatureFactureDeletePopupComponent
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class SitfacgatewayNatureFactureModule {}
