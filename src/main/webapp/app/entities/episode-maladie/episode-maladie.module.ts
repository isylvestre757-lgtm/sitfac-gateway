import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { SitfacgatewaySharedModule } from 'app/shared';
import {
    EpisodeMaladieComponent,
    EpisodeMaladieDetailComponent,
    EpisodeMaladieUpdateComponent,
    EpisodeMaladieDeletePopupComponent,
    EpisodeMaladieDeleteDialogComponent,
    episodeMaladieRoute,
    episodeMaladiePopupRoute
} from './';

const ENTITY_STATES = [...episodeMaladieRoute, ...episodeMaladiePopupRoute];

@NgModule({
    imports: [SitfacgatewaySharedModule, RouterModule.forChild(ENTITY_STATES)],
    declarations: [
        EpisodeMaladieComponent,
        EpisodeMaladieDetailComponent,
        EpisodeMaladieUpdateComponent,
        EpisodeMaladieDeleteDialogComponent,
        EpisodeMaladieDeletePopupComponent
    ],
    entryComponents: [
        EpisodeMaladieComponent,
        EpisodeMaladieUpdateComponent,
        EpisodeMaladieDeleteDialogComponent,
        EpisodeMaladieDeletePopupComponent
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class SitfacgatewayEpisodeMaladieModule {}
