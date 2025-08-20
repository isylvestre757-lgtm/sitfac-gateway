import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { CommonModule } from '@angular/common';
import { ConnexionComponent } from './connexion.component';
import { RouterModule } from '@angular/router';
import { SitfacgatewaySharedModule } from 'app/shared';
import { CONNEXION_ROUTE } from './connexion.route';
import { NgxSpinnerModule } from 'ngx-spinner';
@NgModule({
    imports: [NgxSpinnerModule, SitfacgatewaySharedModule, RouterModule.forChild([CONNEXION_ROUTE])],
    declarations: [ConnexionComponent]
})
export class SitfacgatewayConnexionModule {}
