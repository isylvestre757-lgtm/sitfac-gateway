import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { SitfacgatewaySharedModule } from 'app/shared';
import {
    InventaireComponent,
    InventaireDetailComponent,
    InventaireUpdateComponent,
    InventaireDeletePopupComponent,
    InventaireDeleteDialogComponent,
    inventaireRoute,
    inventairePopupRoute
} from './';

const ENTITY_STATES = [...inventaireRoute, ...inventairePopupRoute];

@NgModule({
    imports: [SitfacgatewaySharedModule, RouterModule.forChild(ENTITY_STATES)],
    declarations: [
        InventaireComponent,
        InventaireDetailComponent,
        InventaireUpdateComponent,
        InventaireDeleteDialogComponent,
        InventaireDeletePopupComponent
    ],
    entryComponents: [InventaireComponent, InventaireUpdateComponent, InventaireDeleteDialogComponent, InventaireDeletePopupComponent],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class SitfacgatewayInventaireModule {}
