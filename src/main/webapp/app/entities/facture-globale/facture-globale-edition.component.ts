import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { IFactureGlobale, FactureGlobale } from 'app/shared/model/facture-globale.model';
import { FactureGlobaleService } from './facture-globale.service';
import { DatePipe } from '@angular/common';
import { JhiAlertService } from 'ng-jhipster';
import { StateStorageService } from 'app/core';
import { ConfirmationDialogService } from 'app/confirmation-dialog/confirmation-dialog.service';
import { IDetailFactureGlobal } from 'app/shared/model/detail-facture-global.model';
import { DetailFactureGlobalService } from '../detail-facture-global';
import { FactureIndividuelService } from '../facture-individuel';
import { DATE_FORMAT } from 'app/shared';
import * as moment from 'moment';
import { IFactureIndividuel } from 'app/shared/model/facture-individuel.model';
import { NgxSpinnerService } from 'ngx-spinner';
@Component({
    selector: 'jhi-facture-globale-edition',
    templateUrl: './facture-globale-edition.component.html'
})
export class FactureGlobaleEditionComponent implements OnInit {
    factureGlobale: IFactureGlobale;
    listFactureGlobales: IFactureGlobale[];

    listFacturesIndivs?: IFactureIndividuel[];

    isSaving: boolean;

    fromDate: string;
    toDate: string;
    montantTotal: any;
    typeFacture: string;

    detailFactureGlobal: IDetailFactureGlobal;

    cfa = new Intl.NumberFormat('fr-FR', {
        style: 'currency',
        currency: 'CFA',
        minimumFractionDigits: 0
    });

    constructor(
        protected factureGlobaleService: FactureGlobaleService,
        protected factureIndividuelService: FactureIndividuelService,
        protected activatedRoute: ActivatedRoute,
        private datePipe: DatePipe,
        protected jhiAlertService: JhiAlertService,
        protected stateStorageService: StateStorageService,
        protected confirmationDialogService: ConfirmationDialogService,
        protected detailFactureGlobalService: DetailFactureGlobalService,
        private spinner: NgxSpinnerService,
        protected router: Router
    ) {}

