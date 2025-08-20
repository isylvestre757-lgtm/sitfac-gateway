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
import * as XLSX from 'xlsx';
import { IFactureTraiteImp } from 'app/shared/model/facture-traite-import';
import { IFactureIndividuel } from 'app/shared/model/facture-individuel.model';

@Component({
    selector: 'jhi-facture-globale',
    templateUrl: './facture-globale.component.html'
})
export class FactureGlobaleComponent implements OnInit, OnDestroy {
    prestataire: IPrestataire;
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

    data: any;
    donnees: any;
    dataFactureGlobale: any;
    isSearch: boolean;

    isDistrict: boolean;
    listToExport?: IFactureTraiteImp[] = [];
    listFactInd?: IFactureIndividuel[];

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

    loadPrestataire() {
        this.prestataireService.queryPrestataireByStructure(this.stateStorageService.getUserInfos().idStructure).subscribe(
            (res: HttpResponse<IPrestataire>) => {
                this.prestataire = res.body;
                if (this.prestataire.pyramideSanitaire.niveau.code === CODE_DISTRICT) {
                    this.isDistrict = true;
                } else {
                    this.isDistrict = false;
                }
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );
    }

    loadAll() {
        this.factureGlobaleService
            .query({
                page: this.page - 1,
                size: this.itemsPerPage,
                sort: this.sort(),
                structureId: this.stateStorageService.getUserInfos().idStructure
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

    transition() {
        this.router.navigate(['/facture-globale'], {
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
        this.loadPrestataire();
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
            this.factureGlobales.forEach(c => {
                if (c.assureur.structure.code === 'INITIATIVE_GRATUITE_CSU') {
                    c.estGratuit = true;
                } else {
                    c.estGratuit = false;
                }
            });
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
        console.log('SEND :::::: ', factureGlobale.assureur.structure.libelle);

        this.isSaving = true;
        if (
            factureGlobale.etat === 'GENERE' &&
            factureGlobale.assureur.structure.libelle === 'CMU ASSUREUR CSU' &&
            this.stateStorageService.getUserInfos().codeTypeStructure !== 'EPS'
        )
            factureGlobale.etat = 'ENVOYEAUMCD';
        if (
            factureGlobale.etat === 'GENERE' &&
            factureGlobale.assureur.structure.libelle === 'CMU ASSUREUR CSU' &&
            this.stateStorageService.getUserInfos().codeTypeStructure === 'EPS'
        )
            factureGlobale.etat = 'ENVOYEAUSR';
        else if (factureGlobale.etat === 'GENERE' && factureGlobale.assureur.structure.libelle !== 'CMU ASSUREUR CSU')
            factureGlobale.etat = 'ENVOYE';
        else if (factureGlobale.etat === 'REJETE') factureGlobale.etat = 'RECEPTIONNE';
        //console.log('SEND factureGlobale.etat ', factureGlobale.etat);

        this.subscribeToSaveResponse(this.factureGlobaleService.update(factureGlobale));
    }

    sendFactureGlobaleDistrict(factureGlobale: IFactureGlobale) {
        if (this.prestataire.pyramideSanitaire.code !== undefined && this.prestataire.pyramideSanitaire.code !== null) {
            const codeDistrict = this.prestataire.pyramideSanitaire.code;
            console.log('SEND DISTRICT :::::: ', factureGlobale);
            this.isSaving = true;
            factureGlobale.codeDistrict = codeDistrict;
            factureGlobale.idUserEnvoiDistrict = this.stateStorageService.getUserInfos().id;
            this.subscribeToSaveResponse(this.factureGlobaleService.update(factureGlobale));
        } else {
            this.jhiAlertService.error('Prestataire introuvable !');
        }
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
        this.factureGlobales = new Array();
        this.factureGlobaleService
            .querySearch(this.stateStorageService.getUserInfos().idStructure, this.dateDebut, this.dateFin, {
                page: this.page - 1,
                size: this.itemsPerPage,
                sort: this.sort()
            })
            .subscribe(
                (res: HttpResponse<IFactureGlobale[]>) => this.paginateFactureGlobales(res.body, res.headers),
                (res: HttpErrorResponse) => this.onError(res.message)
            );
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

    export(fact: IFactureGlobale): void {
        this.listToExport = [];

        /*   this.factureGlobaleService.find(fact.id!).subscribe(res => {
          if (res.body) {
            fact = res.body;
          }
        });
     */

        this.factureGlobaleService
            .getFactureIndivsByFactureGlobale({
                factureGlobaleId: fact.id,
                size: this.itemsPerPage
                // sort: this.sort(),
            })
            .subscribe((rest: HttpResponse<IFactureIndividuel[]>) => {
                //this.isLoading = false;
                if (rest.body) {
                    fact.listFacturesIndivs = rest.body;
                    this.listFactInd = rest.body;
                }
            });

        if (this.listFactInd !== null && this.listFactInd !== undefined && this.listFactInd.length > 0) {
            this.listFactInd.forEach(f => {
                let factToExport: IFactureTraiteImp = {
                    datePrisEnCharge: f.personnePhysique.datePEC,
                    prenom: f.personnePhysique.prenom,
                    nom: f.personnePhysique.nom,
                    codeAssure: f.personnePhysique.code,
                    typeAssure: f.personnePhysique.typeBeneficiaire,
                    numeroEnregistrement: 0,
                    numeroLettreGaranti: 0,
                    sexe: f.personnePhysique.sexe,
                    adresse: f.personnePhysique.adresse,
                    telephone: f.personnePhysique.telephone,
                    service: f.serviceTraitant,
                    acte: 'N/A',
                    prixUnitaire: f.montant,
                    nombre: f.id,
                    ticketModerarteur: f.ticketModerateur,
                    tierPayant: f.tiersPayant
                };

                this.listToExport.push(factToExport);
            });

            const filename = ['Facture numero ', fact.code, '.xlsx'].join('');

            const heading = [
                [
                    'Date de prise en charge',
                    'Prenom',
                    'Nom',
                    'Code assuré',
                    'Type assuré',
                    'Numéro lettre de garantie',
                    "Numéro d'enregistrement du registre du prestataire",
                    'Sexe',
                    'Adresse',
                    'Telephone',
                    'Service',
                    'Acte',
                    'Prix unitaire',
                    'Nombre',
                    'Ticket moderateur',
                    'Tiers payant'
                ]
            ];

            console.log('listexp', this.listToExport);

            for (let index = 0; index < 1000; index++) {
                console.log(index);
            }

            if (this.listToExport.length > 0 && this.listToExport[0].codeAssure !== undefined && this.listToExport[0].codeAssure !== null) {
                this.exportFactureXlsx(this.listToExport, heading, filename);

                // Swal.fire('Succès', 'Exportation effectuée avec succès', 'success');
            } else {
                //Swal.fire('Erreur', 'Exportation a echouée', 'error');
            }
        }
    }

    exportFactureXlsx(list: any, heading: any, filename: string, type?: boolean): void {
        //const element = document.getElementById('table-to-download');

        /*  if (type) {
          
        } */

        const ws: XLSX.WorkSheet = XLSX.utils.json_to_sheet([]);

        /* generate workbook and add the worksheet */
        const wb: XLSX.WorkBook = XLSX.utils.book_new();
        XLSX.utils.sheet_add_aoa(ws, heading);

        XLSX.utils.sheet_add_json(ws, list, { origin: 'A2', skipHeader: true });

        XLSX.utils.book_append_sheet(wb, ws, 'Facture');

        /* save to file */
        XLSX.writeFile(wb, filename);
    }

    searchFacture() {
        if (this.numero != '' && this.numero != null) {
            this.factureGlobaleService.querySearchFacture(this.stateStorageService.getUserInfos().idStructure, this.numero).subscribe(
                (res: HttpResponse<IFactureGlobale>) => {
                    this.factureGlobale = res.body;
                    this.factureGlobales = new Array();
                    this.factureGlobales.push(this.factureGlobale);
                    this.isSearch = true;
                },
                (res: HttpErrorResponse) => this.jhiAlertService.error('Facture numéro: ' + this.numero + ' est introuvable')
            );
        } else {
            this.jhiAlertService.error('Veuillez insérer le numéro de la facture');
        }
    }
}
