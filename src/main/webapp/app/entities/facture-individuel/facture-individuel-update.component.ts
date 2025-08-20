import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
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
import { InfosFactureIndividuelle } from 'app/shared/model/infos-facture-individuelle.model';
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
import { ITypeStructure } from 'app/shared/model/type-structure.model';

@Component({
    selector: 'jhi-facture-individuel-update',
    templateUrl: './facture-individuel-update.component.html',
    styleUrls: ['./facture-individuel.scss'],
    providers: [{ provide: NgbDateParserFormatter, useClass: NgbDateFRParserFormatter }]
})
export class FactureIndividuelUpdateComponent implements OnInit {
    assureurs: IdLibelleStructure[];
    assureur: IdLibelleStructure;

    prestations: IPrestation[];
    produits: IPrestationProduitStock[];

    prestationsChoisies: IPrestationChoisie[];

    pathologies: IPathologie[];
    pathologiesChoisies: IPathologie[];

    keyword = 'libelle';

    allItemsSelected: boolean;

    factureIndividuel: IFactureIndividuel;
    factureIndivAvecDetail: FactureIndivAvecDetail;
    detailFactureIndivPrestas: IDetailFactureIndivPresta[];
    detailFactureIndivPresta: IDetailFactureIndivPresta;
    isSaving: boolean;

    detailfactureindivs: IDetailFactureIndiv[];
    insertDateDp: any;
    updateDateDp: any;
    dateEmissionDp: any;
    dateReceptionDp: any;

    //adhesion: IAdhesionWithCotisation;
    adherent: IAdhesion;
    personnePhysique: IPersonnePhysique;
    typeAssure: ITypeAssure;

    adhesion?: IAdhesion;
    cotisation?: ICotisation;
    convention?: IConvention;

    modalRef: NgbModalRef;

    infosFactureIndividuelle: InfosFactureIndividuelle;

    adhesionWithCotisationAndConvention: IAdhesionWithCotisationAndConvention;

    prestationChoisie: IPrestationChoisie;

    codeAssure: string;

    libBouton: string;

    modeFacturation: number;

    // Critères de recherche initiative de gratuité
    typePieceRecherche: string;
    pieceRecherche: string;
    nomRecherche: string;
    prenomRecherche: string;
    dateNaissanceRecherche: Moment;
    nomMereRecherche: string;
    prenomMereRecherche: string;
    prenomPereRecherche: string;
    cniMereRecherche: string;
    cniPereRecherche: string;

    client: IClient;
    typeBeneficiaire: ITypeBeneficiaire;
    typeBeneficiaires: ITypeBeneficiaire[];
    structure: IStructure;
    structureTypeBeneficiaire: IStructureTypeBeneficiaire;

    conventionInitiativeGratuite?: Convention;
    accesInitiative: number;

    regimes: ITypeStructure[];

    choixRegime: string;

    constructor(
        private stateStorageService: StateStorageService,
        protected pathologieService: PathologieService,
        private modalService: NgbModal,
        protected jhiAlertService: JhiAlertService,
        protected factureIndividuelService: FactureIndividuelService,
        protected activatedRoute: ActivatedRoute
    ) {}

    ngOnInit() {
        this.accesInitiative = 0;
        this.initClient();
        this.typeBeneficiaire = new TypeBeneficiaire();
        this.typeBeneficiaire = null;
        this.structure = new Structure();
        this.structureTypeBeneficiaire = new StructureTypeBeneficiaire();
        this.typePieceRecherche = '';
        this.pieceRecherche = '';
        this.nomRecherche = '';
        this.prenomRecherche = '';
        this.dateNaissanceRecherche = null;
        this.nomMereRecherche = '';
        this.prenomMereRecherche = '';
        this.prenomPereRecherche = '';
        this.cniMereRecherche = '';
        this.cniPereRecherche = '';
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
        this.infosFactureIndividuelle = new InfosFactureIndividuelle();
        this.assureur = new IdLibelleStructure();
        this.assureur = {
            id: null,
            libelle: null
        };

        this.chargerRegimes();
        //this.onChangeSearchAssureur();
    }
    previousState() {
        window.history.back();
    }
    keyDownFunction(event) {
        if (event.keyCode === 13) {
            return false;
        }
    }

    save() {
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
        } else if (this.modeFacturation === 2) {
            if (!this.verifInfosInitiative()) {
                return;
            }
        }

