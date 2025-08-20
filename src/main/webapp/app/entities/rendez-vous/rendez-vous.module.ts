import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { SitfacgatewaySharedModule } from 'app/shared';
import {
    RendezVousComponent,
    RendezVousDetailComponent,
    RendezVousUpdateComponent,
    RendezVousDeletePopupComponent,
    RendezVousDeleteDialogComponent,
    RendezVousValidationPopupComponent,
    RendezVousValidationDialogComponent,
    rendezVousRoute,
    rendezVousPopupRoute
} from './';
import { RendezVousUpdateEtatComponent } from './rendez-vous-update-etat.component';

const ENTITY_STATES = [...rendezVousRoute, ...rendezVousPopupRoute];

@NgModule({
    imports: [SitfacgatewaySharedModule, RouterModule.forChild(ENTITY_STATES)],
    declarations: [
        RendezVousComponent,
        RendezVousDetailComponent,
        RendezVousUpdateComponent,
        RendezVousDeleteDialogComponent,
        RendezVousDeletePopupComponent,
        RendezVousValidationDialogComponent,
        RendezVousValidationPopupComponent,
        RendezVousUpdateEtatComponent
    ],
    entryComponents: [
        RendezVousComponent,
        RendezVousUpdateComponent,
        RendezVousDeleteDialogComponent,
        RendezVousDeletePopupComponent,
        RendezVousValidationDialogComponent,
        RendezVousValidationPopupComponent,
        RendezVousUpdateEtatComponent
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class SitfacRendezVousModule {}