    ngOnInit() {
        this.listFacturesIndivs = [];
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ factureGlobale }) => {
            this.factureGlobale = factureGlobale;
        });
        this.today();
        this.previousMonth();
    }

    showFactureGlobale() {
        this.prepareFactureGlobale(this.fromDate, this.toDate, this.typeFacture);
    }

    prepareFactureGlobale(fromDate: string, toDate: string, typeFacture: string) {
        console.log(' TypeFacture ::::::::   ', typeFacture);
        this.factureGlobaleService
            .prepareFactureGlobale(this.stateStorageService.getUserInfos().idStructure, fromDate, toDate, typeFacture, 'GENERE')
            .subscribe(
                (res: HttpResponse<IFactureGlobale[]>) => {
                    if (res.body.length != 0) {
                        this.listFactureGlobales = res.body;
                        console.log(' this.listFactureGlobales', this.listFactureGlobales);
                        let mnttTotal = 0;
                        for (let facture of this.listFactureGlobales) {
                            mnttTotal = mnttTotal + facture.montant;

                            if (facture.assureur.structure.code === 'INITIATIVE_GRATUITE_CSU') {
                                facture.estGratuit = true;
                            } else {
                                facture.estGratuit = false;
                            }
                        }

                        this.montantTotal = this.cfa.format(mnttTotal);
                    } else {
                        this.listFactureGlobales = [];
                        this.montantTotal = 0;
                        this.jhiAlertService.warning('Aucune facture non traitée sur cette période', null, null);
                    }
                },
                (res: HttpErrorResponse) => this.onError(res.message)
            );
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        if (this.factureGlobale.id !== undefined) {
            this.subscribeToSaveResponse(this.factureGlobaleService.update(this.factureGlobale));
        } else {
            this.subscribeToSaveResponse(this.factureGlobaleService.create(this.factureGlobale));
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<IFactureGlobale>>) {
        result.subscribe((res: HttpResponse<IFactureGlobale>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
    }

    protected subscribeToSaveDetailFactureGlobaleResponse(result: Observable<HttpResponse<IDetailFactureGlobal>>) {
        result.subscribe((res: HttpResponse<IDetailFactureGlobal>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
    }

    protected onSaveSuccess() {
        this.isSaving = false;
        this.previousState();
    }

    protected onSaveError() {
        this.isSaving = false;
    }

    previousMonth() {
        const dateFormat = 'yyyy-MM-dd';
        let fromDate: Date = new Date();

        if (fromDate.getMonth() === 0) {
            fromDate = new Date(fromDate.getFullYear() - 1, 11, fromDate.getDate());
        } else {
            fromDate = new Date(fromDate.getFullYear(), fromDate.getMonth() - 1, fromDate.getDate());
        }

        this.fromDate = this.datePipe.transform(fromDate, dateFormat);
    }

    today() {
        const dateFormat = 'yyyy-MM-dd';
        // Today + 1 day - needed if the current day must be included
        const today: Date = new Date();
        today.setDate(today.getDate() + 1);
        const date = new Date(today.getFullYear(), today.getMonth(), today.getDate());
        this.toDate = this.datePipe.transform(date, dateFormat);
    }

    protected onError(errorMessage: string) {
        this.jhiAlertService.error(errorMessage, null, null);
    }

    protected onSuccess(succesMessage: string) {
        this.jhiAlertService.success(succesMessage, null, null);
    }

    openConfirmGeneration(factureGlobale: IFactureGlobale) {
        this.confirmationDialogService
            .confirm(
                'Confirmation génération facture globale.',
                'Etes vous sur de bien vouloir générer cette facture globale pour ' + factureGlobale.assureur.structure.libelle + ' ?'
            )
            .then(confirmed => {
                if (confirmed) {
                    this.factureGlobale = new FactureGlobale();
                    this.factureGlobale.assureurId = factureGlobale.assureur.id;
                    this.factureGlobale.insertUserId = this.stateStorageService.getUserInfos().id;
                    this.factureGlobale.prestataireId = factureGlobale.prestataireId;
                    this.factureGlobale.regionId = factureGlobale.prestataire.region.id;
                    this.factureGlobale.departementId = factureGlobale.prestataire.departement.id;
                    this.factureGlobale.code = 'FG';
                    this.factureGlobale.numero = this.factureGlobale.code;
                    this.factureGlobale.montant = factureGlobale.montant;
                    this.factureGlobale.ticketModerateur = factureGlobale.ticketModerateur;
                    this.factureGlobale.tiersPayant = factureGlobale.tiersPayant;
                    this.factureGlobale.nbrFacturesIndiv = factureGlobale.nbrFacturesIndiv;
                    this.factureGlobale.nbrPatient = factureGlobale.nbrPatient;
                    this.factureGlobale.codeStructure = this.stateStorageService.getUserInfos().codeStructure;
                    this.factureGlobale.typeStructure = this.stateStorageService.getUserInfos().codeTypeStructure;
                    this.factureGlobale.estGratuit = factureGlobale.estGratuit;

                    console.log('Factureeeeeeeeeeeee', factureGlobale);
                    console.log('factureGlobale.listFacturesIndivs', factureGlobale.listFacturesIndivs);

                    this.listFacturesIndivs = new Array();
                    for (const fi of factureGlobale.listFacturesIndivs) {
                        let factureIndiv: IFactureIndividuel;
                        factureIndiv = {
                            id: fi.id
                        };
                        this.listFacturesIndivs.push(factureIndiv);
                        console.log('this.listFacturesIndivs', this.listFacturesIndivs);
                    }
                    //this.factureGlobale.listFacturesIndivs = factureGlobale.listFacturesIndivs;
                    this.factureGlobale.listFacturesIndivs = this.listFacturesIndivs;
                    this.factureGlobale.typeBeneficiaireId = factureGlobale.typeBeneficiaireId;
                    this.factureGlobale.dateDebut = this.fromDate != null ? moment(this.fromDate, DATE_FORMAT) : null;
                    this.factureGlobale.dateFin = this.toDate != null ? moment(this.toDate, DATE_FORMAT) : null;
                    //CREATION FACTURE GLOBALE

                    if (this.factureGlobale.id === undefined) {
                        this.factureGlobale.etat = 'GENERE';

                        this.spinner.show();
                        console.log('ma facture globale', this.factureGlobale);

                        this.factureGlobaleService.create(this.factureGlobale).subscribe(
                            (res: HttpResponse<IFactureGlobale>) => {
                                this.factureGlobale = res.body;
                                this.spinner.hide();
                                this.onSuccess(
                                    'Facture globale enregistrée avec succès dans le système sous le numéro ' + this.factureGlobale.numero
                                );
                                this.prepareFactureGlobale(this.fromDate, this.toDate, this.typeFacture);
                            },
                            (res: HttpErrorResponse) => {
                                this.spinner.hide();
                            }
                        );
                    } else {
                        this.jhiAlertService.warning('Cette facture a déjà été générée !', null, null);
                    }
                }
            })
            .catch(() =>
                console.log('User dismissed the dialog (e.g., by using ESC, clicking the cross icon, or clicking outside the dialog)')
            );
    }
}