        if (
            this.factureIndividuel.serviceTraitant === undefined ||
            this.factureIndividuel.serviceTraitant === null ||
            this.factureIndividuel.serviceTraitant === ''
        ) {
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

        if (this.modeFacturation === 2) {
            this.factureIndividuel.assureurId = this.structure.id;
            this.factureIndividuel.nimeroPiece = this.client.piece;
            this.factureIndividuel.typePiece = this.client.typePiece;
        }
        this.factureIndivAvecDetail.fi = this.factureIndividuel;
        this.factureIndivAvecDetail.dfi = this.detailFactureIndivPrestas;
        this.factureIndivAvecDetail.userInfos = this.stateStorageService.getUserInfos();
        this.factureIndivAvecDetail.infosFacture = this.infosFactureIndividuelle;
        this.factureIndivAvecDetail.prestationsChoisies = this.prestationsChoisies;

        if (this.modeFacturation === 1 || this.modeFacturation === 3) {
            this.subscribeToSaveResponse(this.factureIndividuelService.createFactureIndiv(this.factureIndivAvecDetail));
        } else if (this.modeFacturation === 2) {
            this.factureIndivAvecDetail.client = this.client;
            this.factureIndivAvecDetail.assureur = this.structure;
            this.factureIndivAvecDetail.typeBeneficiaire = this.typeBeneficiaire;
            this.subscribeToSaveResponse(this.factureIndividuelService.createFactureIndivInitiativeGratuite(this.factureIndivAvecDetail));
        }
    }

    /* save() {
        if (this.prestationsChoisies.length > 0) {
            for (const pc of this.prestationsChoisies) {
                if (pc.montant === null || pc.montant < 0) {
                    this.jhiAlertService.error('Vous devez donner le prix de la prestation .' + pc.prestation.libelle, null, null);
                    return;
                }
            }
        } else {
            this.jhiAlertService.error('Vous devez au moins choisir une prestation .', null, null);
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

        this.factureIndivAvecDetail.fi = this.factureIndividuel;
        this.factureIndivAvecDetail.dfi = this.detailFactureIndivPrestas;
        this.factureIndivAvecDetail.userInfos = this.stateStorageService.getUserInfos();
        this.factureIndivAvecDetail.infosFacture = this.infosFactureIndividuelle;
        this.subscribeToSaveResponse(this.factureIndividuelService.createFactureIndiv(this.factureIndivAvecDetail));
    } */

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
                this.jhiAlertService.success('Facturatiuon effectuée avec succès.', null, null);
                this.previousState();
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

    vider() {
        this.initialisation();
        this.adhesion = new Adhesion();
        this.factureIndividuel = new FactureIndividuel();
        this.adherent = new Adhesion();
        this.cotisation = new Cotisation();
        this.convention = new Convention();

        this.factureIndivAvecDetail = new FactureIndivAvecDetail();
        this.detailFactureIndivPrestas = new Array();
        this.detailFactureIndivPresta = new DetailFactureIndivPresta();

        this.prestationsChoisies = new Array();

        this.infosFactureIndividuelle = new InfosFactureIndividuelle();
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

    /*     selectEvent(item) {
        this.prestationChoisie = new PrestationChoisie();
        //Eviter les doublons
        for (const pc of this.prestationsChoisies) {
            if (pc.prestation.id === item.id) {
                this.jhiAlertService.error('Prestation déjà choisie.', null, null);
                return;
            }
        }
        
        this.prestationChoisie.prestation = item;
        this.prestationChoisie.mesure = 'UNITE';
        this.prestationChoisie.montant = item.prix;
        this.prestationChoisie.qteNbreJour = null;
        this.prestationChoisie.tauxCouverture = 0;

        //Verification si la prestation est couverte
        if (this.infosFactureIndividuelle.sops !== null) {
            for (const infos of this.infosFactureIndividuelle.sops) {
                if (infos.prestation.id === item.id) {
                    for (const pstbs of this.infosFactureIndividuelle.pstbsDTO) {
                        if (pstbs.serviceId === infos.serviceOffert.id) {
                            this.prestationChoisie.tauxCouverture = pstbs.tauxCouverture;
                            break;
                        }
                    }
                    break;
                }
            }
        }

        this.prestationsChoisies.push(this.prestationChoisie);

        this.changerMontant(this.prestationChoisie);
    } */

    selectEvent(item) {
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
        this.prestationsChoisies.push(this.prestationChoisie);

        // console.log('this.prestationChoisie', this.prestationChoisie);

        this.changerMontant(this.prestationChoisie);
    }

    selectEventAssureur(item) {
        this.vider();
        this.assureur = item;
    }

    changeAssureur() {
        this.vider();
    }

    onChangeSearch(libelle: string) {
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
                (this.calculAge() <= 5 && (this.client.cniMere.trim() === '' || this.client.cniPere.trim() === '')) ||
                (this.calculAge() > 5 && this.client.piece.trim() === '')
            ) {
                this.jhiAlertService.error("Vous devez dabord recherché l'assuré.", null, null);
                return;
            } else {
                if (this.typeBeneficiaire === null) {
                    this.jhiAlertService.error('Vous devez dabord choisir le type de bénéficiaire.', null, null);
                    return;
                }
                if (this.infosFactureIndividuelle === null || this.infosFactureIndividuelle.pstbsDTO === null) {
                    this.jhiAlertService.error('Infos Initiative de gratuité introuvable.', null, null);
                    return;
                }
            }
        }

