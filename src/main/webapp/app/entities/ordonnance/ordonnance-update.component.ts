import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { JhiAlertService } from 'ng-jhipster';
import { IDetailFactureIndiv } from 'app/shared/model/detail-facture-indiv.model';
import { NgbModalRef, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { Adhesion, IAdhesion } from 'app/shared/model/adhesion.model';
import { IPersonnePhysique, PersonnePhysique } from 'app/shared/model/personne-physique.model';
import { ITypeAssure } from 'app/shared/model/type-assure.model';
import { IAdhesionWithCotisationAndConvention } from 'app/shared/model/adhesion-with-cotisation-and-convention.model';
import { ICotisation, Cotisation } from 'app/shared/model/cotisation.model';
import { IConvention, Convention } from 'app/shared/model/convention.model';
import { InfosOrdonnance } from 'app/shared/model/infos-ordonnance.model';
import { IPrestation } from 'app/shared/model/prestation.model';
import { IPathologie } from 'app/shared/model/pathologie.model';
import { PathologieService } from '../pathologie/pathologie.service';
import { StateStorageService } from 'app/core/auth/state-storage.service';
import { OrdonnanceService } from './ordonnance.service';
import { IOrdonnance, Ordonnance } from 'app/shared/model/ordonnance.model';
import { IDetailOrdonnanceMedic, DetailOrdonnanceMedic } from 'app/shared/model/detail-ordonnance-medic.model';
import { IDetailOrdonnancePresta, DetailOrdonnancePresta } from 'app/shared/model/detail-ordonnance-presta.model';
import { IOrdonnanceAvecDetail, OrdonnanceAvecDetail } from 'app/shared/model/ordonnance-avec-detail.model';
import { IPrestationChoisieOrdonnance, PrestationChoisieOrdonnance } from 'app/shared/model/prestation-choisie-ordonnance.model';
import { IMedicamentChoisieOrdonnance, MedicamentChoisieOrdonnance } from 'app/shared/model/medicament-choisie-ordonnance.model';
import { IMedicament } from 'app/shared/model/medicament.model';
import { DetailFactureIndivPresta } from 'app/shared/model/detail-facture-indiv-presta.model';
import { IdLibelleStructure } from 'app/shared/model/id-libelle-structure';
import { FactureIndividuelService } from '../facture-individuel/facture-individuel.service';
import { IdLibelleRegime } from 'app/shared/model/id-libelle-regime';
import { Moment } from 'moment';
import { IClient } from 'app/shared/model/client.model';
import * as moment from 'moment';
import {
    IInfosBeneficiaireRechercheOrdonnance,
    InfosBeneficiaireRechercheOrdonnance
} from 'app/shared/model/infos-beneficiaire-recherche-ordonnance';

@Component({
    selector: 'jhi-ordonnance-update',
    templateUrl: './ordonnance-update.component.html',
    styleUrls: ['./ordonnance.scss']
})
export class OrdonnanceUpdateComponent implements OnInit {
    codeAssureIna: string;
    assure: IPersonnePhysique;
    prestations: IPrestation[];

    assureurs: IdLibelleStructure[];
    assureur: IdLibelleStructure;

    medicaments: IMedicament[];

    pathologies: IPathologie[];
    pathologiesChoisies: IPathologie[];

    keyword = 'libelle';

    keywordMedicament = 'nomCommercial';

    allItemsSelected: boolean;

    ordonnance: IOrdonnance;
    ordonnanceAvecDetail: IOrdonnanceAvecDetail;
    detailOrdonnancePrestas: IDetailOrdonnancePresta[];
    detailOrdonnancePresta: IDetailOrdonnancePresta;
    detailOrdonnanceMedics: IDetailOrdonnanceMedic[];
    detailOrdonnanceMedic: IDetailOrdonnanceMedic;
    isSaving: boolean;

    detailsOrdonnanceMedic: IDetailOrdonnanceMedic[];
    insertDateDp: any;
    updateDateDp: any;
    dateEmissionDp: any;
    dateReceptionDp: any;

    detailsOrdonnancePresta: IDetailOrdonnancePresta[];

    //adhesion: IAdhesionWithCotisation;
    adherent: IAdhesion;
    personnePhysique: IPersonnePhysique;
    typeAssure: ITypeAssure;

    adhesion?: IAdhesion;
    cotisation?: ICotisation;
    convention?: IConvention;

    modalRef: NgbModalRef;

    infosOrdonnance: InfosOrdonnance;

    adhesionWithCotisationAndConvention: IAdhesionWithCotisationAndConvention;

    prestationsChoisies: IPrestationChoisieOrdonnance[];
    prestationChoisie: IPrestationChoisieOrdonnance;

    medicamentsChoisies: IMedicamentChoisieOrdonnance[];
    medicamentChoisie: IMedicamentChoisieOrdonnance;
    infosBeneficiaireRechercheOrdonnance: InfosBeneficiaireRechercheOrdonnance = new InfosBeneficiaireRechercheOrdonnance();
    libelle: string;

    regimes: IdLibelleRegime[];

    choixRegime: string;
    modeFacturation: number;

    // Critères de recherche initiative de gratuité
    typePieceRecherche: string;
    pieceRecherche: string;
    nomRecherche: string;
    prenomRecherche: string;
    dateNaissanceRecherche: Moment;
    /*nomMereRecherche: string;
    prenomMereRecherche: string;
    prenomPereRecherche: string;
    cniMereRecherche: string;
    cniPereRecherche: string;*/

    client: IClient;

    constructor(
        private stateStorageService: StateStorageService,
        protected pathologieService: PathologieService,
        private modalService: NgbModal,
        protected jhiAlertService: JhiAlertService,
        protected ordonnanceService: OrdonnanceService,
        protected factureIndividuelService: FactureIndividuelService,
        protected activatedRoute: ActivatedRoute
    ) {}

    ngOnInit() {
        this.typePieceRecherche = '';
        this.pieceRecherche = '';
        this.nomRecherche = '';
        this.prenomRecherche = '';
        this.dateNaissanceRecherche = null;

        this.chargerRegimes();
        this.libelle = 'Saisir Nom';
        this.initialisation();
        this.codeAssureIna = '';
        this.assure = new PersonnePhysique();
        this.prestations = new Array();
        this.prestationsChoisies = new Array();
        this.pathologies = new Array();
        this.pathologiesChoisies = new Array();
        this.ordonnance = new Ordonnance();
        this.infosOrdonnance = new InfosOrdonnance();
        this.vider();
        this.isSaving = false;
        this.assureur = new IdLibelleStructure();
        this.assureur = {
            id: null,
            libelle: null
        };

        this.onChangeSearchAssureur();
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
        if (this.modeFacturation === 1 || this.modeFacturation === 3 || this.modeFacturation === 5) {
            if (
                this.infosBeneficiaireRechercheOrdonnance.idAssure === undefined ||
                this.infosBeneficiaireRechercheOrdonnance.idAssure === null
            ) {
                this.jhiAlertService.error("Vous devez dabord rechercher l'assuré ", null, null);
                return;
            }
        } else if (this.modeFacturation === 2) {
            if (this.client.personnePhysiqueId === undefined || this.client.personnePhysiqueId === null) {
                this.jhiAlertService.error("Vous devez dabord rechercher l'assuré ", null, null);
                return;
            }
        } else {
            this.jhiAlertService.error('Vous devez dabord choisir le régime.', null, null);
            return;
        }

        if (this.ordonnance.natureOrdonnance === 'PRESTATION') {
            if (this.prestationsChoisies.length > 0) {
                for (const pc of this.prestationsChoisies) {
                    if (pc.qte === null || !Number.isInteger(Number(pc.qte)) || pc.qte <= 0) {
                        this.jhiAlertService.error('Vous devez donner la quantité prescrite pour : ' + pc.prestation.libelle, null, null);
                        return;
                    }
                }
            } else {
                this.jhiAlertService.error('Vous devez au moins choisir une prestation.', null, null);
                return;
            }
        } else if (this.ordonnance.natureOrdonnance === 'MEDICAMENT') {
            if (this.medicamentsChoisies.length > 0) {
                for (const mc of this.medicamentsChoisies) {
                    if (mc.qte === null || !Number.isInteger(Number(mc.qte)) || mc.qte <= 0) {
                        this.jhiAlertService.error(
                            'Vous devez donner la quantité prescrite pour : ' + mc.medicament.nomCommercial,
                            null,
                            null
                        );
                        return;
                    }
                }
            } else {
                this.jhiAlertService.error('Vous devez au moins choisir un médicament.', null, null);
                return;
            }
        } else {
            this.jhiAlertService.error("Vous devez choisir la nature de l'ordonnance.", null, null);
            return;
        }

        this.isSaving = true;
        this.detailOrdonnanceMedics = new Array();
        this.detailOrdonnanceMedic = new DetailOrdonnanceMedic();
        this.detailOrdonnancePrestas = new Array();
        this.detailOrdonnancePresta = new DetailOrdonnancePresta();
        let nbreQte: number;
        nbreQte = 1;
        if (this.ordonnance.natureOrdonnance === 'PRESTATION') {
            for (const pc of this.prestationsChoisies) {
                this.detailOrdonnancePresta = new DetailOrdonnancePresta();
                this.detailOrdonnancePresta.montant = pc.montant;
                this.detailOrdonnancePresta.prestationId = pc.prestation.id;
                this.detailOrdonnancePresta.quantitePrescrite = Number(pc.qte);
                this.detailOrdonnancePrestas.push(this.detailOrdonnancePresta);
            }
        } else if (this.ordonnance.natureOrdonnance === 'MEDICAMENT') {
            for (const mc of this.medicamentsChoisies) {
                this.detailOrdonnanceMedic = new DetailOrdonnanceMedic();
                this.detailOrdonnanceMedic.montant = mc.montant;
                this.detailOrdonnanceMedic.medicamentId = mc.medicament.id;
                this.detailOrdonnanceMedic.quantitePrescrite = Number(mc.qte);
                this.detailOrdonnanceMedic.posologie = mc.posologie;
                this.detailOrdonnanceMedics.push(this.detailOrdonnanceMedic);
            }
        }

        /* this.ordonnance.assureurId = this.infosOrdonnance.structureAffiliationId;
        this.ordonnance.modeIdentification = this.infosOrdonnance.modeIdentification;
        this.ordonnance.nimeroPiece = this.infosOrdonnance.piece;
        this.ordonnance.personnePhysiqueId = this.infosOrdonnance.idAssure;
        this.ordonnance.typePiece = this.infosOrdonnance.typePiece;
        this.ordonnance.pointPrestationId = this.stateStorageService.getUserInfos().idStructure;
        this.ordonnance.prestataireId = this.stateStorageService.getUserInfos().idStructure; */

        if (this.modeFacturation === 1 || this.modeFacturation === 3 || this.modeFacturation === 5) {
            this.ordonnance.personnePhysiqueId = this.infosBeneficiaireRechercheOrdonnance.idAssure;
        } else if (this.modeFacturation === 2) {
            this.ordonnance.personnePhysiqueId = this.client.personnePhysiqueId;
        }

        this.ordonnanceAvecDetail.ordonnance = this.ordonnance;
        this.ordonnanceAvecDetail.prestations = this.detailOrdonnancePrestas;
        this.ordonnanceAvecDetail.medicaments = this.detailOrdonnanceMedics;
        this.ordonnanceAvecDetail.userInfos = this.stateStorageService.getUserInfos();
        this.ordonnanceAvecDetail.infosOrdonnance = this.infosOrdonnance;
        console.log('this.ordonnanceAvecDetail', this.ordonnanceAvecDetail);
        this.subscribeToSaveResponse(this.ordonnanceService.createOrdonnance(this.ordonnanceAvecDetail));
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<IOrdonnance>>) {
        result.subscribe(
            (res: HttpResponse<IOrdonnance>) => this.onSaveSuccess(),
            (res: HttpErrorResponse) => this.onSaveError(res.error.errorKey)
        );
    }

    protected onSaveSuccess() {
        this.isSaving = false;
        this.jhiAlertService.success('Ordonnance enregistrée avec succès.', null, null);
        this.previousState();
    }

    protected onSaveError(msg: string) {
        this.isSaving = false;
        this.jhiAlertService.error(msg, null, null);
    }

    protected onErrorSearchAssureur(errorMessage: string, errorTitre: string) {
        if (errorMessage === 'ADHERENT_DESACTIF') {
            this.jhiAlertService.error(errorTitre, null, null);
        } else if (errorMessage != null && errorMessage.indexOf('recherche')) {
            this.jhiAlertService.error('Assuré introuvable.', null, null);
        } else {
            this.jhiAlertService.error(errorMessage, null, null);
        }
    }

    protected onErrorAutocompletion(errorMessage: string) {
        if (this.ordonnance.natureOrdonnance === 'PRESTATION') {
            this.jhiAlertService.error('Prestation introuvable.', null, null);
        } else {
            this.jhiAlertService.error('Médicament introuvable.', null, null);
        }
    }

    trackDetailFactureIndivById(index: number, item: IDetailFactureIndiv) {
        return item.id;
    }

    vider() {
        this.initialisation();
        this.adhesion = new Adhesion();
        this.ordonnance = new Ordonnance();
        this.cotisation = new Cotisation();
        this.convention = new Convention();

        this.ordonnanceAvecDetail = new OrdonnanceAvecDetail();
        this.detailOrdonnanceMedics = new Array();
        this.detailOrdonnancePresta = new DetailFactureIndivPresta();

        this.initialiseAdherent();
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

    changerNatureOrdonnance() {
        this.prestationsChoisies = new Array();
        this.medicamentsChoisies = new Array();
        if (this.ordonnance.natureOrdonnance === 'PRESTATION') {
            this.libelle = 'Saisir Nom Prestation';
        } else if (this.ordonnance.natureOrdonnance === 'MEDICAMENT') {
            this.libelle = 'Saisir Nom Médicament';
        }
    }

    selectEvent(item) {
        if (this.ordonnance.natureOrdonnance === 'PRESTATION') {
            this.prestationChoisie = new PrestationChoisieOrdonnance();
            //Eviter les doublons
            for (const pc of this.prestationsChoisies) {
                if (pc.prestation.id === item.id) {
                    this.jhiAlertService.error('Prestation déjà choisie.', null, null);
                    return;
                }
            }
            this.prestationChoisie.prestation = item;
            this.prestationChoisie.montant = item.tarifMin;
            // this.jhiAlertService.info('==================>'+item.prix);
            this.prestationChoisie.qte = null;

            this.prestationsChoisies.push(this.prestationChoisie);
        } else if (this.ordonnance.natureOrdonnance === 'MEDICAMENT') {
            this.medicamentChoisie = new MedicamentChoisieOrdonnance();
            //Eviter les doublons
            for (const mco of this.medicamentsChoisies) {
                if (mco.medicament.id === item.id) {
                    this.jhiAlertService.error('Médicament déjà choisie.', null, null);
                    return;
                }
            }
            this.medicamentChoisie.medicament = item;
            this.medicamentChoisie.montant = item.prixPublic;
            this.medicamentChoisie.qte = null;
            this.medicamentsChoisies.push(this.medicamentChoisie);
        }
    }

    selectEventAssureur(item) {
        this.vider();
        this.assureur = item;
    }

    onChangeSearch(libelle: string) {
        if (libelle.length >= 2 && this.ordonnance.natureOrdonnance === 'PRESTATION') {
            this.ordonnanceService
                .queryPrestationsByLibelle(libelle)
                .pipe(
                    filter((mayBeOk: HttpResponse<IPrestation[]>) => mayBeOk.ok),
                    map((response: HttpResponse<IPrestation[]>) => response.body)
                )
                .subscribe(
                    (res: IPrestation[]) => {
                        this.prestations = res;
                        if (this.prestations !== null) {
                            this.prestations.sort((a, b) => a.libelle.localeCompare(b.libelle));
                        }
                    },
                    (res: HttpErrorResponse) => this.onErrorAutocompletion(res.message)
                );
        } else if (libelle.length >= 2 && this.ordonnance.natureOrdonnance === 'MEDICAMENT') {
            // console.log('this.ordonnance.natureOrdonnance', this.ordonnance.natureOrdonnance);
            this.ordonnanceService
                .queryMedicamentsByLibelle(libelle)
                .pipe(
                    filter((mayBeOk: HttpResponse<IMedicament[]>) => mayBeOk.ok),
                    map((response: HttpResponse<IMedicament[]>) => response.body)
                )
                .subscribe(
                    (res: IMedicament[]) => {
                        this.medicaments = res;
                        if (this.medicaments !== null) {
                            this.medicaments.sort((a, b) => a.nomCommercial.localeCompare(b.nomCommercial));
                        }
                    },
                    (res: HttpErrorResponse) => this.onErrorAutocompletion(res.message)
                );
        }
    }

    onChangeSearchAssureur() {
        this.vider();
        // if (libelle.length >= 2) {
        this.factureIndividuelService
            .queryAssureur(this.stateStorageService.getUserInfos().idStructure)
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
                (res: HttpErrorResponse) => this.onErrorSearchAssureur(res.message, null)
            );
        // }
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

    /* enleverMedicament(mco: IMedicamentChoisieOrdonnance) {
        for (let i = 0; i < this.medicamentsChoisies.length; i++) {
            if (mco.medicament.id === this.medicamentsChoisies[i].medicament.id) {
                this.medicamentsChoisies.splice(i, 1);
                break;
            }
        }
    } */

    enleverMedicament(mco: IMedicamentChoisieOrdonnance) {
        let medicamentsRestantes = new Array();
        for (let i = 0; i < this.medicamentsChoisies.length; i++) {
            if (mco.medicament.id === this.medicamentsChoisies[i].medicament.id) {
                this.medicamentsChoisies.splice(i, 1);
                break;
            }
        }
        for (let i = 0; i < this.medicamentsChoisies.length; i++) {
            medicamentsRestantes.push(this.medicamentsChoisies[i]);
        }
        this.medicamentsChoisies = new Array();
        for (let i = 0; i < medicamentsRestantes.length; i++) {
            let presta: IMedicamentChoisieOrdonnance;
            presta = {
                montant: medicamentsRestantes[i].montant,
                medicament: medicamentsRestantes[i].medicament,
                qte: medicamentsRestantes[i].qte,
                posologie: medicamentsRestantes[i].posologie
            };
            this.medicamentsChoisies.push(presta);
        }
    }

    /* enleverPrestation(pco: IPrestationChoisieOrdonnance) {
        for (let i = 0; i < this.prestationsChoisies.length; i++) {
            if (pco.prestation.id === this.prestationsChoisies[i].prestation.id) {
                this.prestationsChoisies.splice(i, 1);
                break;
            }
        }
    } */
    enleverPrestation(p: IPrestationChoisieOrdonnance) {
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
        this.prestationsChoisies = new Array();
        for (let i = 0; i < prestationsRestantes.length; i++) {
            let presta: IPrestationChoisieOrdonnance;
            presta = {
                montant: prestationsRestantes[i].montant,
                prestation: prestationsRestantes[i].prestation,
                qte: prestationsRestantes[i].qte
            };
            this.prestationsChoisies.push(presta);
        }
    }

    rechercheAssure() {
        this.vider();
        if (this.codeAssureIna !== null && this.codeAssureIna.trim() !== '' && this.assureur != null && this.assureur.id != null) {
            if (this.choixRegime === 'MUTUELLE') {
                this.factureIndividuelService
                    .findAdhesionByCodeAssure(
                        this.stateStorageService.getUserInfos().idStructure,
                        this.codeAssureIna.trim(),
                        this.assureur.id
                    )
                    .pipe(
                        filter((mayBeOk: HttpResponse<InfosBeneficiaireRechercheOrdonnance>) => mayBeOk.ok),
                        map((response: HttpResponse<InfosBeneficiaireRechercheOrdonnance>) => response.body)
                    )
                    .subscribe(
                        (res: InfosBeneficiaireRechercheOrdonnance) => {
                            if (res !== null) {
                                this.infosBeneficiaireRechercheOrdonnance = res;
                            }
                            if (
                                this.infosBeneficiaireRechercheOrdonnance === null ||
                                this.infosBeneficiaireRechercheOrdonnance === null ||
                                this.infosBeneficiaireRechercheOrdonnance.idAssure === undefined ||
                                this.infosBeneficiaireRechercheOrdonnance.idAssure === null
                            ) {
                                this.jhiAlertService.error('Assuré introuvable.', null, null);
                            }
                        },
                        (res: any) => this.onError(res.error.message)
                    );
            } else if (this.choixRegime === 'AUDAM') {
                if (this.choixRegime === 'AUDAM') {
                    this.factureIndividuelService
                        .findBeneficiaireByCodeAssure(
                            // this.stateStorageService.getUserInfos().idStructure,
                            this.codeAssureIna.trim(),
                            this.assureur.id,
                            this.stateStorageService.getUserInfos().idStructure
                        )
                        .pipe(
                            filter((mayBeOk: HttpResponse<InfosBeneficiaireRechercheOrdonnance>) => mayBeOk.ok),
                            map((response: HttpResponse<InfosBeneficiaireRechercheOrdonnance>) => response.body)
                        )
                        .subscribe(
                            (res: InfosBeneficiaireRechercheOrdonnance) => {
                                if (res !== null) {
                                    this.infosBeneficiaireRechercheOrdonnance = res;
                                }
                                //console.log(" this.infosBeneficiaireRechercheOrdonnance", this.infosBeneficiaireRechercheOrdonnance.idAssure)
                                if (
                                    this.infosBeneficiaireRechercheOrdonnance === null ||
                                    this.infosBeneficiaireRechercheOrdonnance === null ||
                                    this.infosBeneficiaireRechercheOrdonnance.idAssure === undefined ||
                                    this.infosBeneficiaireRechercheOrdonnance.idAssure === null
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
                        this.codeAssureIna.trim(),
                        this.assureur.id
                    )
                    .pipe(
                        filter((mayBeOk: HttpResponse<InfosBeneficiaireRechercheOrdonnance>) => mayBeOk.ok),
                        map((response: HttpResponse<InfosBeneficiaireRechercheOrdonnance>) => response.body)
                    )
                    .subscribe(
                        (res: InfosBeneficiaireRechercheOrdonnance) => {
                            if (res !== null) {
                                this.infosBeneficiaireRechercheOrdonnance = res;
                            }
                            if (
                                this.infosBeneficiaireRechercheOrdonnance === null ||
                                this.infosBeneficiaireRechercheOrdonnance === null ||
                                this.infosBeneficiaireRechercheOrdonnance.idAssure === undefined ||
                                this.infosBeneficiaireRechercheOrdonnance.idAssure === null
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
                        this.codeAssureIna.trim(),
                        this.assureur.id
                    )
                    .pipe(
                        filter((mayBeOk: HttpResponse<InfosBeneficiaireRechercheOrdonnance>) => mayBeOk.ok),
                        map((response: HttpResponse<InfosBeneficiaireRechercheOrdonnance>) => response.body)
                    )
                    .subscribe(
                        (res: InfosBeneficiaireRechercheOrdonnance) => {
                            if (res !== null) {
                                this.infosBeneficiaireRechercheOrdonnance = res;
                            }
                            if (
                                this.infosBeneficiaireRechercheOrdonnance === null ||
                                this.infosBeneficiaireRechercheOrdonnance === null ||
                                this.infosBeneficiaireRechercheOrdonnance.idAssure === undefined ||
                                this.infosBeneficiaireRechercheOrdonnance.idAssure === null
                            ) {
                                this.jhiAlertService.error('Assuré introuvable.', null, null);
                            }
                        },
                        (res: any) => this.onError(res.error.message)
                    );
            }
        } else {
            if (this.codeAssureIna === null || this.codeAssureIna === '') {
                this.jhiAlertService.error("Vous devez donner le code de l'assuré.", null, null);
            } else if (this.assureur === null || this.assureur.id === null) {
                this.jhiAlertService.error('Vous devez choisir un assureur.', null, null);
            }
        }
    }

    /*rechercheAssure() {
        this.vider();
        if (this.codeAssureIna !== null && this.codeAssureIna.trim() !== '' && this.assureur != null && this.assureur.id != null) {
            this.ordonnanceService
                .findBeneficiaireByCodeAssureIna(this.codeAssureIna.trim(), this.assureur.id, this.stateStorageService.getUserInfos().idStructure)
               
                .pipe(
                    filter((mayBeOk: HttpResponse<InfosBeneficiaireRechercheOrdonnance>) => mayBeOk.ok),
                    map((response: HttpResponse<InfosBeneficiaireRechercheOrdonnance>) => response.body)
                )
                .subscribe(
                    (res: IAdhesion) => (this.adherent = res),
                    (res: any) =>
                        this.onError(
                            res.error.errorKey !== undefined ? res.error.errorKey : null,
                            res.error.errorKey !== undefined ? res.error.title : null
                        )
                );
        } else {
            if (this.codeAssureIna === null || this.codeAssureIna === '') {
                this.jhiAlertService.error("Vous devez dabord renseigner le code de l'assuré ou l'INA ou le CNI.", null, null);
            } else if (this.assureur === null || this.assureur.id === null) {
                this.jhiAlertService.error('Vous devez choisir un assureur.', null, null);
            }
        }
    }*/

    changeAssureur() {
        this.vider();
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
                    if (this.regimes != null) {
                        this.regimes.sort((a, b) => a.libelle.localeCompare(b.libelle));
                    }
                },
                (res: any) => this.onErrorRecherche(res.error.errorKey !== undefined ? res.error.errorKey : null)
            );
    }

    protected onErrorRecherche(errorMessage: string) {
        if (errorMessage === 'ERREUR_LISTE_ASSUREURS') {
            this.jhiAlertService.success('Une erreur est survenue lors de la récupération de la liste des assureurs.', null, null);
        } else {
            this.jhiAlertService.error(errorMessage, null, null);
        }
    }

    choixRegimeModeFacturation() {
        console.log('this.choixRegime', this.choixRegime);
        switch (this.choixRegime) {
            case 'MUTUELLE':
                this.modeFacturation = 1;
                this.onChangeSearchAssureurRegime('MUTUELLE');
                break;

            case 'INITIATIVE_GRATUITE_CSU':
                this.modeFacturation = 2;
                break;

            case 'AUDAM':
                this.modeFacturation = 5;
                break;

            case 'SOLDE':
                this.modeFacturation = 3;
                this.onChangeSearchAssureurSolde('SOLDE');
                break;

            default:
                this.modeFacturation = 0;
                break;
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

    rechercheClient() {
        this.vider();
        if (this.typePieceRecherche !== null && this.pieceRecherche !== null && this.pieceRecherche.trim() !== '') {
            this.initClient();
            this.factureIndividuelService.queryClientByTypePiecePiece(this.typePieceRecherche, this.pieceRecherche).subscribe(
                (res: HttpResponse<IClient>) => {
                    if (res !== null) {
                        this.client = res.body;
                        //this.client.dateNaissance = moment(this.client.dateNaissance).utc();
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

    protected onErrorRechercheTypePiecePiece(errorMessage: string) {
        if (errorMessage === 'CLIENT_INTROUVABLE') {
            this.jhiAlertService.success('Client Introuvable', null, null);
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

    changeTypePiece() {
        this.initClient();
        //this.typePieceRecherche = '';
        //this.pieceRecherche = '';
        this.nomRecherche = '';
        this.prenomRecherche = '';
        this.dateNaissanceRecherche = null;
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
                .queryClientByCriteres(this.nomRecherche.trim(), this.prenomRecherche.trim(), this.dateNaissanceRecherche)
                .subscribe(
                    (res: HttpResponse<IClient>) => {
                        if (res !== null) {
                            this.client = res.body;
                            //this.client.dateNaissance = moment(this.client.dateNaissance).utc();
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
            }
        }
    }
}
