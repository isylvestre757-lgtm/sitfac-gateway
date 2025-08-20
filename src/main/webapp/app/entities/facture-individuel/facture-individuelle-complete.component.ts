import { Component, OnInit, Type } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import * as moment from 'moment';
import { JhiAlertService } from 'ng-jhipster';
import { IFactureIndividuel, FactureIndividuel } from 'app/shared/model/facture-individuel.model';
import { FactureIndividuelService } from './facture-individuel.service';
import { IDetailFactureIndiv } from 'app/shared/model/detail-facture-indiv.model';
import { IAdhesionWithCotisation, AdhesionWithCotisation } from 'app/shared/model/adhesion-with-cotisation.model';
import { NgbModalRef, NgbModal, NgbTabChangeEvent, NgbTabset, NgbDateParserFormatter } from '@ng-bootstrap/ng-bootstrap';
import { Adhesion, IAdhesion } from 'app/shared/model/adhesion.model';
import { IPersonnePhysique } from 'app/shared/model/personne-physique.model';
import { ITypeAssure } from 'app/shared/model/type-assure.model';
import { IAdhesionWithCotisationAndConvention } from 'app/shared/model/adhesion-with-cotisation-and-convention.model';
import { ICotisation, Cotisation } from 'app/shared/model/cotisation.model';
import { IConvention, Convention } from 'app/shared/model/convention.model';
import { InfosFactureIndividuelle, IInfosFactureIndividuelle } from 'app/shared/model/infos-facture-individuelle.model';
import { IPrestation } from 'app/shared/model/prestation.model';
import { IPrestationChoisie, PrestationChoisie } from 'app/shared/model/prestation-choisie.model';
import { IPathologie } from 'app/shared/model/pathologie.model';
import { PathologieService } from '../pathologie/pathologie.service';
import { IDetailFactureIndivPresta, DetailFactureIndivPresta } from 'app/shared/model/detail-facture-indiv-presta.model';
import { FactureIndivAvecDetail } from 'app/shared/model/facture-individuelle-avec-detail.model';
import { StateStorageService } from 'app/core/auth/state-storage.service';
import { IPrestationsProduits } from 'app/shared/model/prestations-produits.model';
import { IPrestationProduitStock } from 'app/shared/model/prestation-produit-stock.model';
import { IDataResponseFactureIndiv } from 'app/shared/model/data-response-facture-indiv.model';
import { IdLibelleStructure, IIdLibelleStructure } from 'app/shared/model/id-libelle-structure';
import { IClient, Client } from 'app/shared/model/client.model';
import { ITypeBeneficiaire, TypeBeneficiaire } from 'app/shared/model/type-beneficiaire.model';
import { Moment } from 'moment';
import { NgbDateFRParserFormatter } from 'app/shared/util/dateformat';
import { IStructureTypeBeneficiaire, StructureTypeBeneficiaire } from 'app/shared/model/structure-type-beneficiaires.model';
import { IStructure, Structure } from 'app/shared/model/structure.model';
import { ITypeStructure, TypeStructure } from 'app/shared/model/type-structure.model';
import { InfosRegimeAdhesion, IInfosRegimeAdhesion } from 'app/shared/model/infos-regime-adhesion';
import { IdLibelleRegime } from 'app/shared/model/id-libelle-regime';
import { FactureIndividuelContinueInitiativeDialogComponent } from './facture-individuel-continue-initiative-dialog.component';
import { DATE_FORMAT } from 'app/shared/constants/input.constants';

import * as pdfMake from 'pdfmake/build/pdfmake.js';
import * as pdfFonts from 'pdfmake/build/vfs_fonts.js';
import { NONE_TYPE } from '@angular/compiler/src/output/output_ast';
import { IFactureIndivPdf } from 'app/shared/model/facture-indiv-pdf.model';
import { FactureIndividuelListClientDialogComponent } from './facture-individuel-list-client-dialog.component';
import { ServicesService } from '../sitfac/services/services.service';
import { IServices } from 'app/shared/model/sitfac/services.model';
import { PrestataireSoinsService } from '../sitfac/prestataire-soins/prestataire-soins.service';
import { IPrestataireSoins } from 'app/shared/model/sitfac/prestataire-soins.model';
import { IForfait } from 'app/shared/model/forfait.model';
import { IPrestaionExclueConvention } from 'app/shared/model/prestation-exclue-convention';
import { IForfaits } from 'app/shared/model/forfaits.model';
import { ForfaitChoisi, IForfaitChoisi } from 'app/shared/model/forfait-choisi.model';
import { IPaquetSoins } from 'app/shared/model/paquet-soins.model';
import { IPaquetSoinsUnitePrestation } from 'app/shared/model/paquet-soins-unite-prestation.model';
import { log } from 'console';
import { FactureIndivUdamAvecDetail } from 'app/shared/model/facture-individuelleUdam-avec-detail.model';
import { DetailFactureIndivForfait, IDetailFactureIndivForfait } from 'app/shared/model/detail-facture-indiv-forfait.model';
import { IInfosFactureIndividuelleUdam, InfosFactureIndividuelleUdam } from 'app/shared/model/infos-facture-individuelle-udam.model';
import { ITarifPrestaStructure, TarifPrestaStructure } from 'app/shared/model/tarif-presta-structure.model';
import { TarifPrestaStructureService } from '../tarif-presta-structure';
pdfMake.vfs = pdfFonts.pdfMake.vfs;

@Component({
    selector: 'jhi-facture-individuelle-complete',
    templateUrl: './facture-individuelle-complete.component.html',
    styleUrls: ['./facture-individuel.scss'],
    providers: [{ provide: NgbDateParserFormatter, useClass: NgbDateFRParserFormatter }]
})
export class FactureIndividuelleCompleteComponent implements OnInit {
    services: IServices[];
    prestataireSoins: IPrestataireSoins[];
    assureurs: IdLibelleStructure[];
    assureur: IdLibelleStructure;
    typeFacturation?: string;
    prestations: IPrestation[];
    prestationsConventionnees: IPrestation[];
    forfaitsConventionnes: IForfait[];
    produits: IPrestationProduitStock[];
    forfaitsChoisis: IForfaitChoisi[];
    prestationsChoisies: IPrestationChoisie[];
    prestationChoisie: IPrestationChoisie;
    forfaitChoisi: IForfaitChoisi;
    pathologies: IPathologie[];
    pathologiesChoisies: IPathologie[];
    listpaquetUnitesTB: IPaquetSoinsUnitePrestation[] = [];
    listUniteTB: number[] = [];
    paquetSoinTB: IPaquetSoins;
    typeBenef!: ITypeBeneficiaire;
    keyword = 'libelle';
    prestationExclue?: IPrestaionExclueConvention[] = [];
    allItemsSelected: boolean;
    forfaits: IForfait[];
    factureIndividuel: IFactureIndividuel;
    factureIndivAvecDetail: FactureIndivAvecDetail;
    factureIndivUdamAvecDetail: FactureIndivUdamAvecDetail;
    detailFactureIndivPrestas: IDetailFactureIndivPresta[];
    detailFactureIndivPresta: IDetailFactureIndivPresta;
    isSaving: boolean;

    detailfactureindivs: IDetailFactureIndiv[];
    insertDateDp: any;
    updateDateDp: any;
    dateEmissionDp: any;
    dateReceptionDp: any;
    datePrestation: any;

    //adhesion: IAdhesionWithCotisation;
    adherent: IAdhesion;
    personnePhysique: IPersonnePhysique;
    typeAssure: ITypeAssure;

    adhesion?: IAdhesion;
    cotisation?: ICotisation;
    convention?: IConvention;

    modalRef: NgbModalRef;

    infosFactureIndividuelleUdam: IInfosFactureIndividuelleUdam;
    infosFactureIndividuelle: IInfosFactureIndividuelle;
    adhesionWithCotisationAndConvention: IAdhesionWithCotisationAndConvention;
    codeAssure: string;

    prestationsNonConventionnees: IPrestation[];
    libBouton: string;

    modeFacturation: number;

    detailFactureIndivForfaits: IDetailFactureIndivForfait[];
    detailFactureIndivForfait: IDetailFactureIndivForfait;

    // Critères de recherche initiative de gratuité
    typePieceRecherche: string;
    pieceRecherche: string;
    nomRecherche: string;
    prenomRecherche: string;
    dateNaissanceRecherche: Moment;

    client: IClient;
    typeBeneficiaire: ITypeBeneficiaire;
    typeBeneficiaires: ITypeBeneficiaire[];
    structure: IStructure;
    structureTypeBeneficiaire: IStructureTypeBeneficiaire;

    conventionInitiativeGratuite?: Convention;
    accesInitiative: number;

    regimes: IdLibelleRegime[];

    choixRegime: string;

    rechercheSibio: boolean;

    infosRegime: IInfosRegimeAdhesion;
    infosRegimes: IInfosRegimeAdhesion[];

    pdfSource: any;
    infosFacture: IFactureIndivPdf;

    datenaisConnu: Boolean;
    datenaisObligatoire: Boolean;
    ageClient: string;
    ageUnite: string;

    constructor(
        protected prestataireSoinsService: PrestataireSoinsService,
        protected servicesService: ServicesService,
        private stateStorageService: StateStorageService,
        protected pathologieService: PathologieService,
        private modalService: NgbModal,
        protected jhiAlertService: JhiAlertService,
        protected factureIndividuelService: FactureIndividuelService,
        protected tarifPrestaStructureService: TarifPrestaStructureService,
        private router: Router,
        protected activatedRoute: ActivatedRoute
    ) {}

    ngOnInit() {
        this.datenaisObligatoire = false;
        this.infosRegime = new InfosRegimeAdhesion();
        this.infosRegimes = new Array();
        this.rechercheSibio = false;
        this.accesInitiative = 0;
        this.initClient();
        this.typeBeneficiaire = new TypeBeneficiaire();
        this.typeBeneficiaire = null;
        this.structure = new Structure();
        this.structure.type = new TypeStructure();
        this.structureTypeBeneficiaire = new StructureTypeBeneficiaire();
        this.typePieceRecherche = '';
        this.pieceRecherche = '';
        this.nomRecherche = '';
        this.prenomRecherche = '';
        this.dateNaissanceRecherche = null;

        this.chargementBeneficiaireGratuite();

        this.modeFacturation = 1;
        this.codeAssure = '';
        this.libBouton = 'Recherche';
        this.prestations = new Array();
        this.prestationsChoisies = new Array();
        this.pathologies = new Array();
        this.pathologiesChoisies = new Array();
        this.factureIndividuel = new FactureIndividuel();
        this.adherent = new Adhesion();
        this.vider();
        this.isSaving = false;
        this.infosFactureIndividuelleUdam = new InfosFactureIndividuelleUdam();
        this.infosFactureIndividuelle = new InfosFactureIndividuelle();
        this.assureur = new IdLibelleStructure();
        this.assureur = {
            id: null,
            libelle: null
        };

        this.datenaisConnu = false;
        this.ageClient = '';
        this.ageUnite = 'ANS';

        this.chargerRegimes();
        this.activatedRoute.data.subscribe(
            ({ infosFactureIndividuelle }) => {
                console.log('infosFactureIndividuelle', infosFactureIndividuelle);
                if (infosFactureIndividuelle !== null) {
                    this.rechercheSibio = true;
                    this.infosFactureIndividuelle = infosFactureIndividuelle;
                    console.log('nb', this.infosFactureIndividuelle.nbreRegime);
                    if (this.infosFactureIndividuelle.nbreRegime === 2) {
                        //BIG - A REVOIR CETTE PARTIE SI AJOUT NEW REGIME
                        this.choixRegime = 'SOLDE';
                        this.modeFacturation = 3;
                        this.infosRegime = this.infosFactureIndividuelle.infosRegimes[0];
                        this.infosRegimes = this.infosFactureIndividuelle.infosRegimes;
                    } else {
                        if (this.infosFactureIndividuelle.choixRegime === 'MUTUELLE') {
                            this.choixRegime = 'MUTUELLE';
                            this.modeFacturation = 1;
                        } else if (this.infosFactureIndividuelle.choixRegime === 'AUDAM') {
                            this.choixRegime = 'AUDAM';
                            this.modeFacturation = 5;
                        } else if (this.infosFactureIndividuelle.choixRegime === 'SOLDE') {
                            this.choixRegime = 'SOLDE';
                            this.modeFacturation = 3;
                        } else if (this.infosFactureIndividuelle.choixRegime === 'INITIATIVE GRATUITE') {
                            this.client = this.infosFactureIndividuelle.client;
                            // if (this.client !== null && this.client.dateNaissance !== null) {
                            //     this.client.dateNaissance = moment(this.client.dateNaissance).utc();
                            // }
                            this.modeFacturation = 2;
                        } else if (this.infosFactureIndividuelle.choixRegime === '') {
                            this.client = this.infosFactureIndividuelle.client;
                            this.choixRegime = 'INITIATIVE_GRATUITE_CSU';
                            this.infosFactureIndividuelle.choixRegime = 'INITIATIVE GRATUITE';
                            this.modeFacturation = 2;
                        }
                        if (this.client === null || this.client.id === undefined || this.client.id === null) {
                            if (this.infosFactureIndividuelle.msgErreur !== null) {
                                this.ouvrirDialog();
                            }
                        }
                    }
                } else {
                    this.infosFactureIndividuelleUdam = new InfosFactureIndividuelleUdam();
                    this.infosFactureIndividuelle = new InfosFactureIndividuelle();
                }
            },
            (res: any) => this.onError(res.error.errorKey !== undefined ? res.error.errorKey : null)
        );

        this.servicesService
            .queryStructure(this.stateStorageService.getUserInfos().idStructure)
            .subscribe(
                (res: HttpResponse<IServices[]>) => (this.services = res.body),
                (res: HttpErrorResponse) => this.onError(res.message)
            );
        this.prestataireSoinsService
            .queryStructure(this.stateStorageService.getUserInfos().idStructure)
            .subscribe(
                (res: HttpResponse<IPrestataireSoins[]>) => (this.prestataireSoins = res.body),
                (res: HttpErrorResponse) => this.onError(res.message)
            );
    }
    ouvrirDialog(): NgbModalRef {
        this.modalRef = this.modalService.open(FactureIndividuelContinueInitiativeDialogComponent, {
            size: 'lg',
            backdrop: 'static',
            windowClass: 'my-class'
        });
        //const contentComponentInstance = this.modalRef.componentInstance;

        this.modalRef.componentInstance.clickevent.subscribe(emit => {
            if (emit === 'Succès') {
                this.jhiAlertService.info('Merci de compléter le formulaire suivant en sélectionnant le type de bénéficiaire.', null, null);
            } else {
                this.router.navigate(['']);
            }
        });
        return this.modalRef;
    }
    changerDateNaisConnu(event) {
        this.datenaisConnu = event.target.checked;
    }
    previousState() {
        window.history.back();
    }