        if (libelle.length >= 2) {
            this.factureIndividuelService
                .queryPrestationsProduitsByLibelle(this.stateStorageService.getUserInfos().idStructure, libelle)
                .pipe(
                    filter((mayBeOk: HttpResponse<IPrestationsProduits>) => mayBeOk.ok),
                    map((response: HttpResponse<IPrestationsProduits>) => response.body)
                )
                .subscribe(
                    (res: IPrestationsProduits) => {
                        this.prestations = res.prestations;
                        this.produits = res.produits;

                        if (this.produits !== null) {
                            for (const p of this.produits) {
                                p.quantiteStockArray = new Array(p.quantite);
                            }
                        }
                    },
                    (res: HttpErrorResponse) => this.onError(res.message)
                );
        }
    }

    //A SUPPRIMER - BIG
    // onChangeSearchAssureur() {
    //     this.vider();
    //     // if (libelle.length >= 2) {
    //     this.factureIndividuelService
    //         .queryAssureur(this.stateStorageService.getUserInfos().idStructure)
    //         .pipe(
    //             filter((mayBeOk: HttpResponse<IdLibelleStructure[]>) => mayBeOk.ok),
    //             map((response: HttpResponse<IdLibelleStructure[]>) => response.body)
    //         )
    //         .subscribe(
    //             (res: IdLibelleStructure[]) => {
    //                 this.assureurs = res;
    //                 if (this.assureurs != null) {
    //                     this.assureurs.sort((a, b) => a.libelle.localeCompare(b.libelle));
    //                 }
    //             },
    //             (res: any) => this.onErrorRecherche(res.error.errorKey !== undefined ? res.error.errorKey : null)
    //         );
    //     //}
    // }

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
            montantTicketModerateur = montantTicketModerateur + pc.partAssureur;
            montantTiersPayant = montantTiersPayant + pc.partClient;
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

    /* enlever(p: IPrestationChoisie) {
        for (let i = 0; i < this.prestationsChoisies.length; i++) {
            if (p.prestation.id === this.prestationsChoisies[i].prestation.id) {
                this.prestationsChoisies.splice(i, 1);
                break;
            }
        }
        this.calculMontantTotal();
    } */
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
        } else {
            if (this.codeAssure === null || this.codeAssure === '') {
                this.jhiAlertService.error("Vous devez donner le code de l'assuré.", null, null);
            } else if (this.assureur === null || this.assureur.id === null) {
                this.jhiAlertService.error('Vous devez choisir un assureur.', null, null);
            }
        }
    }

    chargerRegimes() {
        //PAR BIG
        this.factureIndividuelService
            .queryTypeStructureByCategorie('ASSUREUR')
            .pipe(
                filter((mayBeOk: HttpResponse<ITypeStructure[]>) => mayBeOk.ok),
                map((response: HttpResponse<ITypeStructure[]>) => response.body)
            )
            .subscribe(
                (res: ITypeStructure[]) => {
                    this.regimes = res;
                    if (this.regimes != null) {
                        this.regimes.sort((a, b) => a.libelle.localeCompare(b.libelle));
                    }
                },
                (res: any) => this.onErrorRecherche(res.error.errorKey !== undefined ? res.error.errorKey : null)
            );
    }

    validationPage1(tab: NgbTabset, indice: number) {
        if (this.modeFacturation === 1 || this.modeFacturation === 3) {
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
        } else if (this.modeFacturation === 2) {
            /* console.log('this.client',this.client);
            console.log('this.client.nom',this.client.nom);
            console.log('this.client.dateNaissance',this.client.dateNaissance);
            console.log('this.client.dateNaissance.isValid()',this.client.dateNaissance.isValid());
            console.log('this.client.genre',this.client.genre);
            console.log('this.calculAge()',this.calculAge());
            console.log('this.client.cniMere.trim()',this.client.cniMere.trim());
            console.log('this.client.cniPere.trim()',this.client.cniPere.trim());
            console.log('this.client.piece.trim()',this.client.piece.trim()); */
            if (
                this.client === undefined ||
                this.client.nom === null ||
                this.client.nom.trim() === '' ||
                this.client.prenom.trim() === '' ||
                (this.client.dateNaissance === null ||
                    typeof this.client.dateNaissance.isValid !== 'function' ||
                    !this.client.dateNaissance.isValid()) ||
                this.client.genre === '' ||
                (this.calculAge() <= 5 && (this.client.cniMere.trim() === '' || this.client.cniPere.trim() === '')) ||
                (this.calculAge() > 5 && this.client.piece.trim() === '')
            ) {
                this.jhiAlertService.error("Vous devez dabord recherché l'assuré.", null, null);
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
                if (indice === 2) {
                    tab.select('infos-prestations');
                }
                return true;
            }
        }
    }

    beforeChange($event: NgbTabChangeEvent, tab: NgbTabset, indice: number) {
        if ($event.nextId === 'infos-prestations') {
            if (!this.validationPage1(tab, indice)) {
                $event.preventDefault();
            }
        }
        return;
    }

    choixRegimeModeFacturation() {
        switch (this.choixRegime) {
            case 'MUTUELLE':
                this.modeFacturation = 1;
                this.onChangeSearchAssureurRegime('MUTUELLE');
                break;

            case 'INITIATIVE_GRATUITE':
                this.modeFacturation = 2;
                break;

            case 'SOLDE':
                this.modeFacturation = 3;
                this.onChangeSearchAssureurRegime('SOLDE');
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
                this.dateNaissanceRecherche.isValid()) &&
            this.nomMereRecherche !== null &&
            this.nomMereRecherche.trim() !== '' &&
            this.prenomMereRecherche !== null &&
            this.prenomMereRecherche.trim() !== '' &&
            this.prenomPereRecherche !== null &&
            this.prenomPereRecherche.trim() !== ''
        ) {
            this.initClient();
            this.factureIndividuelService
                .queryClientByCriteres(this.nomRecherche.trim(), this.prenomRecherche.trim(), this.dateNaissanceRecherche)
                .subscribe(
                    (res: HttpResponse<IClient>) => {
                        if (res !== null) {
                            this.client = res.body;
                            this.client.dateNaissance = moment(this.client.dateNaissance).utc();
                        }
                        if (this.client === null || this.client.id === undefined || this.client.id === null) {
                            this.jhiAlertService.error('Assuré introuvable.', null, null);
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
            } else if (this.nomMereRecherche === null || this.nomMereRecherche.trim() === '') {
                this.jhiAlertService.error('Vous devez renseigner le nom de la mère.', null, null);
            } else if (this.prenomMereRecherche === null || this.prenomMereRecherche.trim() === '') {
                this.jhiAlertService.error('Vous devez renseigner le prénom de la mère.', null, null);
            } else if (this.prenomPereRecherche === null || this.prenomPereRecherche.trim() === '') {
                this.jhiAlertService.error('Vous devez renseigner le prénom du père.', null, null);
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
        this.nomMereRecherche = '';
        this.prenomMereRecherche = '';
        this.prenomPereRecherche = '';
        this.cniMereRecherche = '';
        this.cniPereRecherche = '';
    }

    chargementBeneficiaireGratuite() {
        this.factureIndividuelService
            .queryTypeBeneficiaireInitiativeGratuite(this.stateStorageService.getUserInfos().idStructure)
            .pipe(
                filter((mayBeOk: HttpResponse<IStructureTypeBeneficiaire>) => mayBeOk.ok),
                map((response: HttpResponse<IStructureTypeBeneficiaire>) => response.body)
            )
            .subscribe(
                (res: IStructureTypeBeneficiaire) => {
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
                .findInfosInitiativeGratuite1(this.typeBeneficiaire.id)
                .pipe(
                    filter((mayBeOk: HttpResponse<InfosFactureIndividuelle>) => mayBeOk.ok),
                    map((response: HttpResponse<InfosFactureIndividuelle>) => response.body)
                )
                .subscribe(
                    (res: InfosFactureIndividuelle) => {
                        if (res !== null) {
                            this.infosFactureIndividuelle = res;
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
        return moment().diff(this.client.dateNaissance, 'years');
    }

    initClient() {
        this.client = {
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
        if (this.infosFactureIndividuelle === null || this.infosFactureIndividuelle.pstbsDTO === null) {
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
            (this.calculAge() <= 5 && (this.client.cniMere.trim() === '' || this.client.cniPere.trim() === '')) ||
            (this.calculAge() > 5 && this.client.piece.trim() === '')
        ) {
            this.jhiAlertService.error("Vous devez dabord recherché l'assuré.", null, null);
            return false;
        }
        return true;
    }
}
