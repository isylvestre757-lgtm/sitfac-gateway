import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { SitfacgatewaySharedModule } from 'app/shared';
import { ConventionComponent, ConventionDetailComponent, conventionRoute } from './';

const ENTITY_STATES = [...conventionRoute];

@NgModule({
    imports: [SitfacgatewaySharedModule, RouterModule.forChild(ENTITY_STATES)],
    declarations: [ConventionComponent, ConventionDetailComponent],
    entryComponents: [ConventionComponent],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class SitfacgatewayConventionModule {}