    keyDownFunction(event) {
        if (event.keyCode === 13) {
            return false;
        }
    }

    // Sauvegarde si la facturation est forfaitaire
    saveFactureForfaitaire() {
        if (this.modeFacturation === 1 || this.modeFacturation === 3) {
            if (
                this.infosFactureIndividuelle === undefined ||
                this.infosFactureIndividuelle === null ||
                this.infosFactureIndividuelle.idAssure === undefined ||
                this.infosFactureIndividuelle.idAssure === null
            ) {
                this.jhiAlertService.error('Vous devez dabord recherché l"assuré.', null, null);
                return;
            }
        } else if (this.modeFacturation === 5) {
            if (
                this.infosFactureIndividuelleUdam === undefined ||
                this.infosFactureIndividuelleUdam === null ||
                this.infosFactureIndividuelleUdam.idAssure === undefined ||
                this.infosFactureIndividuelleUdam.idAssure === null
            ) {
                this.jhiAlertService.error('Vous devez dabord recherché l"assuré.', null, null);
                return;
            }
        } else if (this.modeFacturation === 2) {
            if (!this.verifInfosInitiative()) {
                return;
            }
        }

        if (this.factureIndividuel.services === undefined || this.factureIndividuel.services === null) {
            this.jhiAlertService.error('Vous devez dabord saisir le service traitant.', null, null);
            return;
        }
        if (this.forfaitsChoisis.length > 0) {
        } else {
            this.jhiAlertService.error('Vous devez au moins choisir un forfait.', null, null);
            return;
        }
        this.isSaving = true;
        this.detailFactureIndivForfaits = new Array();
        this.detailFactureIndivForfait = new DetailFactureIndivForfait();
        let nbreQte: number;
        nbreQte = 1;

        for (const pc of this.forfaitsChoisis) {
            this.detailFactureIndivForfait.factureIndividuel = this.factureIndividuel;
            this.detailFactureIndivForfait.montant = pc.forfait.montant;
            this.detailFactureIndivForfait.forfaitId = pc.forfait.id;
            this.detailFactureIndivForfait.tauxCouverture = pc.forfait.taux;
            this.detailFactureIndivForfaits.push(this.detailFactureIndivForfait);
        }
        this.factureIndividuel.assureurId = this.infosFactureIndividuelle.structureAffiliationId;

        // this.factureIndividuel.montant = this.infosFactureIndividuelle.montant;
        this.factureIndividuel.nimeroPiece = this.infosFactureIndividuelle.piece;
        this.factureIndividuel.personnePhysiqueId = this.infosFactureIndividuelle.idAssure;
        this.factureIndividuel.typePiece = this.infosFactureIndividuelle.typePiece;
        this.factureIndividuel.typeFacturation = this.infosFactureIndividuelle.typeFacturation;
        this.factureIndividuel.pointPrestationId = this.stateStorageService.getUserInfos().idStructure;
        this.factureIndividuel.prestataireId = this.stateStorageService.getUserInfos().idStructure;
        this.factureIndividuel.idRegion = this.stateStorageService.getUserInfos().idRegion;
        this.factureIndividuel.idTypeStructure = this.stateStorageService.getUserInfos().idTypeStructure;
        this.factureIndividuel.serviceTraitant = this.factureIndividuel.services.libelle;
        this.factureIndividuel.provenance = 'ANACSU';
        if (this.factureIndividuel.prestataireSoins !== undefined && this.factureIndividuel.prestataireSoins !== null) {
            this.factureIndividuel.medecinTraitant =
                this.factureIndividuel.prestataireSoins.prenom + ' ' + this.factureIndividuel.prestataireSoins.nom;
        } else {
            this.factureIndividuel.medecinTraitant = '';
        }

        if (this.modeFacturation === 2) {
            this.factureIndividuel.assureurId = this.structure.id;
            this.factureIndividuel.nimeroPiece = this.client.piece;
            this.factureIndividuel.typePiece = this.client.typePiece;
            this.factureIndividuel.provenance = 'ANACSU';
            this.factureIndividuel.estGratuit = true;

            this.factureIndividuel.typeFacturation = this.infosFactureIndividuelle.typeFacturation;
        } else {
            this.factureIndividuel.estGratuit = false;
        }
        this.factureIndivUdamAvecDetail.fi = this.factureIndividuel;

        // TEST DATE PRESTATION

        // if(this.factureIndividuel.datePrestation != null && this.factureIndividuel.datePrestation.isValid()
        this.factureIndividuel.datePrestation != null ? this.factureIndividuel.datePrestation.format(DATE_FORMAT) : null;
        //console.log('this.factureIndividuel.datePrestation...', this.factureIndividuel.datePrestation);

        this.factureIndivUdamAvecDetail.dfif = this.detailFactureIndivForfaits;
        this.factureIndivUdamAvecDetail.userInfos = this.stateStorageService.getUserInfos();
        this.factureIndivUdamAvecDetail.infosFacture = this.infosFactureIndividuelleUdam;

        this.factureIndivUdamAvecDetail.forfaitsChoisis = this.forfaitsChoisis;
        this.factureIndivUdamAvecDetail.typeFacturation = this.infosFactureIndividuelle.typeFacturation;
        //   //console.log('this.factureIndividuel.datePrestation...', this.factureIndivUdamAvecDetail);
        if (this.modeFacturation === 5) {
            if (this.choixRegime === 'AUDAM') {
                this.factureIndivUdamAvecDetail.provenance = 'UDAM';
                this.factureIndivUdamAvecDetail.typeFacturation = this.infosFactureIndividuelle.typeFacturation;
                //  //console.log('this.factureIndivUdamAvecDetail.forfaitsChoisis...', this.factureIndivUdamAvecDetail.forfaitsChoisis);
                this.subscribeToSaveResponse(this.factureIndividuelService.createFactureIndivUdam(this.factureIndivUdamAvecDetail));
            }
        } else if (this.modeFacturation === 2) {
            this.client.regionId = this.stateStorageService.getUserInfos().idRegion;
            this.factureIndivUdamAvecDetail.client = this.client;
            this.factureIndivUdamAvecDetail.assureur = this.structure;
            this.factureIndivUdamAvecDetail.typeBeneficiaire = this.typeBeneficiaire;
            console.log('CLIENTTTT', this.factureIndivUdamAvecDetail.client);

            this.subscribeToSaveResponse(
                this.factureIndividuelService.createFactureIndivUdamInitiativeGratuite(this.factureIndivUdamAvecDetail)
            );
        }
    }

    // Sauvegarde si la facturation est à l'acte

    saveFacturePrestation() {
        this.factureIndividuelService
            .getTypeBenefByID(this.infosFactureIndividuelleUdam.typeBeneficiaireId)
            .subscribe((res: HttpResponse<ITypeBeneficiaire>) => {
                console.log('typeBenef111 -- ', res);
                this.typeBenef = res.body;
            });
        console.log('this.typebenefpresta', this.typeBenef);
        if (this.modeFacturation === 1 || this.modeFacturation === 3) {
            if (
                this.infosFactureIndividuelle === undefined ||
                this.infosFactureIndividuelle === null ||
                this.infosFactureIndividuelle.idAssure === undefined ||
                this.infosFactureIndividuelle.idAssure === null
            ) {
                this.jhiAlertService.error("Vous devez dabord recherché l'assuré.", null, null);
                return;
            }
        } else if (this.modeFacturation === 5) {
            if (
                this.infosFactureIndividuelleUdam === undefined ||
                this.infosFactureIndividuelleUdam === null ||
                this.infosFactureIndividuelleUdam.idAssure === undefined ||
                this.infosFactureIndividuelleUdam.idAssure === null
            ) {
                this.jhiAlertService.error("Vous devez dabord recherché l'assuré.", null, null);
                return;
            }
        } else if (this.modeFacturation === 2) {
            if (!this.verifInfosInitiative()) {
                return;
            }
        }

        /*if (this.factureIndividuel.services === undefined || this.factureIndividuel.services === null) {
            this.jhiAlertService.error('Vous devez dabord saisir le service traitant.', null, null);
            return;
        }*/
        if (this.prestationsChoisies.length > 0) {
            for (const pc of this.prestationsChoisies) {
                if (pc.montant === null || pc.montant < 0) {
                    this.jhiAlertService.error('Vous devez donner le prix de la prestation : ' + pc.prestation.libelle, null, null);
                    return;
                }
                for (const prod of pc.produits) {
                    if (prod.estIdentifiable) {
                        for (const ref of prod.references) {
                            if (ref === undefined || ref === null || ref === '') {
                                this.jhiAlertService.error(
                                    'Vous devez renseigner les référrences du produit : ' + prod.libelleProduit,
                                    null,
                                    null
                                );
                                return;
                            }
                        }
                    }
                }
            }
        } else {
            this.jhiAlertService.error('Vous devez au moins choisir une prestation.', null, null);
            return;
        }
        this.isSaving = true;
        this.detailFactureIndivPrestas = new Array();
        this.detailFactureIndivPresta = new DetailFactureIndivPresta();
        let nbreQte: number;
        nbreQte = 1;

        for (const pc of this.prestationsChoisies) {
            this.detailFactureIndivPresta.montant = pc.montant;
            this.detailFactureIndivPresta.prestationId = pc.prestation.id;
            this.detailFactureIndivPresta.mesure = pc.mesure;
            if (pc.qteNbreJour !== null && Number.isInteger(Number(pc.qteNbreJour)) && pc.qteNbreJour > 0) {
                nbreQte = Number(pc.qteNbreJour);
            }
            this.detailFactureIndivPresta.quantite = nbreQte;
            this.detailFactureIndivPresta.tauxCouverture = pc.tauxCouverture;
            //  //console.log('pc.tauxCouverture', pc.tauxCouverture);
            this.detailFactureIndivPrestas.push(this.detailFactureIndivPresta);
        }
        this.factureIndividuel.assureurId = this.infosFactureIndividuelleUdam.structureAffiliationId;

        //   this.factureIndividuel.modeIdentification = this.infosFactureIndividuelleUdam.modeIdentification;
        this.factureIndividuel.nimeroPiece = this.infosFactureIndividuelleUdam.piece;
        this.factureIndividuel.personnePhysiqueId = this.infosFactureIndividuelleUdam.idAssure;
        this.factureIndividuel.typePiece = this.infosFactureIndividuelleUdam.typePiece;
        this.factureIndividuel.typeFacturation = this.infosFactureIndividuelleUdam.typeFacturation;
        this.factureIndividuel.pointPrestationId = this.stateStorageService.getUserInfos().idStructure;
        this.factureIndividuel.prestataireId = this.stateStorageService.getUserInfos().idStructure;
        this.factureIndividuel.idTypeStructure = this.stateStorageService.getUserInfos().idTypeStructure;
        this.factureIndividuel.idRegion = this.stateStorageService.getUserInfos().idRegion;
        if (this.factureIndividuel.services) this.factureIndividuel.serviceTraitant = this.factureIndividuel.services.libelle;
        else this.factureIndividuel.serviceTraitant = '';
        this.factureIndividuel.provenance = 'ANACSU';
        this.factureIndividuel.catTypeBeneficiaireId = this.typeBenef.categorieTB.id;
        if (this.factureIndividuel.prestataireSoins !== undefined && this.factureIndividuel.prestataireSoins !== null) {
            this.factureIndividuel.medecinTraitant =
                this.factureIndividuel.prestataireSoins.prenom + ' ' + this.factureIndividuel.prestataireSoins.nom;
        } else {
            this.factureIndividuel.medecinTraitant = '';
        }

        if (this.modeFacturation === 2) {
            this.factureIndividuel.assureurId = this.structure.id;
            this.factureIndividuel.nimeroPiece = this.client.piece;
            this.factureIndividuel.typePiece = this.client.typePiece;
            this.factureIndividuel.typeFacturation = this.infosFactureIndividuelleUdam.typeFacturation;
            this.factureIndividuel.typeBeneficiaireId = this.infosFactureIndividuelleUdam.typeBeneficiaireId;
            this.factureIndividuel.catTypeBeneficiaireId = this.typeBenef.categorieTB.id;
            // this.factureIndividuel.typeBeneficiaireId = this.infosFactureIndividuelleUdam.typeBeneficiaireId;
            this.factureIndividuel.provenance = 'ANACSU';
            this.factureIndividuel.estGratuit = true;
            console.log(' this.factureIndividuel', this.factureIndividuel);
        } else {
            this.factureIndividuel.estGratuit = false;
        }
        this.factureIndivUdamAvecDetail.fi = this.factureIndividuel;
        // TEST DATE PRESTATION
        console.log(' this.factureIndividuelPPPP', this.factureIndividuel);
        // if(this.factureIndividuel.datePrestation != null && this.factureIndividuel.datePrestation.isValid()
        this.factureIndividuel.datePrestation != null ? this.factureIndividuel.datePrestation.format(DATE_FORMAT) : null;
        //console.log('this.factureIndividuel.datePrestation...', this.factureIndividuel.datePrestation);

        this.factureIndivUdamAvecDetail.dfip = this.detailFactureIndivPrestas;
        this.factureIndivUdamAvecDetail.userInfos = this.stateStorageService.getUserInfos();
        this.factureIndivUdamAvecDetail.infosFacture = this.infosFactureIndividuelleUdam;
        this.factureIndivUdamAvecDetail.prestationsChoisies = this.prestationsChoisies;
        this.factureIndivUdamAvecDetail.typeFacturation = this.infosFactureIndividuelleUdam.typeFacturation;
        if (this.modeFacturation === 5) {
            if (this.choixRegime === 'AUDAM') {
                this.subscribeToSaveResponse(this.factureIndividuelService.createFactureIndivUdam(this.factureIndivUdamAvecDetail));
            }
        } else if (this.modeFacturation === 2) {
            this.client.regionId = this.stateStorageService.getUserInfos().idRegion;

            this.factureIndivUdamAvecDetail.client = this.client;
            this.factureIndivUdamAvecDetail.assureur = this.structure;
            this.factureIndivUdamAvecDetail.typeBeneficiaire = this.typeBeneficiaire;
            this.subscribeToSaveResponse(
                this.factureIndividuelService.createFactureIndivUdamInitiativeGratuite(this.factureIndivUdamAvecDetail)
            );
        }
    }

