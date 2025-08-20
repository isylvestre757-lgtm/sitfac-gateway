import { NgModule, CUSTOM_ELEMENTS_SCHEMA } from '@angular/core';
import { RouterModule } from '@angular/router';

import { PdfViewerModule } from 'ng2-pdf-viewer'; // <- import PdfViewerModule

import { SitfacgatewaySharedModule } from 'app/shared';
import {
    FactureIndividuelComponent,
    FactureIndividuelDetailComponent,
    FactureIndividuelUpdateComponent,
    FactureIndividuelViaSibioComponent,
    FactureIndividuelDeletePopupComponent,
    FactureIndividuelDeleteDialogComponent,
    factureIndividuelRoute,
    factureIndividuelPopupRoute,
    FactureIndividuelViewPdfComponent,
    SituationGlobaleActiviteComponent,
    FactureIndividuelleCompleteComponent,
    FactureIndividuelleCompleteModifyComponent,
    FactureIndividuelContinueInitiativeDialogComponent,
    FactureIndividuelContinueInitiativePopupComponent,
    FactureIndividuelConfirmeAnnulationDialogComponent,
    FactureIndividuelConfirmeAnnulationPopupComponent,
    FactureIndividuelListClientDialogComponent,
    FactureIndividuelListClientPopupComponent
} from './';

import { NgxExtendedPdfViewerModule } from 'ngx-extended-pdf-viewer';

import { AutocompleteLibModule } from 'angular-ng-autocomplete';

//import { PdfViewerModule } from 'ng2-pdf-viewer';

const ENTITY_STATES = [...factureIndividuelRoute, ...factureIndividuelPopupRoute];

@NgModule({
    imports: [
        SitfacgatewaySharedModule,
        RouterModule.forChild(ENTITY_STATES),
        AutocompleteLibModule,
        NgxExtendedPdfViewerModule,
        PdfViewerModule
        // PdfViewerModule
    ],
    declarations: [
        FactureIndividuelComponent,
        FactureIndividuelDetailComponent,
        FactureIndividuelUpdateComponent,
        FactureIndividuelViaSibioComponent,
        FactureIndividuelDeleteDialogComponent,
        FactureIndividuelDeletePopupComponent,
        FactureIndividuelViewPdfComponent,
        SituationGlobaleActiviteComponent,
        FactureIndividuelleCompleteComponent,
        FactureIndividuelleCompleteModifyComponent,
        FactureIndividuelContinueInitiativeDialogComponent,
        FactureIndividuelContinueInitiativePopupComponent,
        FactureIndividuelConfirmeAnnulationDialogComponent,
        FactureIndividuelConfirmeAnnulationPopupComponent,
        FactureIndividuelListClientDialogComponent,
        FactureIndividuelListClientPopupComponent
    ],
    entryComponents: [
        FactureIndividuelComponent,
        FactureIndividuelUpdateComponent,
        FactureIndividuelViaSibioComponent,
        FactureIndividuelDeleteDialogComponent,
        FactureIndividuelDeletePopupComponent,
        FactureIndividuelViewPdfComponent,
        SituationGlobaleActiviteComponent,
        FactureIndividuelleCompleteComponent,
        FactureIndividuelleCompleteModifyComponent,
        FactureIndividuelContinueInitiativeDialogComponent,
        FactureIndividuelContinueInitiativePopupComponent,
        FactureIndividuelConfirmeAnnulationDialogComponent,
        FactureIndividuelConfirmeAnnulationPopupComponent,
        FactureIndividuelListClientDialogComponent,
        FactureIndividuelListClientPopupComponent
    ],
    schemas: [CUSTOM_ELEMENTS_SCHEMA]
})
export class SitfacgatewayFactureIndividuelModule {}
