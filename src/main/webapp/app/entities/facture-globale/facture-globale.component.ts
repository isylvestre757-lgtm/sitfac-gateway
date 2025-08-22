import { Component, OnInit, OnDestroy } from '@angular/core';
import { HttpErrorResponse, HttpHeaders, HttpResponse } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription, Observable } from 'rxjs';
import { JhiEventManager, JhiParseLinks, JhiAlertService } from 'ng-jhipster';

import { IFactureGlobale } from 'app/shared/model/facture-globale.model';
import { AccountService, StateStorageService } from 'app/core';

import { ITEMS_PER_PAGE } from 'app/shared';
import { FactureGlobaleService } from './facture-globale.service';
import { FactureIndividuelService } from '../facture-individuel/facture-individuel.service';

import { DatePipe } from '@angular/common';
import * as moment from 'moment';
import { ExcelService } from 'app/shared/util/excel.service';
import { PrestataireService } from '../prestataire/prestataire.service';
import { IPrestataire } from 'app/shared/model/prestataire.model';
import { CODE_DISTRICT } from 'app/app.constants';
import * as XLSX from 'xlsx';
import * as FileSaver from 'file-saver';

import { IFactureTraiteImp } from 'app/shared/model/facture-traite-import';
import { IFactureIndividuel } from 'app/shared/model/facture-individuel.model';
import { FactureIndivAvecDetail } from 'app/shared/model/facture-individuelle-avec-detail.model';

import { TypePiece } from '../../shared/model/personne-physique.model';
import { forkJoin } from 'rxjs';

