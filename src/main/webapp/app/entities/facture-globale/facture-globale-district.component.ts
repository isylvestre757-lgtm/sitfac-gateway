import { Component, OnInit, OnDestroy } from '@angular/core';
import { HttpErrorResponse, HttpHeaders, HttpResponse } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription, Observable } from 'rxjs';
import { JhiEventManager, JhiParseLinks, JhiAlertService } from 'ng-jhipster';

import { IFactureGlobale } from 'app/shared/model/facture-globale.model';
import { AccountService, StateStorageService } from 'app/core';

import { ITEMS_PER_PAGE } from 'app/shared';
import { FactureGlobaleService } from './facture-globale.service';
import { DatePipe } from '@angular/common';
import * as moment from 'moment';
import { ExcelService } from 'app/shared/util/excel.service';
import { PrestataireService } from '../prestataire/prestataire.service';
import { IPrestataire } from 'app/shared/model/prestataire.model';
import { CODE_DISTRICT } from 'app/app.constants';
import { IPyramideSanitaire } from 'app/shared/model/pyramide-sanitaire.model';
import { IInfosPrestataire } from 'app/shared/dto/infos-prestataire';
import { IDistrict } from 'app/shared/model/district.model';

@Component({
    selector: 'jhi-facture-globale-district',
    templateUrl: './facture-globale-district.component.html'
})
export class FactureGlobaleDistrictComponent implements OnInit, OnDestroy {
    pyramideSanitaire: IPyramideSanitaire;
    prestataires: IInfosPrestataire[];
    prestataire: IInfosPrestataire;
    currentAccount: any;
    factureGlobales: IFactureGlobale[];
    factureGlobale: IFactureGlobale;
    factureGlobalesAll: IFactureGlobale[];
    error: any;
    success: any;
    eventSubscriber: Subscription;
    routeData: any;
    links: any;
    totalItems: any;
    itemsPerPage: any;
    page: any;
    predicate: any;
    previousPage: any;
    reverse: any;

    isSaving: boolean;
    dateDebut: string;
    dateFin: string;
    numero: string;

    dateDebutSearch: string;
    dateFinSearch: string;
    numeroSearch: string;
    prestataireSearch: string;

    data: any;
    donnees: any;
    dataFactureGlobale: any;
    isSearch: boolean;

    isDistrict: boolean;

    district: IDistrict;

    constructor(
        protected prestataireService: PrestataireService,
        protected factureGlobaleService: FactureGlobaleService,
        protected parseLinks: JhiParseLinks,
        protected jhiAlertService: JhiAlertService,
        protected accountService: AccountService,
        protected activatedRoute: ActivatedRoute,
        protected router: Router,
        protected eventManager: JhiEventManager,
        protected stateStorageService: StateStorageService,
        private excelService: ExcelService,
        protected datePipe: DatePipe
    ) {
        this.itemsPerPage = ITEMS_PER_PAGE;
        this.routeData = this.activatedRoute.data.subscribe(data => {
            this.page = data.pagingParams.page;
            this.previousPage = data.pagingParams.page;
            this.reverse = data.pagingParams.ascending;
            this.predicate = data.pagingParams.predicate;
        });
    }

