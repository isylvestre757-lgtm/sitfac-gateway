import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';

import { RouterModule } from '@angular/router';
import { ComptePrestataireComponent } from './compte-prestataire.component';
import { SitfacgatewaySharedModule } from 'app/shared';
import {
    compteprestataireRoute,
    ComptePrestataireUpdateComponent,
    ComptePrestataireDetailComponent,
    ComptePrestataireAddUserComponent,
    ComptePrestataireDeleteUserDialogComponent,
    ComptePrestataireChangePasswordDialogComponent,
    ComptePrestataireListComponent
} from '.';

import { OrderModule } from 'ngx-order-pipe';

const ENTITY_STATES = [...compteprestataireRoute];

@NgModule({
    imports: [SitfacgatewaySharedModule, RouterModule.forChild(ENTITY_STATES), OrderModule],
    declarations: [
        ComptePrestataireComponent,
        ComptePrestataireUpdateComponent,
        ComptePrestataireDetailComponent,
        ComptePrestataireAddUserComponent,
        ComptePrestataireDeleteUserDialogComponent,
        ComptePrestataireChangePasswordDialogComponent,
        ComptePrestataireListComponent
    ],
    entryComponents: [
        ComptePrestataireComponent,
        ComptePrestataireDeleteUserDialogComponent,
        ComptePrestataireChangePasswordDialogComponent,
        ComptePrestataireListComponent
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class SitfacgatewayComptePrestataireModule {}