@Component({
    selector: 'jhi-facture-globale',
    templateUrl: './facture-globale.component.html',
    styleUrls: ['facture-globale.scss']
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

    isOpen = false;
    selectedFile: File | null = null;
    selectedFileName: string = '';

    files = [
        { name: 'MODELE_FACTURE_INITIATIVE_GRATUITE.xlsx', path: '/content/importation/MODELE_FACTURE_INITIATIVE_GRATUITE.xlsx' },
        { name: 'MODELE_FACTURE_MSD.xlsx', path: '/content/importation/MODELE_FACTURE_MSD.xlsx' }
    ];

    constructor(
        protected prestataireService: PrestataireService,
        protected factureGlobaleService: FactureGlobaleService,
        protected factureIndividuelService: FactureIndividuelService,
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
                        //  this.donnees = Object.keys(this.factureGlobalesAll).map(i => this.factureGlobalesAll[i]);
                        //  this.donnees.forEach(element => {
                        //      console.log('donnees ++ ' + element);
                        //  });
                        for (let factureGlobale of this.factureGlobalesAll) {
                            const dateFormat = 'dd-MM-yyyy';
                            this.dataFactureGlobale = {
                                // 'Acheteur': factureGlobale.assureur.structure?.libelle,
                                'Date édition': this.datePipe.transform(factureGlobale.insertDate, dateFormat),
                                'N° Facture': factureGlobale.numero,
                                Période:
                                    this.datePipe.transform(factureGlobale.dateDebut, dateFormat) +
                                    ' ' +
                                    this.datePipe.transform(factureGlobale.dateFin, dateFormat),
                                // 'Montant Total': factureGlobale.montant?.toLocaleString('fr-FR'),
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
        // console.log('SEND factureGlobale.etat ', factureGlobale.etat);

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
        //  Today + 1 day - needed if the current day must be included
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
                //  sort: this.sort(),
            })
            .subscribe((rest: HttpResponse<IFactureIndividuel[]>) => {
                // this.isLoading = false;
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

                //  Swal.fire('Succès', 'Exportation effectuée avec succès', 'success');
            } else {
                // Swal.fire('Erreur', 'Exportation a echouée', 'error');
            }
        }
    }

    exportFactureXlsx(list: any, heading: any, filename: string, type?: boolean): void {
        // const element = document.getElementById('table-to-download');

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
    // TELECHARGER LES MODELES DE FACTURES
    downloadFile(filePath: string) {
        if (!filePath) return;
        const link = document.createElement('a');
        link.href = filePath;
        link.download = filePath.split('/').pop();
        link.click();
    }

    onFileSelected(event: Event): void {
        const input = event.target as HTMLInputElement;
        if (input.files && input.files.length > 0) {
            this.selectedFile = input.files[0];
            this.selectedFileName = this.selectedFile.name;
        }
    }

    onCancel(fileInput: HTMLInputElement): void {
        this.isOpen = false;

        // Réinitialiser les variables
        this.selectedFile = null;
        this.selectedFileName = '';

        // Vider le champ input file
        if (fileInput) {
            fileInput.value = '';
        }
    }

    generateNumeroForFactureIndiv(): string {
        return 'FACT-' + moment().format('YYYYMMDD-HHmmss') + '-' + Math.floor(Math.random() * 1000);
    }

    excelSerialDateToMoment(serial: any): moment.Moment | undefined {
        const excelNumber = Number(serial);
        if (isNaN(excelNumber)) return undefined;

        //  Excel date to JS: 25569 = days between 1900-01-01 and 1970-01-01
        const utcDays = Math.floor(excelNumber - 25569);
        const utcSeconds = utcDays * 86400;
        const date = new Date(utcSeconds * 1000);
        return moment(date);
    }

    parseDate(dateInput: string | Date | moment.Moment): any {
        let d: moment.Moment;
        if (!dateInput) return undefined;

        if (typeof dateInput === 'string') {
            d = moment(dateInput, 'DD-MM-YYYY');
        } else {
            d = moment(dateInput);
        }

        return {
            year: d.year(),
            month: d.month() + 1,
            day: d.date()
        };
    }

    parseFactureIndiv(header: string[], row: string[]): IFactureIndividuel {
        const map = (col: string) => {
            const index = header.findIndex(h => h && h.trim().toLowerCase() === col.toLowerCase());
            return index !== -1 ? row[index] : null;
        };

        const prestationsRaw = map('PRESTATIONS');
        const prestationsChoisies = prestationsRaw
            ? prestationsRaw
                  .toString()
                  .split(/[,;]+/)
                  .map(p => p.trim())
                  .filter(p => p !== '')
            : [];
        const montantStr = map('PRIX TOTAL');
        const dateStr = map('DATE');
        let numeroFacture = map('N° FACTURE');
        numeroFacture = numeroFacture && numeroFacture.toString().trim();
        let numeroFinal = numeroFacture && numeroFacture !== '' ? numeroFacture : this.generateNumeroForFactureIndiv();

        if (!numeroFinal) {
            numeroFinal = 'FACT-' + moment().format('YYYYMMDD-HHmmss') + '-' + Math.floor(Math.random() * 1000);
        }

        const datePrestation = this.excelSerialDateToMoment(dateStr);
        console.log(datePrestation ? datePrestation.format() : 'Date invalide');

        return {
            numero: numeroFinal,
            datePrestation: datePrestation,
            dateReception: moment().startOf('day'),
            insertDate: moment().startOf('day'),
            ticketModerateur: montantStr ? parseInt(montantStr) * 0.2 : undefined,
            tiersPayant: montantStr ? parseInt(montantStr) * 0.8 : undefined,
            montant: montantStr ? parseInt(montantStr) : undefined,
            typePiece: map('TYPE DE PIECE'),
            nimeroPiece: map('N° PIECE'), //  Enum backend (TypePiece)
            personnePhysique: {
                prenom: map('PRÉNOM'),
                nom: map('NOM'),
                genre: map('SEXE'),
                typePiece: map('TYPE DE PIECE'),
                piece: map('N° PIECE')
            },
            natureFacture: map('NATURE FACTURE'),
            serviceTraitant: map('SERVICES'),
            typeBeneficiaireId: this.researchTypeBeneficiaireId(map('TYPE BENEFICIAIRE'))
        };
    }

    researchTypeBeneficiaireId(type: string): number {
        switch (type) {
            case '0-5 ans':
                return 266; //  ID pour ASSURE
            case 'Plan Sesame':
                return 267; //  ID pour CONJOINT
            case 'Dialyse':
                return 268; //  ID pour ENFANT
            case 'Cesarienne':
                return 269; //  ID pour TITULAIRE CEC
            case 'Titulaire Carte CEC':
                return 357; //  ID pour TITULAIRE CEC
            case 'BSD_DA':
                return 362; //  ID pour BSD_DA
            case 'Adhésion Systématique Muraille verte':
                return 7; //  ID pour ADHESION SYSTEMATIQUE MURAILLE
            default:
                return -1; //  ID par défaut ou inconnu
        }
    }

    importExcel(): void {
        console.log('✅ Fonction importExcel appelée');
        try {
            if (!this.selectedFile) {
                this.jhiAlertService.warning('⚠️ Aucun fichier sélectionné !');
                return;
            }

            const file = this.selectedFile;
            const reader = new FileReader();

            reader.onloadend = () => {
                try {
                    // permet de recharger le même fichier si besoin
                    this.selectedFile = null;
                    this.selectedFileName = '';
                } catch (err) {
                    console.error('❌ Erreur dans reader.onloadend :', err);
                }
            };

            reader.onload = async (e: any) => {
                try {
                    const data = new Uint8Array(e.target.result);
                    const workbook = XLSX.read(data, { type: 'array' });
                    const sheet = workbook.Sheets[workbook.SheetNames[0]];

                    const rowsRaw = XLSX.utils.sheet_to_json<any>(sheet, { defval: null, raw: true, header: 1 });
                    const rows = rowsRaw.filter(
                        row => row && row.some(cell => cell !== null && cell !== undefined && cell.toString().trim() !== '')
                    );
                    console.log('🧾 Données brutes Excel :', rows);

                    const header = rows[0];
                    const dataRows = rows.slice(1); // toutes les lignes utiles après le header

                    const facturesIndiv: FactureIndivAvecDetail[] = [];

                    for (const row of dataRows) {
                        try {
                            const fiDTO = this.parseFactureIndiv(header, row);
                            if (!fiDTO || typeof fiDTO !== 'object') continue;

                            fiDTO.insertDate = fiDTO.insertDate || moment();
                            fiDTO.numero = fiDTO.numero || this.generateNumeroForFactureIndiv();
                            fiDTO.prestataireId = this.prestataire.id;
                            fiDTO.idRegion = this.prestataire.region.id;
                            fiDTO.idTypeStructure = this.prestataire.departement.id;
                            fiDTO.insertUserId = this.stateStorageService.getUserInfos().id;
                            fiDTO.etat = 'IMPORTE';

                            facturesIndiv.push({
                                fi: fiDTO,
                                dfi: [],
                                prestationsChoisies: [],
                                provenance: 'import_excel',
                                userInfos: this.stateStorageService.getUserInfos()
                            });

                            console.log('Facture individuelle:', fiDTO);
                        } catch (errRow) {
                            console.error('❌ Erreur traitement ligne Excel :', errRow, row);
                        }
                    }

                    if (facturesIndiv.length === 0) {
                        this.jhiAlertService.warning('Aucune ligne valide trouvée dans le fichier Excel.');
                        return;
                    }

                    // ⛓ Crée une liste d'observables pour les appels API
                    const observables = facturesIndiv.map(fiWrapper => this.factureIndividuelService.createFactureIndiv(fiWrapper));

                    // ⏳ Attend que tous les appels soient terminés
                    forkJoin(observables).subscribe({
                        next: responses => {
                            try {
                                const createdFactures: IFactureIndividuel[] = [];

                                responses.forEach(res => {
                                    try {
                                        const facture = res && res.body ? (res.body as IFactureIndividuel) : null;
                                        if (facture) {
                                            createdFactures.push(facture);
                                        }
                                    } catch (errRes) {
                                        console.error('❌ Erreur traitement réponse API :', errRes, res);
                                    }
                                });

                                const allDates = createdFactures
                                    .map(f => (f.datePrestation ? moment(f.datePrestation) : null))
                                    .filter(d => d && d.isValid());

                                const dateMin = allDates.length > 0 ? moment.min(allDates) : null;
                                const dateMax = allDates.length > 0 ? moment.max(allDates) : null;

                                console.log('📅 Date min trouvée :', dateMin ? dateMin.format('YYYY-MM-DD') : 'Aucune');
                                console.log('📅 Date max trouvée :', dateMax ? dateMax.format('YYYY-MM-DD') : 'Aucune');
                                console.log('🧾 Factures individuelles créées :', createdFactures.length);

                                this.jhiAlertService.success(
                                    '✅ Importation des factures individuelles terminée ! Elles sont bien enregistrées:'
                                );

                                const factureGlobale: IFactureGlobale = {
                                    code: 'FG-',
                                    numero: 'FG-' + moment().format('YYYYMMDD-HHmmss'),
                                    insertDate: moment(),
                                    dateEmission: moment(),
                                    dateReception: moment(),
                                    montant: createdFactures.reduce((sum, f) => sum + (f.montant || 0), 0),
                                    ticketModerateur: createdFactures.reduce((sum, f) => sum + (f.ticketModerateur || 0), 0),
                                    tiersPayant: createdFactures.reduce((sum, f) => sum + (f.tiersPayant || 0), 0),
                                    nbrFacturesIndiv: createdFactures.length,
                                    nbrPatient: createdFactures.length,
                                    listFacturesIndivs: createdFactures,
                                    prestataireId: this.prestataire.id,
                                    regionId: this.prestataire.region.id,
                                    departementId: this.prestataire.departement.id,
                                    prestataire: this.prestataire,
                                    codeDistrict: this.prestataire.pyramideSanitaire.code,
                                    codeStructure: this.prestataire.structure.code,
                                    codeTypeStructure: this.prestataire.typePrestataire.code,
                                    etat: 'IMPORTE',
                                    insertUserId: this.stateStorageService.getUserInfos().id,
                                    dateDebut: dateMin,
                                    dateFin: dateMax
                                };

                                if (!factureGlobale.codeDistrict || !factureGlobale.codeTypeStructure) {
                                    console.error('❌ Informations manquantes pour la facture globale :', factureGlobale);
                                    this.jhiAlertService.error('Le code district ou le code type structure est manquant.');
                                    return;
                                }

                                console.log('🧾 Facture globale à créer :', factureGlobale);

                                this.factureGlobaleService.create(factureGlobale).subscribe({
                                    next: res => {
                                        try {
                                            console.log('🧾 Facture globale créée :', res.body);
                                            this.jhiAlertService.success('✅ Facture globale générée avec succès !');
                                        } catch (errCreateFG) {
                                            console.error('❌ Erreur dans next création facture globale :', errCreateFG);
                                        }
                                    },
                                    error: err => {
                                        console.error('❌ Erreur création facture globale :', err);
                                        this.jhiAlertService.error('Erreur lors de la création de la facture globale.');
                                    }
                                });
                            } catch (errNext) {
                                console.error('❌ Erreur traitement forkJoin next :', errNext);
                            }
                        },
                        error: err => {
                            console.error("❌ Erreur lors de la creation d'une facture globale :", err);
                            this.jhiAlertService.error('Erreur lors de la création de la facture globale.');
                        }
                    });
                } catch (errLoad) {
                    console.error('❌ Erreur reader.onload :', errLoad);
                    this.jhiAlertService.error('Erreur lors du traitement du fichier Excel.');
                }
            };

            reader.readAsArrayBuffer(file);
        } catch (err) {
            console.error('❌ Erreur globale importExcel :', err);
            this.jhiAlertService.error("Erreur inattendue lors de l'import du fichier.");
        }
    }

    camelCase(str: string): string {
        return str
            .toLowerCase()
            .replace(/[^a-z0-9]/g, ' ')
            .replace(/ (.)/g, (_, g1) => g1.toUpperCase());
    }

    convertExcelDate(value: any): string | null {
        if (!value) return null;
        const excelEpoch = new Date((value - 25569) * 86400 * 1000);
        return excelEpoch.toISOString().split('T')[0]; //  format yyyy-MM-dd
    }

    exportExcel() {
        this.factureGlobaleService
            .queryAllByCriteres(this.stateStorageService.getUserInfos().idStructure, this.dateDebut, this.dateFin, this.numero)
            .toPromise()
            .then(async (res: HttpResponse<IFactureGlobale[]>) => {
                this.factureGlobalesAll = res.body ? res.body : [];

                if (this.factureGlobalesAll.length === 0) {
                    this.jhiAlertService.info("Il n'existe pas de facture globale");
                    return;
                }

                const dateFormat = 'dd-MM-yyyy';
                const workbook = XLSX.utils.book_new();
                const usedSheetNames = new Set<string>();

                const cleanSheetName = (name: string): string => {
                    return name.replace(/[\\/?*[\]:]/g, '_').substring(0, 31);
                };

                for (let i = 0; i < this.factureGlobalesAll.length; i++) {
                    const fg = this.factureGlobalesAll[i];
                    const response = await this.factureGlobaleService
                        .getFactureIndivsByFactureGlobale({
                            factureGlobaleId: fg.id
                        })
                        .toPromise();
                    const facturesIndiv = response && response.body ? response.body : [];

                    const data: any[][] = [];

                    //  Titre principal
                    data.push([`FACTURE GLOBALE : ${fg.numero}`]);
                    data.push([]); //  ligne vide

                    //  Entête facture globale
                    const headerGlobal = [
                        'N° Facture',
                        'Code',
                        'Montant Total',
                        'Date début',
                        'Date fin',
                        'Assureur',
                        'Prestataire',
                        'État',
                        'Commune',
                        'Région',
                        'Département',
                        'Type Structure'
                    ];
                    const rowGlobal = [
                        fg.numero || '',
                        fg.code || '',
                        fg.montant ? fg.montant.toLocaleString('fr-FR') : '',
                        this.datePipe.transform(fg.dateDebut, dateFormat),
                        this.datePipe.transform(fg.dateFin, dateFormat),
                        fg.assureur && fg.assureur.structure && fg.assureur.structure.libelle ? fg.assureur.structure.libelle : '',
                        fg.prestataire && fg.prestataire.structure && fg.prestataire.structure.libelle
                            ? fg.prestataire.structure.libelle
                            : '',
                        fg.etat || '',
                        fg.prestataire && fg.prestataire.commune && fg.prestataire.commune.libelle ? fg.prestataire.commune.libelle : '',
                        fg.prestataire && fg.prestataire.region && fg.prestataire.region.libelle ? fg.prestataire.region.libelle : '',
                        fg.prestataire && fg.prestataire.departement && fg.prestataire.departement.libelle
                            ? fg.prestataire.departement.libelle
                            : '',
                        fg.codeTypeStructure || ''
                    ];
                    data.push(headerGlobal);
                    data.push(rowGlobal);

                    data.push([]);
                    data.push(['LISTE DES FACTURES INDIVIDUELLES']);
                    data.push([]);

                    //  Entête des factures individuelles
                    const headerIndiv = [
                        'N° Facture',
                        'Montant',
                        'Ticket modérateur',
                        'Tiers payant',
                        'Nature',
                        'État',
                        'Nom Patient',
                        'Prénom Patient',
                        'Type bénéficiaire',
                        'Type pièce',
                        'N° Pièce',
                        'Date prise en charge'
                    ];
                    data.push(headerIndiv);

                    //  Corps des factures individuelles
                    facturesIndiv.forEach(fi => {
                        data.push([
                            fi.numero || '',
                            fi.montant || 0,
                            fi.ticketModerateur || 0,
                            fi.tiersPayant || 0,
                            fi.natureFacture || '',
                            fi.etat || '',
                            fi.personnePhysique && fi.personnePhysique.nom ? fi.personnePhysique.nom : '',
                            fi.personnePhysique && fi.personnePhysique.prenom ? fi.personnePhysique.prenom : '',
                            fi.personnePhysique && fi.personnePhysique.typeBeneficiaire ? fi.personnePhysique.typeBeneficiaire : '',
                            fi.typePiece || '',
                            fi.nimeroPiece || '',
                            this.datePipe.transform(fi.datePrestation, dateFormat)
                        ]);
                    });

                    let sheetName = cleanSheetName(fg.numero || 'FACTURE_' + fg.id);
                    const originalName = sheetName;
                    let suffix = 1;

                    while (usedSheetNames.has(sheetName)) {
                        sheetName = `${originalName}_${suffix}`;
                        suffix++;
                    }

                    usedSheetNames.add(sheetName);

                    const worksheet = XLSX.utils.aoa_to_sheet(data);
                    XLSX.utils.book_append_sheet(workbook, worksheet, sheetName);
                }

                const excelBuffer = XLSX.write(workbook, { bookType: 'xlsx', type: 'array' });
                const blob = new Blob([excelBuffer], {
                    type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'
                });

                FileSaver.saveAs(blob, 'FACTURES_GLOBALES_' + this.stateStorageService.getUserInfos().codeStructure + '.xlsx');
            })
            .catch((err: HttpErrorResponse) => {
                this.onError(err.message);
            });
    }
}