    loadPyramideSanitaire() {
        this.factureGlobaleService.findDistrict(this.stateStorageService.getUserInfos().idStructure).subscribe(
            (res: HttpResponse<IDistrict>) => {
                this.district = res.body;
                this.loadPrestataires(this.district.pyramideSanitaireId);
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );
        /* this.factureGlobaleService.queryPyramideSanitaireByCode(this.stateStorageService.getUserInfos().codeStructure).subscribe(
            (res: HttpResponse<IPyramideSanitaire>) => {
                this.pyramideSanitaire = res.body;
                this.loadPrestataires(this.pyramideSanitaire.id);
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        ); */
    }

    loadPrestataires(pyramidaSanitaireId: number) {
        this.prestataireService.queryPrestatairesByPyramideSanitaire(pyramidaSanitaireId).subscribe(
            (res: HttpResponse<IInfosPrestataire[]>) => {
                this.prestataires = res.body;
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );
    }

    loadAll() {
        this.factureGlobales = new Array();
        this.factureGlobaleService
            .queryDistrict({
                page: this.page - 1,
                size: this.itemsPerPage,
                sort: this.sort(),
                codeDistrict: this.stateStorageService.getUserInfos().codeStructure,
                prestataireId: this.prestataireSearch,
                numero: this.numeroSearch !== undefined && this.numeroSearch !== null ? this.numeroSearch : '',
                dateDebut: this.dateDebutSearch !== undefined && this.dateDebutSearch !== null ? this.dateDebutSearch : '',
                dateFin: this.dateFinSearch !== undefined && this.dateFinSearch !== null ? this.dateFinSearch : ''
            })
            .subscribe(
                (res: HttpResponse<IFactureGlobale[]>) => this.paginateFactureGlobales(res.body, res.headers),
                (res: HttpErrorResponse) => this.onError(res.message)
            );
    }

    loadPage(page: number) {
        if (page !== this.previousPage) {
            this.previousPage = page;
            this.transition();
        }
    }

    getFactureGlobaleByPrestataire(prestataireId: number) {
        // alert(prestataireId);
        if (prestataireId != null) {
            this.dateDebutSearch = '';
            this.dateFinSearch = '';
            this.numeroSearch = '';
            this.prestataireSearch = '' + prestataireId;
            this.loadAll();
        } else {
            this.prestataireSearch = '';
        }
    }

    transition() {
        this.router.navigate(['/facture-globale/district'], {
            queryParams: {
                page: this.page,
                size: this.itemsPerPage,
                sort: this.predicate + ',' + (this.reverse ? 'asc' : 'desc')
            }
        });
        this.loadAll();
    }

    clear() {
        this.page = 0;
        this.router.navigate([
            '/facture-globale',
            {
                page: this.page,
                sort: this.predicate + ',' + (this.reverse ? 'asc' : 'desc')
            }
        ]);
        this.loadAll();
    }

    ngOnInit() {
        this.dateDebutSearch = '';
        this.dateFinSearch = '';
        this.numeroSearch = '';
        this.prestataireSearch = '';

        this.loadPyramideSanitaire();
        this.isSearch = false;
        this.isSaving = false;
        this.loadAll();
        this.accountService.identity().then(account => {
            this.currentAccount = account;
        });
        this.registerChangeInFactureGlobales();

        this.today();
        this.previousYear();
        this.numero = '';
    }

    ngOnDestroy() {
        this.eventManager.destroy(this.eventSubscriber);
    }

    trackId(index: number, item: IFactureGlobale) {
        return item.id;
    }

    registerChangeInFactureGlobales() {
        this.eventSubscriber = this.eventManager.subscribe('factureGlobaleListModification', response => {
            this.onError(response.content);
            this.loadAll();
        });
    }
    sort() {
        const result = [this.predicate + ',' + (this.reverse ? 'asc' : 'desc')];
        if (this.predicate !== 'id') {
            result.push('id');
        }
        return result;
    }

    exportXlsx() {
        this.data = new Array();
        let dateD: string;
        let dateF: string;

        if (!this.isSearch) {
            dateD = '';
            dateF = '';
        } else {
            dateD = this.dateDebut;
            dateF = this.dateFin;
        }
        this.factureGlobaleService
            .queryAllByCriteres(this.stateStorageService.getUserInfos().idStructure, dateD, dateF, this.numero)
            .subscribe(
                (res: HttpResponse<IFactureGlobale[]>) => {
                    this.factureGlobalesAll = res.body;
                    if (this.factureGlobalesAll.length != null && this.factureGlobalesAll.length != 0) {
                        // this.donnees = Object.keys(this.factureGlobalesAll).map(i => this.factureGlobalesAll[i]);
                        // this.donnees.forEach(element => {
                        //     console.log('donnees ++ ' + element);
                        // });
                        for (let factureGlobale of this.factureGlobalesAll) {
                            const dateFormat = 'dd-MM-yyyy';
                            this.dataFactureGlobale = {
                                //'Acheteur': factureGlobale.assureur.structure?.libelle,
                                'Date édition': this.datePipe.transform(factureGlobale.insertDate, dateFormat),
                                'N° Facture': factureGlobale.numero,
                                Période:
                                    this.datePipe.transform(factureGlobale.dateDebut, dateFormat) +
                                    ' ' +
                                    this.datePipe.transform(factureGlobale.dateFin, dateFormat),
                                //'Montant Total': factureGlobale.montant?.toLocaleString('fr-FR'),
                                Etat: factureGlobale.etat
                            };

                            this.data.push(this.dataFactureGlobale);
                        }
                        this.excelService.exportAsExcelFile(
                            this.data,
                            'FACTURE_GLOBALE' + this.stateStorageService.getUserInfos().codeStructure
                        );
                    } else this.jhiAlertService.info("Il n'existe pas de facture globale ");
                },
                (res: HttpErrorResponse) => this.onError(res.message)
            );
    }

    protected paginateFactureGlobales(data: IFactureGlobale[], headers: HttpHeaders) {
        this.links = this.parseLinks.parse(headers.get('link'));
        this.totalItems = parseInt(headers.get('X-Total-Count'), 10);
        if (data.length !== 0 && data.length !== null) {
            this.factureGlobales = data;
        } else {
            this.jhiAlertService.error(
                'Facture non trouvée pour cette période (du ' +
                    moment(this.dateDebut).format('DD/MM/YYYY') +
                    ' au ' +
                    moment(this.dateFin).format('DD/MM/YYYY') +
                    ')'
            );
        }
    }

    protected onError(errorMessage: string) {
        this.jhiAlertService.error(errorMessage, null, null);
    }

    sendFactureGlobale(factureGlobale: IFactureGlobale) {
        console.log('SEND :::::: ', factureGlobale);
        this.isSaving = true;
        if (factureGlobale.etat === 'ENVOYEAUMCD') factureGlobale.etat = 'ENVOYEAUSR';
        else if (factureGlobale.etat === 'REJETE') factureGlobale.etat = 'RECEPTIONNE';
        factureGlobale.idUserInterventionDistrict = this.stateStorageService.getUserInfos().id;
        this.subscribeToSaveResponse(this.factureGlobaleService.update(factureGlobale));
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<IFactureGlobale>>) {
        result.subscribe((res: HttpResponse<IFactureGlobale>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
    }

    protected onSaveSuccess() {
        this.isSaving = false;
    }

    protected onSaveError() {
        this.isSaving = false;
    }

    search() {
        this.prestataireSearch = '';
        this.dateDebutSearch = this.dateDebut;
        this.dateFinSearch = this.dateFin;
        this.numeroSearch = '';
        this.loadAll();
    }

    previousYear() {
        const dateFormat = 'yyyy-MM-dd';
        let dateDebut: Date = new Date();

        if (dateDebut.getMonth() === 0) {
            dateDebut = new Date(dateDebut.getFullYear() - 1, 11, dateDebut.getDate());
        } else {
            dateDebut = new Date(dateDebut.getFullYear(), dateDebut.getMonth() - 1, dateDebut.getDate());
        }

        this.dateDebut = this.datePipe.transform(dateDebut, dateFormat);
    }

    today() {
        const dateFormat = 'yyyy-MM-dd';
        // Today + 1 day - needed if the current day must be included
        const today: Date = new Date();
        today.setDate(today.getDate() + 1);
        const date = new Date(today.getFullYear(), today.getMonth(), today.getDate());
        this.dateFin = this.datePipe.transform(date, dateFormat);
    }

    searchFacture() {
        if (this.numero != '' && this.numero != null) {
            this.dateDebutSearch = '';
            this.dateFinSearch = '';
            this.numeroSearch = this.numero;
            this.prestataireSearch = '';
            this.loadAll();
        } else {
            this.jhiAlertService.error('Veuillez insérer le numéro de la facture');
        }
    }
}
