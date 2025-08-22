import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';
import { NgxSpinnerModule } from 'ngx-spinner';
import { FactureGlobaleRejetComponent } from './facture-globale-rejet.component';
import { FactureGlobaleRejetDetailComponent } from './facture-globale-rejet-detail.component';

import { SitfacgatewaySharedModule } from 'app/shared';
import {
    FactureGlobaleComponent,
    FactureGlobaleDistrictComponent,
    FactureGlobaleDetailComponent,
    FactureGlobaleUpdateComponent,
    FactureGlobaleEditionComponent,
    FactureGlobaleGenerationPopupComponent,
    FactureGlobaleGenerationDialogComponent,
    FactureGlobaleDeletePopupComponent,
    FactureGlobaleDeleteDialogComponent,
    FactureIndividuelRegenereePopupComponent,
    FactureIndividuelRegenereeDialogComponent,
    FactureGlobaleViewPdfFactureIndivComponent,
    factureGlobaleRoute,
    factureGlobalePopupRoute
} from './';

import { ExcelService } from 'app/shared/util/excel.service';

const ENTITY_STATES = [...factureGlobaleRoute, ...factureGlobalePopupRoute];

@NgModule({
    imports: [NgxSpinnerModule, SitfacgatewaySharedModule, RouterModule.forChild(ENTITY_STATES)],
    declarations: [
        FactureGlobaleComponent,
        FactureGlobaleRejetDetailComponent,
        FactureGlobaleRejetComponent,
        FactureGlobaleDistrictComponent,
        FactureGlobaleDetailComponent,
        FactureGlobaleUpdateComponent,
        FactureGlobaleEditionComponent,
        FactureGlobaleDeleteDialogComponent,
        FactureGlobaleDeletePopupComponent,
        FactureIndividuelRegenereePopupComponent,
        FactureGlobaleGenerationDialogComponent,
        FactureIndividuelRegenereeDialogComponent,
        FactureGlobaleGenerationPopupComponent,
        FactureGlobaleViewPdfFactureIndivComponent
    ],
    entryComponents: [
        FactureGlobaleComponent,
        FactureGlobaleRejetDetailComponent,
        FactureGlobaleRejetComponent,
        FactureGlobaleDistrictComponent,
        FactureGlobaleUpdateComponent,
        FactureGlobaleEditionComponent,
        FactureGlobaleDeleteDialogComponent,
        FactureGlobaleDeletePopupComponent,
        FactureIndividuelRegenereePopupComponent,
        FactureGlobaleGenerationDialogComponent,
        FactureIndividuelRegenereeDialogComponent,
        FactureGlobaleGenerationPopupComponent,
        FactureGlobaleViewPdfFactureIndivComponent
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA],
    providers: [ExcelService]
})
export class SitfacgatewayFactureGlobaleModule {}
