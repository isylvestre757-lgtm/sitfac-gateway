import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { SitfacgatewaySharedModule } from 'app/shared';
import { DashbordComponent } from './dashbord.component';
import { DASHBORD_ROUTE } from './dashbord.route';
import { DashbordMCDComponent } from './dashbordmcd.component';

@NgModule({
    imports: [SitfacgatewaySharedModule, RouterModule.forChild(DASHBORD_ROUTE)],
    declarations: [DashbordComponent, DashbordMCDComponent],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class SitfacgatewayDashbordModule {}