    /* save() {
        if (this.modeFacturation === 1 || this.modeFacturation === 3 || this.modeFacturation === 4 || this.modeFacturation === 5) {
            if (
                this.infosFactureIndividuelle === undefined ||
                this.infosFactureIndividuelle === null ||
                this.infosFactureIndividuelle.idAssure === undefined ||
                this.infosFactureIndividuelle.idAssure === null
            ) {
                this.jhiAlertService.error("Vous devez dabord recherché l'assuré.", null, null);
                return;
            }
        } 
        else if (this.modeFacturation === 2) {
            if (!this.verifInfosInitiative()) {
                return;
            }
        }

        if (this.factureIndividuel.services === undefined || this.factureIndividuel.services === null) {
            this.jhiAlertService.error('Vous devez dabord saisir le service traitant.', null, null);
            return;
        }
        if (this.prestationsChoisies.length > 0) {
            for (const pc of this.prestationsChoisies) {
                if (pc.montant === null || pc.montant < 0) {
                    this.jhiAlertService.error('Vous devez donner le prix de la prestation : ' + pc.prestation.libelle, null, null);
                    return;
                }
                for (const prod of pc.produits) {
                    if (prod.estIdentifiable) {
                        for (const ref of prod.references) {
                            if (ref === undefined || ref === null || ref === '') {
                                this.jhiAlertService.error(
                                    'Vous devez renseigner les référrences du produit : ' + prod.libelleProduit,
                                    null,
                                    null
                                );
                                return;
                            }
                        }
                    }
                }
            }
        }
         else {
            this.jhiAlertService.error('Vous devez au moins choisir une prestation.', null, null);
            return;
        }
        this.isSaving = true;
        this.detailFactureIndivPrestas = new Array();
        this.detailFactureIndivPresta = new DetailFactureIndivPresta();
        let nbreQte: number;
        nbreQte = 1;

        for (const pc of this.prestationsChoisies) {
            // this.detailFactureIndivPresta.factureIndividuel = this.factureIndividuel;
            this.detailFactureIndivPresta.montant = pc.montant;
            this.detailFactureIndivPresta.prestationId = pc.prestation.id;
            this.detailFactureIndivPresta.mesure = pc.mesure;
            if (pc.qteNbreJour !== null && Number.isInteger(Number(pc.qteNbreJour)) && pc.qteNbreJour > 0) {
                nbreQte = Number(pc.qteNbreJour);
            }
            this.detailFactureIndivPresta.quantite = nbreQte;
            this.detailFactureIndivPresta.tauxCouverture = pc.tauxCouverture;
            this.detailFactureIndivPrestas.push(this.detailFactureIndivPresta);
        }
        this.factureIndividuel.assureurId = this.infosFactureIndividuelle.structureAffiliationId;

        this.factureIndividuel.modeIdentification = this.infosFactureIndividuelle.modeIdentification;
        this.factureIndividuel.nimeroPiece = this.infosFactureIndividuelle.piece;
        this.factureIndividuel.personnePhysiqueId = this.infosFactureIndividuelle.idAssure;
        this.factureIndividuel.typePiece = this.infosFactureIndividuelle.typePiece;
        this.factureIndividuel.pointPrestationId = this.stateStorageService.getUserInfos().idStructure;
        this.factureIndividuel.prestataireId = this.stateStorageService.getUserInfos().idStructure;
        this.factureIndividuel.serviceTraitant = this.factureIndividuel.services.libelle;
        this.factureIndividuel.typeFacturation = this.infosFactureIndividuelle.typeFacturation;
    
        if (this.factureIndividuel.prestataireSoins !== undefined && this.factureIndividuel.prestataireSoins !== null) {
            this.factureIndividuel.medecinTraitant =
                this.factureIndividuel.prestataireSoins.prenom + ' ' + this.factureIndividuel.prestataireSoins.nom;
        } else {
            this.factureIndividuel.medecinTraitant = '';
        }

        if (this.modeFacturation === 2) {
            this.factureIndividuel.assureurId = this.structure.id;
            this.factureIndividuel.nimeroPiece = this.client.piece;
            this.factureIndividuel.typePiece = this.client.typePiece;
            this.factureIndividuel.typeBeneficiaireId = this.infosFactureIndividuelle.typeBeneficiaireId;
            this.factureIndividuel.typeFacturation = this.infosFactureIndividuelle.typeFacturation;
        }
        this.factureIndivAvecDetail.fi = this.factureIndividuel;
        //TEST DATE PRESTATION

        //if(this.factureIndividuel.datePrestation != null && this.factureIndividuel.datePrestation.isValid()
        this.factureIndividuel.datePrestation != null ? this.factureIndividuel.datePrestation.format(DATE_FORMAT) : null;
        console.log('this.factureIndividuel.datePrestation...', this.factureIndividuel.datePrestation);

        this.factureIndivAvecDetail.dfi = this.detailFactureIndivPrestas;
        this.factureIndivAvecDetail.userInfos = this.stateStorageService.getUserInfos();
        this.factureIndivAvecDetail.infosFacture = this.infosFactureIndividuelle;
        this.factureIndivAvecDetail.prestationsChoisies = this.prestationsChoisies;
        if (this.modeFacturation === 1 || this.modeFacturation === 3 || this.modeFacturation === 4 || this.modeFacturation === 5) {
            if (this.choixRegime === 'MUTUELLE') {
                this.subscribeToSaveResponse(this.factureIndividuelService.createFactureIndiv(this.factureIndivAvecDetail));
            }else   if (this.choixRegime === 'AUDAM') {
                this.subscribeToSaveResponse(this.factureIndividuelService.createFactureIndivUdam(this.factureIndivAvecDetail));
            }
             else if (this.choixRegime === 'ASSUREUR_UDMS') {
                this.subscribeToSaveResponse(this.factureIndividuelService.createFactureIndivUDMS(this.factureIndivAvecDetail));
            } else if (this.choixRegime === 'SOLDE') {
                this.subscribeToSaveResponse(this.factureIndividuelService.createFactureIndivSolde(this.factureIndivAvecDetail));
            }
        } else if (this.modeFacturation === 2) {
            this.factureIndivAvecDetail.client = this.client;
            this.factureIndivAvecDetail.assureur = this.structure;
            this.factureIndivAvecDetail.typeBeneficiaire = this.typeBeneficiaire;
            this.subscribeToSaveResponse(this.factureIndividuelService.createFactureIndivInitiativeGratuite(this.factureIndivAvecDetail));
        }
    }*/

