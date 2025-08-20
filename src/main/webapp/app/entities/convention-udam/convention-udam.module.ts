import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { SitfacgatewaySharedModule } from 'app/shared';
import { ConventionUdamComponent, ConventionUdamDetailComponent, conventionUdamRoute } from '.';

const ENTITY_STATES = [...conventionUdamRoute];

@NgModule({
    imports: [SitfacgatewaySharedModule, RouterModule.forChild(ENTITY_STATES)],
    declarations: [ConventionUdamComponent, ConventionUdamDetailComponent],
    entryComponents: [ConventionUdamComponent],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class SitfacgatewayConventionUdamModule {}
