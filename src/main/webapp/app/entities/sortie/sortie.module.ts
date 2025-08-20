import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { SitfacgatewaySharedModule } from 'app/shared';
import {
    SortieComponent,
    SortieDetailComponent,
    SortieUpdateComponent,
    SortieDeletePopupComponent,
    SortieDeleteDialogComponent,
    sortieRoute,
    sortiePopupRoute
} from './';

const ENTITY_STATES = [...sortieRoute, ...sortiePopupRoute];

@NgModule({
    imports: [SitfacgatewaySharedModule, RouterModule.forChild(ENTITY_STATES)],
    declarations: [SortieComponent, SortieDetailComponent, SortieUpdateComponent, SortieDeleteDialogComponent, SortieDeletePopupComponent],
    entryComponents: [SortieComponent, SortieUpdateComponent, SortieDeleteDialogComponent, SortieDeletePopupComponent],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class SitfacgatewaySortieModule {}