    imprimePdf(id: number) {
        //IMPRESSION DIRECTE
        this.factureIndividuelService.affichePdf3(id).subscribe(
            (res: HttpResponse<IFactureIndivPdf>) => {
                //console.log('res -- ', res);
                this.infosFacture = res.body;
                this.generePdf(this.infosFacture);
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<IDataResponseFactureIndiv>>) {
        result.subscribe(
            (res: HttpResponse<IDataResponseFactureIndiv>) => this.onSaveSuccess(res.body),
            (res: any) => this.onSaveError(res.error.errorKey !== undefined ? res.error.errorKey : null)
        );
    }

    protected onSaveSuccess(response: IDataResponseFactureIndiv) {
        this.isSaving = false;
        if (response.msg === null || response.msg === '') {
            if (
                response.facture !== undefined &&
                response.facture !== null &&
                response.facture.id !== undefined &&
                response.facture.id !== null
            ) {
                this.jhiAlertService.success('Facturation effectuée avec succès.', null, null);
                this.previousState();
                this.imprimePdf(response.facture.id);
            } else {
                this.jhiAlertService.error('Echec, enregistrement facture.', null, null);
            }
        } else {
            this.jhiAlertService.error(response.msg, null, null);
        }
    }

    protected onSaveError(errorMessage: string) {
        this.isSaving = false;
        if (errorMessage === 'PRESTATAIRE_INTROUVABLE') {
            this.jhiAlertService.error('Prestataire introuvable!', null, null);
        } else if (errorMessage === 'ASSUREUR_INTROUVABLE') {
            this.jhiAlertService.error('Assureur introuvable!', null, null);
        } else if (errorMessage === 'ERREUR_PDF') {
            this.jhiAlertService.error('Erreur enregistrement les informations du pdf de la facture.', null, null);
        } else {
            this.jhiAlertService.error(errorMessage, null, null);
        }
    }

    protected onError(errorMessage: string) {
        if (errorMessage === 'rechercheAssure') {
            this.jhiAlertService.success('Assuré introuvable.', null, null);
        } else {
            this.jhiAlertService.error(errorMessage, null, null);
        }
    }

    protected onErrorRecherche(errorMessage: string) {
        if (errorMessage === 'ERREUR_LISTE_ASSUREURS') {
            this.jhiAlertService.success('Une erreur est survenue lors de la récupération de la liste des assureurs.', null, null);
        } else {
            this.jhiAlertService.error(errorMessage, null, null);
        }
    }

    trackDetailFactureIndivById(index: number, item: IDetailFactureIndiv) {
        return item.id;
    }

    enleverPrestation(p: IPrestationChoisie) {
        const prestationsRestantes = new Array();
        for (let i = 0; i < this.prestationsChoisies.length; i++) {
            if (p.prestation.id === this.prestationsChoisies[i].prestation.id) {
                this.prestationsChoisies.splice(i, 1);
                break;
            }
        }
        for (let i = 0; i < this.prestationsChoisies.length; i++) {
            prestationsRestantes.push(this.prestationsChoisies[i]);
        }
        this.prestationsChoisies = new Array();
        for (let i = 0; i < prestationsRestantes.length; i++) {
            let presta: IPrestationChoisie;
            presta = {
                mesure: prestationsRestantes[i].mesure,
                montant: prestationsRestantes[i].montant,
                montantMax: prestationsRestantes[i].montantMax,
                montantMin: prestationsRestantes[i].montantMin,
                partAssureur: prestationsRestantes[i].partAssureur,
                partClient: prestationsRestantes[i].partClient,
                prestation: prestationsRestantes[i].prestation,
                produits: prestationsRestantes[i].produits,
                qteNbreJour: prestationsRestantes[i].qteNbreJour,
                tauxCouverture: prestationsRestantes[i].tauxCouverture
            };
            this.prestationsChoisies.push(presta);
        }

        this.calculMontantTotalPrestation();
    }

    vider() {
        this.initialisation();
        this.adhesion = new Adhesion();
        this.factureIndividuel = new FactureIndividuel();
        this.adherent = new Adhesion();
        this.cotisation = new Cotisation();
        this.convention = new Convention();
        this.factureIndivUdamAvecDetail = new FactureIndivUdamAvecDetail();
        this.detailFactureIndivPrestas = new Array();
        this.detailFactureIndivPresta = new DetailFactureIndivPresta();

        this.prestationsChoisies = new Array();
        this.infosFactureIndividuelle = new InfosFactureIndividuelle();
        this.infosFactureIndividuelleUdam = new InfosFactureIndividuelleUdam();
    }
    initialisePersonne() {
        this.personnePhysique = {
            id: null,
            adresse: null,
            dateNaissance: null,
            immatriculation: null,
            lieuNaissance: null,
            nom: null,
            piece: null,
            prenom: null,
            telephone: null,
            typePiece: null,
            email: null,
            genre: null
        };
    }

    initialiseAdherent() {
        this.typeAssure = {
            id: null,
            code: null,
            codeTypeStructure: null,
            libelle: null
        };
        this.adherent = {
            id: null,
            assure: this.personnePhysique,
            dateAdhesion: null,
            structureId: null,
            titulaire: null,
            groupe: null,
            lienParente: null,
            typeAssure: null
        };
    }

    initialisation() {
        this.initialisePersonne();
        this.initialiseAdherent();
    }

    /*selectEvent(item) {
        if (item.quantite > item.quantiteStock) {
            this.jhiAlertService.error('Le stock du produit : ' + item.libelleProduit + ' est épuisé.', null, null);
            return;
        }
        this.prestationChoisie = new PrestationChoisie();
        //Eviter les doublons
        for (const pc of this.prestationsChoisies) {
            if (pc.prestation.id === item.id) {
                this.jhiAlertService.error('Prestation déjà choisie.', null, null);
                return;
            }
        }
        /* let prestationsChoisie: IPrestationChoisie = {
            prestation: item,
            mesure: 'UNITE',
            montant: item.prix,
            qteNbreJour: null,
            tauxCouverture: 0
        }; */

    /*let isConvention: boolean;
        isConvention = false;

        this.prestationChoisie.prestation = item;
        this.prestationChoisie.mesure = 'UNITE';
        this.prestationChoisie.montant = item.tarifMin;
        this.prestationChoisie.montantMax = item.tarifMax;
        this.prestationChoisie.montantMin = item.tarifMin;
        this.prestationChoisie.qteNbreJour = null;
        this.prestationChoisie.tauxCouverture = 0;
        this.prestationChoisie.produits = new Array();
        // this.prestationChoisie.references = new Array();
        //Verification si la prestation est couverte
        if (this.infosFactureIndividuelle.sops !== undefined && this.infosFactureIndividuelle.sops !== null) {
            for (const infos of this.infosFactureIndividuelle.sops) {
                if (infos.prestation.id === item.id) {
                    for (const pstbs of this.infosFactureIndividuelle.pstbsDTO) {
                        if (pstbs.serviceId === infos.serviceOffert.id) {
                            this.prestationChoisie.tauxCouverture = pstbs.tauxCouverture;
                            isConvention = true;
                            break;
                        }
                    }
                    break;
                }
            }
        }
        //Verification si la prestation est lié à des produits
        if (this.produits != null && this.produits.length > 0) {
            for (const prod of this.produits) {
                if (prod.prestationId === item.id) {
                    prod.references = new Array(prod.quantite);
                    // this.prestationChoisie.references = new Array(prod.quantite);
                    // this.prestationChoisie.references[prod.idProduit] = new Array(prod.quantite);
                    this.prestationChoisie.produits.push(prod);
                }
            }
        }
        if (isConvention) {
            this.prestationsChoisies.push(this.prestationChoisie);
        }

        // console.log('this.prestationChoisie', this.prestationChoisie);

        this.changerMontant(this.prestationChoisie);
    }*/

    selectEvent(item) {
        if (this.infosFactureIndividuelleUdam.typeFacturation.toString() !== 'PARACTE') {
            this.forfaitChoisi = new ForfaitChoisi();
            // Eviter les doublons
            for (const fc of this.forfaitsChoisis) {
                if (fc.forfait.id === item.id) {
                    this.jhiAlertService.error('Forfait déjà choisi.', null, null);
                    return;
                }

                if (fc.forfait.id !== item.id) {
                    this.jhiAlertService.error("Vous ne pouvez choisir qu'un seul Forfait.", null, null);
                    return;
                }
            }

            let isConvention: boolean;
            isConvention = false;

            this.forfaitChoisi.forfait = item;
            this.forfaitChoisi.tauxCouverture = 0;
            // Verification si le forfait est couvert

            this.factureIndividuelService.getTypeBenefByID(this.infosFactureIndividuelleUdam.typeBeneficiaireId).subscribe(
                (res: HttpResponse<ITypeBeneficiaire>) => {
                    //console.log('typeBenef -- ', res);
                    this.typeBenef = res.body;

                    if (this.infosFactureIndividuelleUdam.forConv !== undefined && this.infosFactureIndividuelleUdam.forConv !== null) {
                        for (const infos of this.infosFactureIndividuelleUdam.forConv) {
                            if (infos.id === item.id) {
                                for (const forfaitConventione of this.infosFactureIndividuelleUdam.forConv) {
                                    //console.log('typeBenef dsns if -- ', this.typeBenef);
                                    if (forfaitConventione.id === infos.id) {
                                        if (this.typeBenef.estGratuit == true) {
                                            this.forfaitChoisi.tauxCouverture = 100;
                                            this.forfaitChoisi.montant = forfaitConventione.montant;
                                            this.forfaitChoisi.partClient = 0;
                                            this.forfaitChoisi.partAssureur = forfaitConventione.montant;
                                            isConvention = true;
                                            break;
                                        } else {
                                            this.forfaitChoisi.tauxCouverture = forfaitConventione.taux;
                                            this.forfaitChoisi.montant = forfaitConventione.montant;
                                            this.forfaitChoisi.partClient = forfaitConventione.ticketModerateur;
                                            this.forfaitChoisi.partAssureur = forfaitConventione.tiersPayant;
                                            isConvention = true;
                                            break;
                                        }
                                    }
                                }
                                break;
                            }
                        }
                    }

                    if (isConvention) {
                        this.forfaitsChoisis.push(this.forfaitChoisi);
                    }
                },
                (res: HttpErrorResponse) => this.onError(res.message)
            );

            //console.log('Reponse obtenu *** === ', this.forfaitChoisi.forfait.montant);
            this.calculMontantTotal();
        } else {
            if (this.infosFactureIndividuelleUdam.typeFacturation.toString() === 'PARACTE') {
                if (item.quantite > item.quantiteStock) {
                    this.jhiAlertService.error('Le stock du produit : ' + item.libelleProduit + ' est épuisé.', null, null);
                    return;
                }
                this.prestationChoisie = new PrestationChoisie();
                // Eviter les doublons
                for (const pc of this.prestationsChoisies) {
                    if (pc.prestation.id === item.id) {
                        this.jhiAlertService.error('Prestation déjà choisie.', null, null);
                        return;
                    }
                }

                let isConvention: boolean;
                isConvention = false;
                this.prestationChoisie.prestation = item;

                // console.log("this.", this.prestationChoisie.prestation.id)
                this.tarifPrestaStructureService
                    .findTarifByPrestaandStructure(
                        this.stateStorageService.getUserInfos().idStructure,
                        this.prestationChoisie.prestation.id
                    )
                    .subscribe((res: HttpResponse<ITarifPrestaStructure[]>) => {
                        console.log('res.body', res.body);
                        if (res.body && res.body.length > 0) {
                            console.log('dans le if');
                            this.prestationChoisie.montant = res.body[0].montant;

                            this.prestationChoisie.mesure = 'UNITE';
                            //  this.prestationChoisie.montant = item.tarifMin;

                            this.prestationChoisie.montantMax = item.tarifMax;
                            this.prestationChoisie.montantMin = item.tarifMin;
                            this.prestationChoisie.qteNbreJour = null;
                            this.prestationChoisie.tauxCouverture = 0;
                            this.prestationChoisie.produits = new Array();
                            this.factureIndividuelService
                                .getTypeBenefByID(this.infosFactureIndividuelleUdam.typeBeneficiaireId)
                                .subscribe((res: HttpResponse<ITypeBeneficiaire>) => {
                                    this.typeBenef = res.body;
                                    this.paquetSoinTB = res.body.paquetSoin;
                                    for (const infos of this.infosFactureIndividuelleUdam.psup) {
                                        if (this.paquetSoinTB.id !== undefined && this.paquetSoinTB.id === infos.paquetSoin.id) {
                                            this.listpaquetUnitesTB.push(infos);
                                            if (
                                                this.listpaquetUnitesTB !== undefined &&
                                                this.listpaquetUnitesTB !== null &&
                                                this.infosFactureIndividuelleUdam.upps !== undefined &&
                                                this.infosFactureIndividuelleUdam.upps !== null
                                            ) {
                                                //console.log('dans le if2');
                                                for (const unite of this.listpaquetUnitesTB) {
                                                    for (const infos of this.infosFactureIndividuelleUdam.upps) {
                                                        if (infos.unitePrestation.id === unite.uniteId && infos.prestation.id === item.id) {
                                                            //console.log('okkkkkk', infos.unitePrestation.id, item.id, "thistepben",this.typeBenef);
                                                            if (this.typeBenef.estGratuit == true) {
                                                                //console.log('ifffffffff')
                                                                this.prestationChoisie.tauxCouverture = 100;
                                                            } else {
                                                                //console.log('elseeeee',this.prestationExclue)
                                                                if (this.prestationExclue.length == 0) {
                                                                    //console.log("pas non exclus",this.typeBenef.paquetSoin.taux)
                                                                    this.prestationChoisie.tauxCouverture = this.paquetSoinTB.taux;
                                                                } else {
                                                                    for (const prestaExclu of this.prestationExclue) {
                                                                        if (
                                                                            prestaExclu.prestationId ===
                                                                                this.prestationChoisie.prestation.id &&
                                                                            unite.paquetSoin.id === prestaExclu.paquetId
                                                                        ) {
                                                                            this.prestationChoisie.tauxCouverture = 0;
                                                                            //break;
                                                                        } else {
                                                                            this.prestationChoisie.tauxCouverture = this.paquetSoinTB.taux;
                                                                        }
                                                                    }
                                                                }

                                                                // this.prestationChoisie.tauxCouverture = this.paquetSoinTB.taux;
                                                            }
                                                            isConvention = true;
                                                            break;
                                                        } else {
                                                            //console.log('not ok');
                                                        }
                                                    }
                                                }
                                            }
                                            //break;
                                        } else {
                                            ////console.log('dans le else');
                                        }
                                    }

                                    // Verification si la prestation est lié à des produits
                                    if (this.produits != null && this.produits.length > 0) {
                                        for (const prod of this.produits) {
                                            if (prod.prestationId === item.id) {
                                                prod.references = new Array(prod.quantite);
                                                this.prestationChoisie.produits.push(prod);
                                            }
                                        }
                                    }
                                    // if (isConvention) {
                                    this.prestationsChoisies.push(this.prestationChoisie);
                                    // }
                                });
                            this.changerMontantPrestation(this.prestationChoisie);
                        } else {
                            console.log('dans le else');
                            this.jhiAlertService.error("Cette prestation n'a pas de montant");
                            return;
                        }

                        // this.typeBenef = res.body;
                    });
            }
        }
    }

    changerMontantPrestation(p: IPrestationChoisie) {
        // console.log("p",p)
        // Vérifier si le montant maximum est dépassé
        if (p.montantMax !== null && p.montant > p.montantMax) {
            this.jhiAlertService.error('Le montant ne doit pas être supérieur à : ' + p.montantMax, null, null);
            p.montant = p.montantMax;
        }
        // Vérifier si le montant minimum est dépassé
        if (p.montantMin !== null && p.montant < p.montantMin) {
            this.jhiAlertService.error('Le montant ne doit pas être inférieur à : ' + p.montantMin, null, null);
            p.montant = p.montantMin;
        }

        let nbreQte: number;
        nbreQte = 1;

        // Calculer les parties partClient et partAssureur
        if (this.modeFacturation === 2) {
            for (const pc of this.prestationsChoisies) {
                // console.log('pctc', pc.tauxCouverture, p.montant,pc.qteNbreJour,p.qteNbreJour);
                if (p.prestation.id === pc.prestation.id) {
                    if (pc.qteNbreJour !== null && Number.isInteger(Number(pc.qteNbreJour)) && pc.qteNbreJour > 0) {
                        nbreQte = Number(pc.qteNbreJour);
                    }
                    pc.partAssureur = p.montant * Number(p.qteNbreJour);
                    pc.partClient = 0;
                    pc.tauxCouverture = 100;
                }
            }
        } else {
            for (const pc of this.prestationsChoisies) {
                // console.log('pctc', pc.tauxCouverture, p.montant,pc.qteNbreJour,p.qteNbreJour);
                if (p.prestation.id === pc.prestation.id) {
                    if (pc.qteNbreJour !== null && Number.isInteger(Number(pc.qteNbreJour)) && pc.qteNbreJour > 0) {
                        nbreQte = Number(pc.qteNbreJour);
                    }
                    // Récupérer le taux de couverture
                    //const tauxCouverture = pc.tauxCouverture || 100; // Par défaut 100 si le taux n'est pas défini
                    // Calculer les parties
                    //console.log("p.qtenbj",p.qteNbreJour)
                    pc.partAssureur = p.montant * Number(p.qteNbreJour) * (pc.tauxCouverture / 100);
                    pc.partClient = p.montant * Number(p.qteNbreJour) - pc.partAssureur;
                }
            }
        }

        // Mettre à jour le montant total et autres valeurs si nécessaire
        this.calculMontantTotalPrestation();
    }

    calculMontantTotalPrestation() {
        let montantTotal: number;
        let montantTiersPayant: number;
        let montantTicketModerateur: number;
        montantTotal = 0;
        montantTiersPayant = 0;
        montantTicketModerateur = 0;
        for (const pc of this.prestationsChoisies) {
            //console.log("######pxccc", pc.partClient ,   pc.partAssureur );
            // montantTotal = montantTotal + pc.partAssureur + pc.partClient;
            montantTicketModerateur = montantTicketModerateur + pc.partClient;
            montantTiersPayant = montantTiersPayant + pc.partAssureur;
            //console.log("#################forrrr" ,   montantTiersPayant , montantTicketModerateur );
        }
        this.factureIndividuel.montant = montantTicketModerateur + montantTiersPayant;
        this.factureIndividuel.ticketModerateur = montantTicketModerateur;
        this.factureIndividuel.tiersPayant = montantTiersPayant;
    }

    calculMontantTotalForfait() {
        let montantTotal: number;
        let montantTiersPayant: number;
        let montantTicketModerateur: number;
        montantTotal = 0;
        montantTiersPayant = 0;
        montantTicketModerateur = 0;

        for (const pc of this.forfaitsChoisis) {
            // montantTotal = montantTotal + pc.partAssureur + pc.partClient;
            montantTicketModerateur = montantTicketModerateur + pc.partClient;
            montantTiersPayant = montantTiersPayant + pc.partAssureur;
        }
        this.factureIndividuel.montant = montantTicketModerateur + montantTiersPayant;
        this.factureIndividuel.ticketModerateur = montantTicketModerateur;
        this.factureIndividuel.tiersPayant = montantTiersPayant;
    }

    changerMontantForfait(p: IForfaitChoisi) {
        let nbreQte: number;
        nbreQte = 1;
        for (const pc of this.forfaitsChoisis) {
            if (p.forfait.id === pc.forfait.id) {
                pc.partAssureur = pc.montant * nbreQte * (pc.tauxCouverture / 100);
                pc.partClient = pc.montant * nbreQte - pc.partAssureur;
            }
        }
        this.calculMontantTotalForfait();
    }

    selectEventAssureur(item) {
        this.vider();
        this.assureur = item;
    }

    changeAssureur() {
        this.vider();
    }

    onChangeSearch(libelle: string) {
        //modeFacturation=5 udam, =2 initiative
        if (this.modeFacturation === 1 || this.modeFacturation === 3 || this.modeFacturation === 4) {
            if (
                this.infosFactureIndividuelle === undefined ||
                this.infosFactureIndividuelle === null ||
                this.infosFactureIndividuelle.idAssure === undefined ||
                this.infosFactureIndividuelle.idAssure === null
            ) {
                this.jhiAlertService.error("Vous devez dabord recherché l'assuré.", null, null);
                return;
            }
        } else if (this.modeFacturation === 5) {
            if (
                this.infosFactureIndividuelleUdam === undefined ||
                this.infosFactureIndividuelleUdam === null ||
                this.infosFactureIndividuelleUdam.idAssure === undefined ||
                this.infosFactureIndividuelleUdam.idAssure === null
            ) {
                this.jhiAlertService.error("Vous devez dabord recherché l'assuré.", null, null);
                return;
            }
        } else if (this.modeFacturation === 2) {
            if (
                this.infosFactureIndividuelle === undefined ||
                this.infosFactureIndividuelle === null ||
                this.client === undefined ||
                this.client.nom === null ||
                this.client.nom.trim() === '' ||
                this.client.prenom.trim() === '' ||
                (this.client.dateNaissance === null ||
                    typeof this.client.dateNaissance.isValid !== 'function' ||
                    !this.client.dateNaissance.isValid()) ||
                this.client.genre === '' ||
                // (this.calculAge() <= 5) ||
                (this.calculAge() > 5 && this.client.piece.trim() === '')
            ) {
                console.log('dans ifA');
                this.jhiAlertService.error('Vous devez dabord renseigner les champs.', null, null);
                return;
            } else {
                if (this.typeBeneficiaire === null) {
                    console.log('dans ifB');
                    this.jhiAlertService.error('Vous devez dabord choisir le type de bénéficiaire.', null, null);
                    return;
                }
                if (this.infosFactureIndividuelleUdam === null) {
                    console.log('dans ifC');
                    this.jhiAlertService.error('Infos Initiative de gratuité introuvable.', null, null);
                    return;
                }
            }
            console.log('dans ifD');
        }

        console.log('modeFacturation', this.modeFacturation, libelle, libelle.length);

        if (libelle.length >= 2) {
            console.log('this.infosFactur', this.infosFactureIndividuelleUdam);
            if (this.infosFactureIndividuelleUdam.typeFacturation.toString() !== 'PARACTE') {
                this.factureIndividuelService
                    .queryForfaitsByLibelle(libelle)
                    .pipe(
                        filter((mayBeOk: HttpResponse<IForfaits>) => mayBeOk.ok),
                        map((response: HttpResponse<IForfaits>) => response.body)
                    )
                    .subscribe(
                        (res: IForfaits) => {
                            this.forfaitsConventionnes = [];

                            this.forfaits = res.forfaits;
                            let isConvention: boolean;
                            isConvention = false;
                            if (this.forfaits !== undefined && this.forfaits !== null) {
                                for (const prest of this.forfaits) {
                                    //   if (this.infosFactureIndividuelle.forConv !== undefined && this.infosFactureIndividuelle.forConv !== null) {
                                    for (const infos of this.infosFactureIndividuelle.forConv) {
                                        if (infos.id === prest.id) {
                                            this.forfaitsConventionnes.push(prest);
                                            isConvention = true;
                                        }
                                    }
                                    //  }
                                }
                            }
                            this.forfaits = this.forfaitsConventionnes;
                        },
                        (res: HttpErrorResponse) => this.onError(res.message)
                    );
            } else {
                if (this.infosFactureIndividuelleUdam.typeFacturation.toString() !== 'FORFAITAIRE') {
                    this.factureIndividuelService
                        .queryPrestationsProduitsByLibelle(this.stateStorageService.getUserInfos().idStructure, libelle)
                        .pipe(
                            filter((mayBeOk: HttpResponse<IPrestationsProduits>) => mayBeOk.ok),
                            map((response: HttpResponse<IPrestationsProduits>) => response.body)
                        )
                        .subscribe(
                            (res: IPrestationsProduits) => {
                                this.prestationsConventionnees = [];
                                this.prestationsNonConventionnees = [];
                                this.prestations = res.prestations;

                                this.produits = res.produits;

                                if (this.produits !== null) {
                                    for (const p of this.produits) {
                                        p.quantiteStockArray = new Array(p.quantite);
                                    }
                                }
                                let isConvention: boolean;
                                isConvention = false;
                                for (const prest of this.prestations) {
                                    if (
                                        this.infosFactureIndividuelleUdam.upps !== undefined &&
                                        this.infosFactureIndividuelleUdam.upps !== null
                                    ) {
                                        for (const infos of this.infosFactureIndividuelleUdam.upps) {
                                            if (infos.prestation.id === prest.id) {
                                                this.prestationsConventionnees.push(prest);
                                                isConvention = true;
                                                break;
                                            } else {
                                                this.prestationsNonConventionnees.push(prest);
                                                //console.log('this.prestationsNonConventionnees', this.prestationsNonConventionnees);
                                                isConvention = false;
                                                break;
                                            }
                                        }
                                    }
                                }
                                // this.prestations = this.prestationsConventionnees;
                            },
                            (res: HttpErrorResponse) => this.onError(res.message)
                        );
                }
            }
        }
    }

    onChangeSearchAssureurRegime(codeRegime) {
        this.vider();

        this.factureIndividuelService
            .queryAssureurRegime(this.stateStorageService.getUserInfos().idStructure, codeRegime)
            .pipe(
                filter((mayBeOk: HttpResponse<IdLibelleStructure[]>) => mayBeOk.ok),
                map((response: HttpResponse<IdLibelleStructure[]>) => response.body)
            )
            .subscribe(
                (res: IdLibelleStructure[]) => {
                    this.assureurs = res;
                    if (this.assureurs != null) {
                        this.assureurs.sort((a, b) => a.libelle.localeCompare(b.libelle));
                    }
                },
                (res: any) => this.onErrorRecherche(res.error.errorKey !== undefined ? res.error.errorKey : null)
            );
    }

    onChangeSearchAssureurSolde(codeRegime) {
        this.vider();

        this.factureIndividuelService
            .queryAssureurRegime(this.stateStorageService.getUserInfos().idStructure, codeRegime)
            .pipe(
                filter((mayBeOk: HttpResponse<IdLibelleStructure[]>) => mayBeOk.ok),
                map((response: HttpResponse<IdLibelleStructure[]>) => response.body)
            )
            .subscribe(
                (res: IdLibelleStructure[]) => {
                    this.assureurs = res;
                    if (this.assureurs != null) {
                        this.assureurs.sort((a, b) => a.libelle.localeCompare(b.libelle));
                    }
                },
                (res: any) => this.onErrorRecherche(res.error.errorKey !== undefined ? res.error.errorKey : null)
            );
    }

    onFocused(e) {
        // do something when input is focused
    }

    onFocusedAssureur(e) {
        // do something when input is focused
    }

    removeEventAssureur(item) {
        this.vider();
        this.assureur = new IdLibelleStructure();
        this.assureur = {
            id: null,
            libelle: null
        };
    }

    selectEvent2(item) {
        //Eviter les doublons
        for (const pt of this.pathologiesChoisies) {
            if (pt.id === item.id) {
                this.jhiAlertService.error('Pathologie déjà choisi.', null, null);
                break;
            }
        }
        this.prestationsChoisies.push(item);
    }

    onChangeSearch2(libelle: string) {
        //if (libelle.length >= 5) {
        this.pathologieService
            .queryPathologiesByLibelle(libelle)
            .pipe(
                filter((mayBeOk: HttpResponse<IPathologie[]>) => mayBeOk.ok),
                map((response: HttpResponse<IPathologie[]>) => response.body)
            )
            .subscribe(
                (res: IPathologie[]) => {
                    this.pathologies = res;
                },
                (res: HttpErrorResponse) => this.onError(res.message)
            );
        //}
    }

    onFocused2(e) {
        // do something when input is focused
    }

    calculMontantTotal() {
        let montantTotal: number;
        let montantTiersPayant: number;
        let montantTicketModerateur: number;
        montantTotal = 0;
        montantTiersPayant = 0;
        montantTicketModerateur = 0;
        for (const pc of this.prestationsChoisies) {
            //montantTotal = montantTotal + pc.partAssureur + pc.partClient;
            montantTicketModerateur = montantTicketModerateur + pc.partClient;
            montantTiersPayant = montantTiersPayant + pc.partAssureur;
        }
        this.factureIndividuel.montant = montantTicketModerateur + montantTiersPayant;
        this.factureIndividuel.ticketModerateur = montantTicketModerateur;
        this.factureIndividuel.tiersPayant = montantTiersPayant;
    }

    changerMontant(p: IPrestationChoisie) {
        if (p.montantMax !== null && p.montant > p.montantMax) {
            this.jhiAlertService.error('Le montant ne doit pas être supérieur à : ' + p.montantMax, null, null);
            p.montant = p.montantMax;
        }
        if (p.montantMin !== null && p.montant < p.montantMin) {
            this.jhiAlertService.error('Le montant ne doit pas être inférieur à : ' + p.montantMin, null, null);
            p.montant = p.montantMin;
        }
        let nbreQte: number;
        nbreQte = 1;
        for (const pc of this.prestationsChoisies) {
            if (p.prestation.id === pc.prestation.id) {
                if (pc.qteNbreJour !== null && Number.isInteger(Number(pc.qteNbreJour)) && pc.qteNbreJour > 0) {
                    nbreQte = Number(pc.qteNbreJour);
                }
                pc.partAssureur = pc.montant * nbreQte * (pc.tauxCouverture / 100);
                pc.partClient = pc.montant * nbreQte - pc.partAssureur;
            }
        }
        this.calculMontantTotal();
    }

    enlever(p: IPrestationChoisie) {
        let prestationsRestantes = new Array();
        for (let i = 0; i < this.prestationsChoisies.length; i++) {
            if (p.prestation.id === this.prestationsChoisies[i].prestation.id) {
                this.prestationsChoisies.splice(i, 1);
                break;
            }
        }
        for (let i = 0; i < this.prestationsChoisies.length; i++) {
            prestationsRestantes.push(this.prestationsChoisies[i]);
        }
        //prestationsRestantes = this.prestationsChoisies;
        this.prestationsChoisies = new Array();
        for (let i = 0; i < prestationsRestantes.length; i++) {
            let presta: IPrestationChoisie;
            presta = {
                mesure: prestationsRestantes[i].mesure,
                montant: prestationsRestantes[i].montant,
                montantMax: prestationsRestantes[i].montantMax,
                montantMin: prestationsRestantes[i].montantMin,
                partAssureur: prestationsRestantes[i].partAssureur,
                partClient: prestationsRestantes[i].partClient,
                prestation: prestationsRestantes[i].prestation,
                produits: prestationsRestantes[i].produits,
                qteNbreJour: prestationsRestantes[i].qteNbreJour,
                tauxCouverture: prestationsRestantes[i].tauxCouverture
            };
            this.prestationsChoisies.push(presta);
        }
        //this.prestationsChoisies = prestationsRestantes;
        this.calculMontantTotal();
    }

    rechercheAssure() {
        this.vider();
        if (this.codeAssure !== null && this.codeAssure.trim() !== '' && this.assureur != null && this.assureur.id != null) {
            if (this.choixRegime === 'MUTUELLE') {
                this.factureIndividuelService
                    .findAdhesionByCodeAssure(this.stateStorageService.getUserInfos().idStructure, this.codeAssure.trim(), this.assureur.id)
                    .pipe(
                        filter((mayBeOk: HttpResponse<InfosFactureIndividuelle>) => mayBeOk.ok),
                        map((response: HttpResponse<InfosFactureIndividuelle>) => response.body)
                    )
                    .subscribe(
                        (res: InfosFactureIndividuelle) => {
                            if (res !== null) {
                                this.infosFactureIndividuelle = res;
                            }
                            if (
                                this.infosFactureIndividuelle === null ||
                                this.infosFactureIndividuelle === null ||
                                this.infosFactureIndividuelle.idAssure === undefined ||
                                this.infosFactureIndividuelle.idAssure === null
                            ) {
                                this.jhiAlertService.error('Assuré introuvable.', null, null);
                            }
                        },
                        (res: any) => this.onError(res.error.message)
                    );
            } else if (this.choixRegime === 'AUDAM') {
                /* this.factureIndividuelService
                            .findBeneficiaireByCodeAssure(
                                // this.stateStorageService.getUserInfos().idStructure,
                                this.codeAssure.trim(),
                                this.assureur.id,
                                this.stateStorageService.getUserInfos().idStructure
                            )
                            .pipe(
                                filter((mayBeOk: HttpResponse<InfosFactureIndividuelleUdam>) => mayBeOk.ok),
                                map((response: HttpResponse<InfosFactureIndividuelleUdam>) => response.body)
                            )
                            .subscribe(
                                (res: InfosFactureIndividuelleUdam) => {
                                    if (res !== null) {
                                        this.infosFactureIndividuelleUdam = res;
                                         console.log('infosFactureIndividuelle', this.infosFactureIndividuelle);
                                        this.forfaitsConventionnes = this.infosFactureIndividuelle.forConv;
                                        this.typeFacturation = this.infosFactureIndividuelle.typeFacturation;
                                        
                                        this.factureIndividuelService
                                            .getConvExclusion(this.infosFactureIndividuelle.conventionId)
                                            .subscribe(res => {
                                                if (res.body) {

                                                    this.prestationExclue = res.body;
                                                    // console.log('braaaaaaaaaaaa', this.prestationExclue);
                                                    for (let i = 0; i < this.infosFactureIndividuelle.upps.length; i++) {}
                                                }
                                            });
                                    }
                                    if (
                                        this.infosFactureIndividuelle === null ||
                                        this.infosFactureIndividuelle === null ||
                                        this.infosFactureIndividuelle.idAssure === undefined ||
                                        this.infosFactureIndividuelle.idAssure === null
                                    ) {
                                        this.jhiAlertService.error('Assuré introuvable.', null, null);
                                    }
                                },
                                (res: any) => this.onError(res.error.message)
                            );*/

                if (this.choixRegime === 'AUDAM') {
                    this.factureIndividuelService
                        .findBeneficiaireByCodeAssure(
                            // this.stateStorageService.getUserInfos().idStructure,
                            this.codeAssure.trim(),
                            this.assureur.id,
                            this.stateStorageService.getUserInfos().idStructure
                        )
                        .pipe(
                            filter((mayBeOk: HttpResponse<InfosFactureIndividuelleUdam>) => mayBeOk.ok),
                            map((response: HttpResponse<InfosFactureIndividuelleUdam>) => response.body)
                        )
                        .subscribe(
                            (res: InfosFactureIndividuelleUdam) => {
                                if (res !== null) {
                                    this.infosFactureIndividuelleUdam = res;
                                    //console.log('infosFactureIndividuelleUdam', this.infosFactureIndividuelleUdam);
                                    this.forfaitsConventionnes = this.infosFactureIndividuelleUdam.forConv;

                                    this.typeFacturation = this.infosFactureIndividuelleUdam.typeFacturation;

                                    console.log('typeFacturation', this.typeFacturation, this.infosFactureIndividuelleUdam.typeFacturation);
                                    this.factureIndividuelService
                                        .getConvExclusion(this.infosFactureIndividuelleUdam.conventionId)
                                        .subscribe(res => {
                                            if (res.body) {
                                                this.prestationExclue = res.body;
                                                // console.log('braaaaaaaaaaaa', this.prestationExclue);
                                                for (let i = 0; i < this.infosFactureIndividuelleUdam.upps.length; i++) {}
                                            }
                                        });
                                }
                                if (
                                    this.infosFactureIndividuelleUdam === null ||
                                    this.infosFactureIndividuelleUdam === null ||
                                    this.infosFactureIndividuelleUdam.idAssure === undefined ||
                                    this.infosFactureIndividuelleUdam.idAssure === null
                                ) {
                                    this.jhiAlertService.error('Assuré introuvable.', null, null);
                                }
                            },
                            (res: any) => this.onError(res.error.message)
                        );
                }
            } else if (this.choixRegime === 'ASSUREUR_UDMS') {
                this.factureIndividuelService
                    .findAdhesionUDMSByCodeAssure(
                        this.stateStorageService.getUserInfos().idStructure,
                        this.codeAssure.trim(),
                        this.assureur.id
                    )
                    .pipe(
                        filter((mayBeOk: HttpResponse<InfosFactureIndividuelle>) => mayBeOk.ok),
                        map((response: HttpResponse<InfosFactureIndividuelle>) => response.body)
                    )
                    .subscribe(
                        (res: InfosFactureIndividuelle) => {
                            if (res !== null) {
                                this.infosFactureIndividuelle = res;
                            }
                            if (
                                this.infosFactureIndividuelle === null ||
                                this.infosFactureIndividuelle === null ||
                                this.infosFactureIndividuelle.idAssure === undefined ||
                                this.infosFactureIndividuelle.idAssure === null
                            ) {
                                this.jhiAlertService.error('Assuré introuvable.', null, null);
                            }
                        },
                        (res: any) => this.onError(res.error.message)
                    );
            } else if (this.choixRegime === 'SOLDE') {
                this.factureIndividuelService
                    .findAdhesionSoldeByCodeAssure(
                        this.stateStorageService.getUserInfos().idStructure,
                        this.codeAssure.trim(),
                        this.assureur.id
                    )
                    .pipe(
                        filter((mayBeOk: HttpResponse<InfosFactureIndividuelle>) => mayBeOk.ok),
                        map((response: HttpResponse<InfosFactureIndividuelle>) => response.body)
                    )
                    .subscribe(
                        (res: InfosFactureIndividuelle) => {
                            if (res !== null) {
                                this.infosFactureIndividuelle = res;
                            }
                            if (
                                this.infosFactureIndividuelle === null ||
                                this.infosFactureIndividuelle === null ||
                                this.infosFactureIndividuelle.idAssure === undefined ||
                                this.infosFactureIndividuelle.idAssure === null
                            ) {
                                this.jhiAlertService.error('Assuré introuvable.', null, null);
                            }
                        },
                        (res: any) => this.onError(res.error.message)
                    );
            }
        } else {
            if (this.codeAssure === null || this.codeAssure === '') {
                this.jhiAlertService.error("Vous devez donner le code de l'assuré.", null, null);
            } else if (this.assureur === null || this.assureur.id === null) {
                this.jhiAlertService.error('Vous devez choisir un assureur.', null, null);
            }
        }
    }

    chargerRegimes() {
        this.factureIndividuelService
            .queryTypeRegimeByCategorie(this.stateStorageService.getUserInfos().idStructure)
            .pipe(
                filter((mayBeOk: HttpResponse<IdLibelleRegime[]>) => mayBeOk.ok),
                map((response: HttpResponse<IdLibelleRegime[]>) => response.body)
            )
            .subscribe(
                (res: IdLibelleRegime[]) => {
                    this.regimes = res;
                    //console.log(" this.regimes", this.regimes)
                    if (this.regimes != null) {
                        this.regimes.sort((a, b) => a.libelle.localeCompare(b.libelle));
                    }
                },
                (res: any) => this.onErrorRecherche(res.error.errorKey !== undefined ? res.error.errorKey : null)
            );
    }

    verifDoublonBeneficiaireGratuite(): boolean {
        if (this.client.id === undefined || this.client.id === null) {
            this.factureIndividuelService
                .queryClientByPrestataire(
                    this.stateStorageService.getUserInfos().idStructure,
                    this.client.typePiece,
                    this.client.piece,
                    this.client.dateNaissance
                )
                .subscribe(
                    (res: HttpResponse<IClient[]>) => {
                        if (res.body !== undefined && res.body !== null && res.body.length > 0) {
                            this.jhiAlertService.error(
                                'Assuré dèjà enregistré, pour le retrouver vous pouvez faire une recherche avec le type pièce : [' +
                                    res.body[0].typePiece +
                                    '] et la pièce : [' +
                                    res.body[0].piece +
                                    '].',
                                null,
                                null
                            );
                            return false;
                        } else {
                            return true;
                        }
                    },
                    (res: any) => this.onErrorRechercheTypePiecePiece(res.error.errorKey !== undefined ? res.error.errorKey : null)
                );
        } else {
            return true;
        }

        return false;
    }

    validationPage1(tab: NgbTabset, indice: number) {
        this.factureIndividuel.datePrestation = moment();
        /* CONVERTIR ANNEE */
        if (!this.datenaisConnu) {
            if (Number(this.ageClient) > 0) {
                this.ageUnite;
                //const annee_en_cours = moment().startOf('year').utc();
                const annee_en_cours = moment().utc();
                if (this.ageUnite == 'ANS') this.client.dateNaissance = annee_en_cours.subtract(this.ageClient, 'year');
                if (this.ageUnite == 'MOIS') this.client.dateNaissance = annee_en_cours.subtract(this.ageClient, 'month');
            } else {
                if (this.ageUnite == 'ANS') {
                    this.jhiAlertService.error("Vous devez renseigner l'âge de l'assuré en nombre d'année.", null, null);
                } else if (this.ageUnite == 'MOIS') {
                    this.jhiAlertService.error("Vous devez renseigner l'âge de l'assuré en nombre de mois.", null, null);
                }
                return false;
            }
        }
        // alert(this.client.dateNaissance);
        /*--- */
        if (this.modeFacturation === 1 || this.modeFacturation === 3 || this.modeFacturation === 4) {
            if (
                this.infosFactureIndividuelle === undefined ||
                this.infosFactureIndividuelle === null ||
                this.infosFactureIndividuelle.idAssure === undefined ||
                this.infosFactureIndividuelle.idAssure === null
            ) {
                this.jhiAlertService.error("Vous devez dabord recherché l'assuré.", null, null);
                tab.select('infos-assures');
                return false;
            } else {
                if (indice === 2) {
                    tab.select('infos-prestations');
                }
                return true;
            }
        } else if (this.modeFacturation === 5) {
            if (
                this.infosFactureIndividuelleUdam === undefined ||
                this.infosFactureIndividuelleUdam === null ||
                this.infosFactureIndividuelleUdam.idAssure === undefined ||
                this.infosFactureIndividuelleUdam.idAssure === null
            ) {
                this.jhiAlertService.error("Vous devez dabord recherché l'assuré.", null, null);
                tab.select('infos-assures');
                return false;
            } else {
                if (indice === 2) {
                    tab.select('infos-prestations');
                }
                return true;
            }
        } else if (this.modeFacturation === 2) {
            if (
                this.client === undefined ||
                this.client.nom === null ||
                this.client.nom.trim() === '' ||
                this.client.prenom.trim() === '' ||
                (this.client.dateNaissance === null ||
                    typeof this.client.dateNaissance.isValid !== 'function' ||
                    !this.client.dateNaissance.isValid()) ||
                this.client.genre === '' ||
                //  this.calculAge() <= 5 ||
                (this.calculAge() > 5 && this.client.piece.trim() === '')
            ) {
                this.jhiAlertService.error('Vous devez dabord renseigner les champs.', null, null);
                tab.select('infos-assures');
                return false;
            } else {
                if (this.typeBeneficiaire === null || this.typeBeneficiaire.id === undefined) {
                    this.jhiAlertService.error('Vous devez dabord choisir le type de bénéficiaire.', null, null);
                    tab.select('infos-assures');
                    return false;
                }
                if (this.infosFactureIndividuelle === null || this.infosFactureIndividuelle.pstbsDTO === null) {
                    this.jhiAlertService.error('Infos Initiative de gratuité introuvable.', null, null);
                    tab.select('infos-assures');
                    return false;
                }
                if (!this.verifyAgeRegime()) {
                    this.jhiAlertService.error("L'âge de la personne ne correspond pas à l'intiative de gratuité choisie.", null, null);
                    tab.select('infos-assures');
                    return false;
                }
                //alert(indice);
                if (indice === 2) {
                    tab.select('infos-prestations');
                }
                return true;
                /* if (this.client.id === undefined || this.client.id === null) {
                    this.factureIndividuelService
                        .queryClientByPrestataire(
                            this.stateStorageService.getUserInfos().idStructure,
                            this.client.typePiece,
                            this.client.piece,
                            this.client.dateNaissance
                        )
                        .subscribe(
                            (res: HttpResponse<IClient[]>) => {
                                if (res.body !== undefined && res.body !== null && res.body.length > 0) {
                                    this.jhiAlertService.error(
                                        'Assuré dèjà enregistré, pour le retrouver vous pouvez faire une recherche avec le type pièce : [' +
                                            res.body[0].typePiece +
                                            '] et la pièce : [' +
                                            res.body[0].piece +
                                            '].',
                                        null,
                                        null
                                    );
                                    tab.select('infos-assures');
                                    return false;
                                } else {

                                    if (indice === 2) {
                                        tab.select('infos-prestations');
                                    }

                                    return true;
                                }
                            },
                            (res: any) => this.onErrorRechercheTypePiecePiece(res.error.errorKey !== undefined ? res.error.errorKey : null)
                        );
                } else {
                    if (indice === 2) {
                        tab.select('infos-prestations');
                    }
                    return true;
                } */
            }
        }
    }

    changePageSuivante(tab: NgbTabset) {
        tab.select('infos-prestations');
    }

    beforeChange($event: NgbTabChangeEvent, tab: NgbTabset, indice: number) {
        if ($event.nextId === 'infos-prestations') {
            if (!this.validationPage1(tab, indice)) {
                $event.preventDefault();
            } else {
                if (this.modeFacturation === 2) {
                    if (this.client.id === undefined || this.client.id === null) {
                        this.factureIndividuelService
                            .queryClientByPrestataire(
                                this.stateStorageService.getUserInfos().idStructure,
                                this.client.typePiece,
                                this.client.piece,
                                this.client.dateNaissance
                            )
                            .subscribe(
                                (res: HttpResponse<IClient[]>) => {
                                    if (res.body !== undefined && res.body !== null && res.body.length > 0) {
                                        this.jhiAlertService.error(
                                            'Assuré dèjà enregistré, pour le retrouver vous pouvez faire une recherche avec le type pièce : [' +
                                                res.body[0].typePiece +
                                                '] et la pièce : [' +
                                                res.body[0].piece +
                                                '].',
                                            null,
                                            null
                                        );
                                        // $event.preventDefault();
                                        tab.select('infos-assures');
                                    } else {
                                    }
                                },
                                (res: any) =>
                                    this.onErrorRechercheTypePiecePiece(res.error.errorKey !== undefined ? res.error.errorKey : null)
                            );
                    }
                }
            }
        }
        return;
    }

    beforeChange1($event: NgbTabChangeEvent, tab: NgbTabset, indice: number) {
        if ($event.nextId === 'infos-prestations') {
            if (this.modeFacturation === 1 || this.modeFacturation === 3) {
                // alert(indice);
                if (!this.validationPage1(tab, indice)) {
                    $event.preventDefault();
                }
            } else if (this.modeFacturation === 2) {
                if (this.client.id === undefined || this.client.id === null) {
                    this.factureIndividuelService
                        .queryClientByPrestataire(
                            this.stateStorageService.getUserInfos().idStructure,
                            this.client.typePiece,
                            this.client.piece,
                            this.client.dateNaissance
                        )
                        .subscribe(
                            (res: HttpResponse<IClient[]>) => {
                                if (res.body !== undefined && res.body !== null && res.body.length > 0) {
                                    this.jhiAlertService.error(
                                        'Assuré dèjà enregistré, pour le retrouver vous pouvez faire une recherche avec le type pièce : [' +
                                            res.body[0].typePiece +
                                            '] et la pièce : [' +
                                            res.body[0].piece +
                                            '].',
                                        null,
                                        null
                                    );
                                    tab.select('infos-assures');
                                    return false;
                                } else {
                                    if (indice === 2) {
                                        tab.select('infos-prestations');
                                    }

                                    return true;
                                }
                            },
                            (res: any) => this.onErrorRechercheTypePiecePiece(res.error.errorKey !== undefined ? res.error.errorKey : null)
                        );
                } else {
                    if (indice === 2) {
                        tab.select('infos-prestations');
                    }
                    return true;
                }
            }
        }
        return;
    }

    choixRegimeModeFacturation() {
        console.log('this.infosRegime.codeRegim', this.choixRegime);
        switch (this.choixRegime) {
            case 'MUTUELLE':
                this.modeFacturation = 1;
                this.datenaisConnu = true;
                this.onChangeSearchAssureurRegime('MUTUELLE');
                break;

            case 'AUDAM':
                this.modeFacturation = 5;
                console.log('mfff', this.modeFacturation);
                this.datenaisConnu = true;
                this.onChangeSearchAssureurRegime('AUDAM');
                break;

            case 'INITIATIVE_GRATUITE_CSU':
                this.modeFacturation = 2;
                console.log('mfff', this.modeFacturation);
                this.client.dateNaissance = null;
                this.datenaisConnu = false;
                break;

            case 'SOLDE':
                this.modeFacturation = 3;
                this.datenaisConnu = true;
                this.onChangeSearchAssureurSolde('SOLDE');
                break;

            case 'ASSUREUR_UDMS':
                this.modeFacturation = 4;
                this.datenaisConnu = true;
                this.onChangeSearchAssureurRegime('ASSUREUR_UDMS');
                break;
            default:
                this.modeFacturation = 0;
                break;
        }
    }

    rechercheClient() {
        this.vider();
        if (this.typePieceRecherche !== null && this.pieceRecherche !== null && this.pieceRecherche.trim() !== '') {
            this.initClient();
            this.factureIndividuelService.queryClientByTypePiecePiece(this.typePieceRecherche, this.pieceRecherche).subscribe(
                (res: HttpResponse<IClient>) => {
                    if (res !== null) {
                        this.client = res.body;
                        this.client.dateNaissance = moment(this.client.dateNaissance).utc();
                        this.datenaisConnu = true;
                    }
                    if (this.client === null || this.client.id === undefined || this.client.id === null) {
                        this.jhiAlertService.error('Assuré introuvable.', null, null);
                    }
                },
                (res: any) => this.onErrorRechercheTypePiecePiece(res.error.errorKey !== undefined ? res.error.errorKey : null)
            );
        } else {
            if (this.typePieceRecherche === null) {
                this.jhiAlertService.error('Vous devez choisir le type de la pièce.', null, null);
            } else if (this.pieceRecherche === null || this.pieceRecherche.trim() === '') {
                this.jhiAlertService.error('Vous devez donner la pièce.', null, null);
            }
        }
    }

    protected onErrorRechercheTypePiecePiece(errorMessage: string) {
        if (errorMessage === 'CLIENT_INTROUVABLE') {
            this.jhiAlertService.success('Client Introuvable', null, null);
        } else {
            this.jhiAlertService.error(errorMessage, null, null);
        }
    }

    rechercheClientByCriteres() {
        this.vider();
        if (
            this.nomRecherche !== null &&
            this.nomRecherche.trim() !== '' &&
            this.prenomRecherche !== null &&
            this.prenomRecherche.trim() !== '' &&
            (this.dateNaissanceRecherche !== null &&
                typeof this.dateNaissanceRecherche.isValid === 'function' &&
                this.dateNaissanceRecherche.isValid())
        ) {
            this.initClient();
            this.factureIndividuelService
                .queryListClientByCriteres(this.nomRecherche.trim(), this.prenomRecherche.trim(), this.dateNaissanceRecherche)
                .subscribe(
                    (res: HttpResponse<IClient[]>) => {
                        console.log('res ', res);
                        if (res.body !== null) {
                            const modalRef = this.modalService.open(FactureIndividuelListClientDialogComponent, {
                                size: 'lg'
                            });
                            const contentComponentInstance = modalRef.componentInstance;
                            contentComponentInstance.clients = res.body;
                            modalRef.componentInstance.clickevent.subscribe(emit => {
                                if (emit === 'Succès') {
                                    this.client = contentComponentInstance.client;
                                    this.client.dateNaissance = moment(contentComponentInstance.client.dateNaissance);
                                    this.datenaisConnu = true;
                                }
                            });
                        } else {
                            if (this.client === null || this.client.id === undefined || this.client.id === null) {
                                this.jhiAlertService.error('Assuré introuvable.', null, null);
                            }
                        }
                    },
                    (res: any) => this.onErrorRechercheTypePiecePiece(res.error.errorKey !== undefined ? res.error.errorKey : null)
                );
        } else {
            if (this.nomRecherche === null || this.nomRecherche.trim() === '') {
                this.jhiAlertService.error('Vous devez renseigner le nom.', null, null);
            } else if (this.prenomRecherche === null || this.prenomRecherche.trim() === '') {
                this.jhiAlertService.error('Vous devez renseigner le prénom.', null, null);
            } else if (
                this.dateNaissanceRecherche === null ||
                typeof this.dateNaissanceRecherche.isValid !== 'function' ||
                !this.dateNaissanceRecherche.isValid()
            ) {
                this.jhiAlertService.error('Vous devez renseigner la date de naissance.', null, null);
            }
        }
    }

    changeTypePiece() {
        this.initClient();
        //this.typePieceRecherche = '';
        //this.pieceRecherche = '';
        this.nomRecherche = '';
        this.prenomRecherche = '';
        this.dateNaissanceRecherche = null;
    }

    chargementBeneficiaireGratuite() {
        //console.log("dans le chargegratos")
        this.factureIndividuelService
            .queryTypeBeneficiaireInitiativeGratuite(this.stateStorageService.getUserInfos().idStructure)
            .pipe(
                filter((mayBeOk: HttpResponse<IStructureTypeBeneficiaire>) => mayBeOk.ok),
                map((response: HttpResponse<IStructureTypeBeneficiaire>) => response.body)
            )
            .subscribe(
                (res: IStructureTypeBeneficiaire) => {
                    console.log('dans le chargegratos', res);
                    this.structureTypeBeneficiaire = res;

                    if (this.structureTypeBeneficiaire != null) {
                        this.structure = this.structureTypeBeneficiaire.structure;
                        this.typeBeneficiaires = this.structureTypeBeneficiaire.typeBeneficiaires;
                        this.conventionInitiativeGratuite = this.structureTypeBeneficiaire.convention;
                        if (this.typeBeneficiaires != null) {
                            this.typeBeneficiaires.sort((a, b) => a.libelle.localeCompare(b.libelle));
                        }
                        if (this.conventionInitiativeGratuite != null) {
                            this.accesInitiative = 1;
                        }
                    }
                },
                (res: HttpErrorResponse) => this.onError(res.message)
            );
    }

    changerTypeBeneficiaire() {
        this.vider();

        if (this.typeBeneficiaire !== null) {
            this.factureIndividuelService
                .findInfosInitiativeGratuite(
                    this.typeBeneficiaire.id,
                    this.typeBeneficiaire.structureId,
                    this.stateStorageService.getUserInfos().idStructure
                )
                .pipe(
                    filter((mayBeOk: HttpResponse<InfosFactureIndividuelleUdam>) => mayBeOk.ok),
                    map((response: HttpResponse<InfosFactureIndividuelleUdam>) => response.body)
                )
                .subscribe(
                    (res: InfosFactureIndividuelleUdam) => {
                        console.log('res', res);
                        if (res !== null) {
                            this.infosFactureIndividuelleUdam = res;
                            if (this.typeBeneficiaire.code === 'CESARIENNE') {
                                this.client.genre = 'FEMININ';
                            } else {
                                this.client.genre = '';
                            }

                            if (this.typeBeneficiaire.code === 'SESAME') {
                                this.datenaisObligatoire = true;
                                this.datenaisConnu = true;
                            } else {
                                this.datenaisObligatoire = false;
                            }
                        }
                        if (this.infosFactureIndividuelle === null || this.infosFactureIndividuelle.pstbsDTO === null) {
                            this.jhiAlertService.error('Infos Initiative de gratuité introuvable.', null, null);
                        }
                    },
                    (res: any) => this.onError(res.error.message)
                );
        } else {
            this.jhiAlertService.error('Vous devez choisir le type de bénéficiaire.', null, null);
        }
    }

    calculAge(): number {
        if (this.client != null && this.client.dateNaissance != null) {
            return moment().diff(this.client.dateNaissance, 'years');
        } else {
            return 0;
        }
    }
    verifyAgeRegime(): boolean {
        console.log('this.client.dateNaissance', this.client.dateNaissance);
        if (this.client != null && this.client.dateNaissance != null) {
            const age = moment().diff(this.client.dateNaissance, 'years');
            //const ageEnMois = moment().diff(this.client.dateNaissance, 'months');
            //const years = moment().diff(this.client.dateNaissance, 'year');
            //alert(age-1);
            /* var diffDuration = moment.duration(moment().diff(this.client.dateNaissance));
            alert(diffDuration.years());
            alert(diffDuration.months());
            alert(diffDuration.days());
            console.log(diffDuration.years()); // 8 years
            console.log(diffDuration.months()); // 5 months
            console.log(diffDuration.days()); // 2 days */

            console.log('age', age);
            console.log('this.typeBeneficiaire.code', this.typeBeneficiaire.code);
            if (this.typeBeneficiaire === null || this.typeBeneficiaire.id === undefined) {
                this.jhiAlertService.error("Vous devez d'abord choisir le type de bénéficiaire.", null, null);
                return false;
            } else {
                switch (this.typeBeneficiaire.code) {
                    case 'SESAME':
                        if (!this.datenaisConnu) {
                            if (this.ageUnite == 'MOIS' && Number(this.ageClient) < 720) {
                                return false;
                            }
                            if (this.ageUnite == 'ANS' && Number(this.ageClient) < 60) {
                                return false;
                            }
                        }
                        if (age >= 60) return true;
                        else return false;
                        break;

                    case 'CESARIENNE':
                        if (!this.datenaisConnu) {
                            if (this.ageUnite == 'MOIS' && Number(this.ageClient) < 120) {
                                return false;
                            }
                            if (this.ageUnite == 'ANS' && Number(this.ageClient) < 10) {
                                return false;
                            }
                        }
                        if (age >= 10) return true;
                        else return false;
                        break;

                    case 'DIALYSE':
                        if (!this.datenaisConnu) {
                            if (this.ageUnite == 'MOIS' && Number(this.ageClient) < 120) {
                                return false;
                            }
                            if (this.ageUnite == 'ANS' && Number(this.ageClient) < 10) {
                                return false;
                            }
                        }
                        if (age >= 10) return true;
                        else return false;
                        break;

                    case '0 A 5ANS':
                        if (!this.datenaisConnu) {
                            if (this.ageUnite == 'MOIS' && Number(this.ageClient) > 59) {
                                return false;
                            }
                            if (this.ageUnite == 'ANS' && Number(this.ageClient) > 4) {
                                return false;
                            }
                        }
                        if (age <= 4) return true;
                        else return false;
                        break;

                    default:
                        this.jhiAlertService.error(
                            "Impossible de vérifier l'age de la personne par rapport à la gratuité choisie.",
                            null,
                            null
                        );
                        return false;
                        break;
                }
            }
        } else {
            return false;
        }
    }

    initClient() {
        this.client = {
            personnePhysiqueId: null,
            adresse: '',
            cniMere: '',
            cniPere: '',
            dateNaissance: null,
            email: '',
            genre: null,
            id: null,
            immatriculation: '',
            lieuNaissance: '',
            nom: '',
            nomMere: '',
            piece: '',
            prenom: '',
            prenomMere: '',
            prenomPere: '',
            telephone: '',
            typePiece: null
        };
    }

    verifInfosInitiative() {
        if (this.typeBeneficiaire === null || this.typeBeneficiaire.id === undefined) {
            this.jhiAlertService.error('Vous devez dabord choisir le type de bénéficiaire.', null, null);
            return false;
        }
        if (this.infosFactureIndividuelle === null) {
            this.jhiAlertService.error('Infos Initiative de gratuité introuvable.', null, null);
            return false;
        }
        if (
            this.infosFactureIndividuelle === undefined ||
            this.infosFactureIndividuelle === null ||
            this.client === undefined ||
            this.client.nom === null ||
            this.client.nom.trim() === '' ||
            this.client.prenom.trim() === '' ||
            (this.client.dateNaissance === null ||
                typeof this.client.dateNaissance.isValid !== 'function' ||
                !this.client.dateNaissance.isValid()) ||
            this.client.genre === '' ||
            // this.calculAge() <= 5 ||
            (this.calculAge() > 5 && this.client.piece.trim() === '')
        ) {
            this.jhiAlertService.error("Vous devez dabord recherché l'assuré.", null, null);
            return false;
        }
        return true;
    }

    choixAssureur() {
        this.vider();
        if (this.infosRegime.codeRegime === 'MUTUELLE') {
            this.factureIndividuelService
                .findAdhesionByCodeAssure(
                    this.stateStorageService.getUserInfos().idStructure,
                    this.infosRegime.codeAssure,
                    this.infosRegime.structureId
                )
                .pipe(
                    filter((mayBeOk: HttpResponse<InfosFactureIndividuelle>) => mayBeOk.ok),
                    map((response: HttpResponse<InfosFactureIndividuelle>) => response.body)
                )
                .subscribe(
                    (res: InfosFactureIndividuelle) => {
                        if (res !== null) {
                            this.infosFactureIndividuelle = res;
                        }
                        if (
                            this.infosFactureIndividuelle === null ||
                            this.infosFactureIndividuelle === null ||
                            this.infosFactureIndividuelle.idAssure === undefined ||
                            this.infosFactureIndividuelle.idAssure === null
                        ) {
                            this.jhiAlertService.error('Assuré introuvable.', null, null);
                        }
                    },
                    (res: any) => this.onError(res.error.message)
                );
        } else if (this.infosRegime.codeRegime === 'SOLDE') {
            this.factureIndividuelService
                .findAdhesionSoldeByCodeAssure(
                    this.stateStorageService.getUserInfos().idStructure,
                    this.infosRegime.codeAssure,
                    this.infosRegime.structureId
                )
                .pipe(
                    filter((mayBeOk: HttpResponse<InfosFactureIndividuelle>) => mayBeOk.ok),
                    map((response: HttpResponse<InfosFactureIndividuelle>) => response.body)
                )
                .subscribe(
                    (res: InfosFactureIndividuelle) => {
                        if (res !== null) {
                            this.infosFactureIndividuelle = res;
                        }
                        if (
                            this.infosFactureIndividuelle === null ||
                            this.infosFactureIndividuelle === null ||
                            this.infosFactureIndividuelle.idAssure === undefined ||
                            this.infosFactureIndividuelle.idAssure === null
                        ) {
                            this.jhiAlertService.error('Assuré introuvable.', null, null);
                        }
                    },
                    (res: any) => this.onError(res.error.message)
                );
        }
    }

    buildTableBody(data, columns, headers) {
        var body = [];
        body.push(headers);
        data.forEach(function(row) {
            var dataRow = [];
            columns.forEach(function(column) {
                if (row[column] != null) dataRow.push(row[column].toString());
                else dataRow.push('');
            });

            body.push(dataRow);
        });

        return body;
    }

    table2(data, columns, headers) {
        return {
            style: 'tableBody',
            table: {
                headerRows: 1,
                body: this.buildTableBody(data, columns, headers),
                widths: ['auto', '*', '*', '*', '*', '*', '*']
            }
        };
    }

    formatMillier(nombre) {
        nombre += '';
        var sep = ' ';
        var reg = /(\d+)(\d{3})/;
        while (reg.test(nombre)) {
            nombre = nombre.replace(reg, '$1' + sep + '$2');
        }

        return nombre;
    }

    generePdf(infosFacture: IFactureIndivPdf) {
        infosFacture.montantFacture = this.formatMillier(infosFacture.montantFacture);
        infosFacture.tiersPayant = this.formatMillier(infosFacture.tiersPayant);
        infosFacture.ticketModerateur = this.formatMillier(infosFacture.ticketModerateur);
        infosFacture.prestations.forEach(element => {
            element.montant = this.formatMillier(element.montant);
            element.partAssureur = this.formatMillier(element.partAssureur);
            element.partClient = this.formatMillier(element.partClient);
        });

        var docDefinition = {
            content: [
                {
                    table: {
                        body: [
                            [
                                {
                                    image: 'logo1',
                                    fit: [150, 150],
                                    alignment: 'left'
                                },
                                {
                                    image: 'logo2',
                                    fit: [65, 65],
                                    alignment: 'right'
                                }
                            ]
                        ],
                        widths: ['*', '*']
                    },
                    layout: 'noBorders'
                },
                {
                    style: 'header1',
                    table: {
                        body: [['', 'FACTURE']],
                        widths: ['*', '*']
                    },
                    layout: 'noBorders'
                },
                {
                    style: 'subheader',
                    table: {
                        body: [
                            ['Montant Total: ' + infosFacture.montantFacture, ''],
                            [
                                'Part Assureur: ' + infosFacture.tiersPayant,
                                {
                                    text: 'REF: ' + infosFacture.numFacture,
                                    alignment: 'right'
                                }
                            ],
                            [
                                'Part Patient: ' + infosFacture.ticketModerateur,
                                {
                                    text: 'Date: ' + infosFacture.dateFacture,
                                    alignment: 'right'
                                }
                            ]
                        ],
                        widths: ['*', '*']
                    },
                    layout: 'noBorders'
                },
                {
                    style: 'subheader',
                    table: {
                        body: [
                            [
                                {
                                    text: 'Assureur',
                                    rowSpan: 3,
                                    fillColor: '#E4E5E6'
                                },
                                {
                                    text: 'Régime: ' + infosFacture.regimeAssure,
                                    border: [true, true, true, false]
                                },
                                { text: ' ', border: [true, true, true, false] }
                            ],
                            [
                                {},
                                {
                                    text: 'Point de facturation: ' + infosFacture.libelleStructure,
                                    border: [true, false, false, false]
                                },
                                {
                                    text: 'Prestataires de soins: ' + infosFacture.medecinTraitant,
                                    border: [true, false, true, false]
                                }
                            ],
                            [
                                {},
                                {
                                    text: 'Agent de facturation: ' + infosFacture.agentFacturation,
                                    border: [true, false, true, true]
                                },
                                {
                                    text: 'Service: ' + infosFacture.serviceTraitant,
                                    border: [true, false, true, true]
                                }
                            ]
                        ],
                        widths: ['10%', '*', '*']
                    }
                },
                {
                    style: 'subheader',
                    table: {
                        body: [
                            [
                                {
                                    text: 'Patient',
                                    rowSpan: 4,
                                    fillColor: '#E4E5E6',
                                    style: 'verticalAlign'
                                },
                                {
                                    text: 'Nom: ' + infosFacture.nomAssure,
                                    border: [true, true, true, false]
                                },
                                {
                                    text: 'INA: ' + infosFacture.inaAssure,
                                    border: [true, true, true, false]
                                }
                            ],
                            [
                                {},
                                {
                                    text: 'Prénom: ' + infosFacture.prenomAssure,
                                    border: [true, false, true, false]
                                },
                                {
                                    text: 'Code Assuré: ' + infosFacture.codeAssure,
                                    border: [true, false, true, false]
                                }
                            ],
                            [
                                {},
                                {
                                    text: 'CIN: ' + (infosFacture.pieceAssure != 'null' ? infosFacture.pieceAssure : ''),
                                    border: [true, false, true, false]
                                },
                                {
                                    text: 'Type de bénéficiaire: ' + infosFacture.typeBeneficiaire,
                                    border: [true, false, true, false]
                                }
                            ],
                            [
                                {},
                                {
                                    text: 'Téléphone: ' + (infosFacture.telephoneAssure != 'null' ? infosFacture.telephoneAssure : ''),
                                    border: [true, false, true, true]
                                },
                                { text: ' ', border: [true, false, true, true] }
                            ]
                        ],
                        widths: ['10%', '*', '*']
                    }
                },
                { text: 'Détails', style: 'header2' },

                this.table2(
                    //Données
                    infosFacture.prestations,
                    //Colonnes
                    ['prestation', 'montant', 'qteNbreJour', 'tauxCouverture', 'montant', 'partAssureur', 'partClient'],
                    //Entetes
                    [
                        { text: 'Prestation', bold: true },
                        {
                            text: 'Prix unitaire',
                            bold: true,
                            alignmentChild: 'right'
                        },
                        {
                            text: 'Quantité',
                            bold: true,
                            alignmentChild: 'right'
                        },
                        {
                            text: 'Taux couverture',
                            bold: true,
                            alignmentChild: 'right'
                        },
                        {
                            text: 'Montant total',
                            bold: true,
                            alignmentChild: 'right'
                        },
                        {
                            text: 'Part assureur',
                            bold: true,
                            alignmentChild: 'right'
                        },
                        {
                            text: 'Part client',
                            bold: true,
                            alignmentChild: 'right'
                        }
                    ]
                ),

                {
                    text:
                        'Agence de la Couverture Maladie Universelle (CMU) - Cité Keur Gorgui, Immeuble El Hadji Serigne Mérina Sylla, Dakar - Sénégal - Tél : (+221) 33 859 15 15',
                    style: 'footer',
                    absolutePosition: { x: 30, y: 780 }
                }
            ],

            images: {
                logo1:
                    'data:image/png;base64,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pZRSSimllFJKXU07EREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREREZE75B+Hl45q2TuOnAAAAVNta0JU+s7K/gB/pYUAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHic7dbhaYNgFIZRB3ERB3EQF3EQB3ERB7G8gQu3piH/ignngUObT/vrTWzOU5IkSZIkSZIkSZIkSZIkSZIkSR/RcRznvu9P5znLtXf3v7pP929d13Mcx3OapsfP7Bj9LPfUvXUWy7I8XscwDH++h3TvsmOVfbNhdq3N+z21f9U3v/6N7l+263tWOeuf5XqdffvG2b+6XtP9y3O+71//1+d5fto/1+z/fWXbeu7X79u2/frM9+e//b+v+h7X96v3QK7Vd/ucRdWfHddrkiRJkiRJkiRJ+vcGAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAD4QD8K+ay4UtoqZgAABApta0JU+s7K/gB/rNAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAHic7dmNbbMwEIDhjsAIyBMwgkdgBEZgBEZgBEZghIyQETJCN8gXS3fKcbUhbZVA870nPVLDn385O+nHB0EQBEEQBEEQxOsjhhDam+Em/V3dpOON+Zt4r6hv49rJuNdmjNOYn0X3wrGvpMxYKDPV8eLqepSopG6luh8pUl37Ql3TuVnOJ+ML2zNK2aXzJ6nTq+rznZhf3Fc/jTS+00pOP5t2pPnx+Y02/WataKSs0v2t5IafPPvZ0W7U/Ugxu3pW5nMa95M5NxTeR51DgzkXf9kHa2tNJc9u5Hx9oLmgeb89SH3Wos/0cZR1INX/atZWbVfjrm9k3P0a/Ju9wuDmnY8pk1uPss5urVlHilPm/ezk2Ke801HGd8qMfSn6jfFbi1rKLu3poszDI+bWuFH3o8UpM6advFuaT0eX123o98PZ5DudO4PszXx/TCYv1DJPbB3snm4Oy/2d31Pr3tTeP0jZg6mbrfNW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NiAoV2luZG93cyk8L3htcDpDcmVhdG9yVG9vbD4KICAgICAgICAgPHhtcDpDcmVhdGVEYXRlPjIwMTYtMDYtMjhUMDk6MzA6MTNaPC94bXA6Q3JlYXRlRGF0ZT4KICAgICAgICAgPHhtcDpNb2RpZnlEYXRlPjIwMTYtMDgtMzFUMDk6MjA6NDJaPC94bXA6TW9kaWZ5RGF0ZT4KICAgICAgPC9yZGY6RGVzY3JpcHRpb24+CiAgICAgIDxyZGY6RGVzY3JpcHRpb24gcmRmOmFib3V0PSIiCiAgICAgICAgICAgIHhtbG5zOmRjPSJodHRwOi8vcHVybC5vcmcvZGMvZWxlbWVudHMvMS4xLyI+CiAgICAgICAgIDxkYzpmb3JtYXQ+aW1hZ2UvcG5nPC9kYzpmb3JtYXQ+CiAgICAgIDwvcmRmOkRlc2NyaXB0aW9uPgogICA8L3JkZjpSREY+CjwveDp4bXBtZXRhPgogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgIAogICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgCiAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAgICAKICAgICAgICAgICAgICAgICAgICAgICAgICAgIAo8P3hwYWNrZXQgZW5kPSJ3Ij8+DWc7tQAAIABJREFUeJztnXucZUV177+r9j6vfk3P+wk0hzdiaBAjgmATw0dQExq9KgpIe9VoblQGSQCvyU2r0QzqvWklL6PGVolGyY0DmnAxqIOigPIY3pCBQ8/AvGd6+t2nz9m71v1j1+7e09M9c/p0j9NMzm8+/ZmzX1WrdtWv1qpVq2qLqlJDDTXMX5gjLUANNdRwcNRIWkMN8xw1ktZQwzyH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',
                logo2:
                    'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAIUAAACWCAYAAADwmEsJAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsQAAA7EAZUrDhsAAAAZdEVYdFNvZnR3YXJlAEFkb2JlIEltYWdlUmVhZHlxyWU8AAADIGlUWHRYTUw6Y29tLmFkb2JlLnhtcAAAAAAAPD94cGFja2V0IGJlZ2luPSLvu78iIGlkPSJXNU0wTXBDZWhpSHpyZVN6TlRjemtjOWQiPz4gPHg6eG1wbWV0YSB4bWxuczp4PSJhZG9iZTpuczptZXRhLyIgeDp4bXB0az0iQWRvYmUgWE1QIENvcmUgNS4wLWMwNjAgNjEuMTM0Nzc3LCAyMDEwLzAyLzEyLTE3OjMyOjAwICAgICAgICAiPiA8cmRmOlJERiB4bWxuczpyZGY9Imh0dHA6Ly93d3cudzMub3JnLzE5OTkvMDIvMjItcmRmLXN5bnRheC1ucyMiPiA8cmRmOkRlc2NyaXB0aW9uIHJkZjphYm91dD0iIiB4bWxuczp4bXA9Imh0dHA6Ly9ucy5hZG9iZS5jb20veGFwLzEuMC8iIHhtbG5zOnhtcE1NPSJodHRwOi8vbnMuYWRvYmUuY29tL3hhcC8xLjAvbW0vIiB4bWxuczpzdFJlZj0iaHR0cDovL25zLmFkb2JlLmNvbS94YXAvMS4wL3NUeXBlL1Jlc291cmNlUmVmIyIgeG1wOkNyZWF0b3JUb29sPSJBZG9iZSBQaG90b3Nob3AgQ1M1IFdpbmRvd3MiIHhtcE1NOkluc3RhbmNlSUQ9InhtcC5paWQ6ODEzOUMxOTQyQzQwMTFFNDlGNzVGMTRDNUQyMzE1N0EiIHhtcE1NOkRvY3VtZW50SUQ9InhtcC5kaWQ6ODEzOUMxOTUyQzQwMTFFNDlGNzVGMTRDNUQyMzE1N0EiPiA8eG1wTU06RGVyaXZlZEZyb20gc3RSZWY6aW5zdGFuY2VJRD0ieG1wLmlpZDo4MTM5QzE5MjJDNDAxMUU0OUY3NUYxNEM1RDIzMTU3QSIgc3RSZWY6ZG9jdW1lbnRJRD0ieG1wLmRpZDo4MTM5QzE5MzJDNDAxMUU0OUY3NUYxNEM1RDIzMTU3QSIvPiA8L3JkZjpEZXNjcmlwdGlvbj4gPC9yZGY6UkRGPiA8L3g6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'
            },
            styles: {
                header1: {
                    fontSize: 24,
                    bold: true,
                    margin: [0, 0, 0, 10],
                    alignment: 'right'
                },
                header2: {
                    fontSize: 20,
                    bold: true,
                    margin: [0, 20, 0, 10],
                    alignment: 'left'
                },
                subheader: {
                    fontSize: 11,
                    bold: true,
                    margin: [0, 10, 0, 5]
                },
                tableBody: {
                    fontSize: 10,
                    margin: [0, 5, 0, 20]
                },
                tableHeader: {
                    bold: true,
                    fontSize: 13,
                    color: 'black'
                },
                footer: {
                    fontSize: 9,
                    bold: true,
                    color: 'gray',
                    margin: [0, 200, 0, 10],
                    alignment: 'center'
                }
            },
            defaultStyle: {
                // alignment: 'justify'
            }
        };
        pdfMake.createPdf(docDefinition).download('FACTURE' + infosFacture.numFacture + '.pdf');

        //Download the PDF : pdfMake.createPdf(docDefinition).download();
        //Open the PDF in new window : pdfMake.createPdf(docDefinition).open();
        //Open PDF in same window : pdfMake.createPdf(docDefinition).open({}, window);
        //Print the PDF: pdfMake.createPdf(docDefinition).print();
    }
}
