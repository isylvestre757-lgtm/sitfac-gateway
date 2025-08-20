import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import {
    compteuserRoute,
    CompteUserUpdateComponent,
    CompteUserDetailComponent,
    CompteUserAddUserComponent,
    CompteUserListUserComponent,
    CompteUserDeleteDialogComponent
} from './';
import { CompteUserComponent } from './compte-user.component';
import { SitfacgatewaySharedModule } from 'app/shared';

const ENTITY_STATES = [...compteuserRoute];

@NgModule({
    imports: [SitfacgatewaySharedModule, RouterModule.forChild(ENTITY_STATES)],
    declarations: [
        CompteUserComponent,
        CompteUserUpdateComponent,
        CompteUserDetailComponent,
        CompteUserAddUserComponent,
        CompteUserListUserComponent,
        CompteUserDeleteDialogComponent
    ],
    entryComponents: [CompteUserComponent, CompteUserListUserComponent, CompteUserDeleteDialogComponent],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class SitfacgatewayCompteUserModule {}
