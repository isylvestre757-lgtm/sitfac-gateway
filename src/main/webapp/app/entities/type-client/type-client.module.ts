import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { SitfacgatewaySharedModule } from 'app/shared';
import {
    TypeClientComponent,
    TypeClientDetailComponent,
    TypeClientUpdateComponent,
    TypeClientDeletePopupComponent,
    TypeClientDeleteDialogComponent,
    typeClientRoute,
    typeClientPopupRoute
} from './';

const ENTITY_STATES = [...typeClientRoute, ...typeClientPopupRoute];

@NgModule({
    imports: [SitfacgatewaySharedModule, RouterModule.forChild(ENTITY_STATES)],
    declarations: [
        TypeClientComponent,
        TypeClientDetailComponent,
        TypeClientUpdateComponent,
        TypeClientDeleteDialogComponent,
        TypeClientDeletePopupComponent
    ],
    entryComponents: [TypeClientComponent, TypeClientUpdateComponent, TypeClientDeleteDialogComponent, TypeClientDeletePopupComponent],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class SitfacgatewayTypeClientModule {}
