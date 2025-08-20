import { Component, OnInit } from '@angular/core';
import { OrdonnanceService } from '.';
import { StateStorageService } from 'app/core';
import { IInfosOrdonnanceTraitement, InfosOrdonnanceTraitement, EtatOrdonnance } from 'app/shared/model/infos-ordonnance-traitement';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { JhiAlertService } from 'ng-jhipster';
import { IInfosAdhesionsCotisation, InfosAdhesionsCotisation } from 'app/shared/model/infos-adhesions-cotisation';
import { DetailOrdonnance } from 'app/shared/model/detail-ordonnance.model';
import { Observable } from 'rxjs';
import { DetailOrdonnanceMedic } from 'app/shared/model/detail-ordonnance-medic.model';
import { ActivatedRoute } from '@angular/router';
import { IFactureIndividuel, FactureIndividuel } from 'app/shared/model/facture-individuel.model';
import { TraitementOrdonnance, ITraitementOrdonnance } from 'app/shared/model/traitement-ordonnance.model';
import { InfosOrdonnanceTraitementResolve } from './ordonnance.route';
import { IMedicament } from 'app/shared/model/medicament.model';
import { ITableValeur } from 'app/shared/model/table-valeur.model';
import { IPrestation } from 'app/shared/model/prestation.model';

@Component({
    selector: 'jhi-ordonnance-traitement',
    templateUrl: './ordonnance-traitement.component.html',
    styles: []
})
export class OrdonnanceTraitementComponent implements OnInit {
    numeroOrdonnance: string;
    infosOrdonnance: IInfosOrdonnanceTraitement;
    v_adhesion: IInfosAdhesionsCotisation;
    montant_total_beneficiaire: number;
    montant_total_assureur: number;
    montant_total: number;
    isSaving: boolean;
    allMedicaments: IMedicament[];
    allPrestations: IPrestation[];
    tauxOfficine: ITableValeur;
    factureIndividuel: IFactureIndividuel;

    constructor(
        protected ordonnanceService: OrdonnanceService,
        protected stateStorageService: StateStorageService,
        protected jhiAlertService: JhiAlertService,
        protected activatedRoute: ActivatedRoute
    ) {}

    ngOnInit() {
        this.initialisation();
        this.getTauxPharmacie();
        this.getMedicaments();
        this.getAllPrestations();
        /*this.activatedRoute.data.subscribe(({ infosOrdonnance }) => {
            console.log('infosOrdonnance', infosOrdonnance);
            if (infosOrdonnance != null) {
                this.infosOrdonnance = infosOrdonnance;
                if (this.infosOrdonnance.numeroOrdonnance != null) {
                    this.numeroOrdonnance = this.infosOrdonnance.numeroOrdonnance;
                   if (this.infosOrdonnance.adhesions.length > 0) {
                        this.v_adhesion = this.infosOrdonnance.adhesions[0];
                        this.changementDonneesCouverture(this.v_adhesion);
                        // this.changeMontant();
                        if (this.infosOrdonnance.etatOrdonnance != EtatOrdonnance.TRAITE) {
                            this.isSaving = true;
                        }
                    } else {
                        this.jhiAlertService.error(
                            "Il n'ya pas de couverture valide pour " + this.infosOrdonnance.prenom + ' ' + this.infosOrdonnance.nom
                        );
                    }
                } else {
                    console.log('numeroOrdonnance == undefined ');
                }
            }
        });*/
    }
    initialisation() {
        this.infosOrdonnance = new InfosOrdonnanceTraitement();
        this.v_adhesion = new InfosAdhesionsCotisation();
        this.montant_total_beneficiaire = 0;
        this.montant_total_assureur = 0;
        this.montant_total = 0;
        this.isSaving = false;
        this.factureIndividuel = new FactureIndividuel();
    }

    getTauxPharmacie() {
        this.ordonnanceService.findTaux().subscribe(
            (res: any) => {
                if (res.body) {
                    this.tauxOfficine = res.body;
                    console.error('type tauxOfficine', this.tauxOfficine);
                }
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );
    }

    getMedicaments() {
        this.ordonnanceService.getAllMedicament().subscribe(
            (res: HttpResponse<IMedicament[]>) => {
                this.allMedicaments = res.body;
                console.log('allMedicaments', this.allMedicaments);
            },
            (res: any) => this.onErrorRecherche(res.error.errorKey !== undefined ? res.error.errorKey : null)
        );
    }

    getAllPrestations() {
        this.ordonnanceService.getAllPrestations().subscribe(
            (res: HttpResponse<IPrestation[]>) => {
                this.allPrestations = res.body;
                console.log('allPrestations', this.allPrestations);
            },
            (res: any) => this.onErrorRecherche(res.error.errorKey !== undefined ? res.error.errorKey : null)
        );
    }

    showOrdonnance() {
        this.initialisation();
        this.ordonnanceService.findByNumeroOrdonnance(this.numeroOrdonnance, this.stateStorageService.getUserInfos().idStructure).subscribe(
            (res: HttpResponse<IInfosOrdonnanceTraitement>) => {
                console.log('numeroOrdonnance', res.body);
                if (res.body) {
                    this.infosOrdonnance = res.body;
                    if (this.infosOrdonnance.numeroOrdonnance != null) {
                        //console.log("testttttthhh",this.infosOrdonnance.adhesions.length)
                        if (this.infosOrdonnance.adhesions.length > 0) {
                            console.log('testttttthhh');
                            this.v_adhesion = this.infosOrdonnance.adhesions[0];

                            this.changementDonneesCouverture(this.v_adhesion);
                            // this.changeMontant();
                            if (this.infosOrdonnance.etatOrdonnance != EtatOrdonnance.TRAITE) {
                                this.isSaving = true;
                            }
                        } else {
                            this.jhiAlertService.error(
                                "Il n'ya pas de couverture valide pour " + this.infosOrdonnance.prenom + ' ' + this.infosOrdonnance.nom
                            );
                            //this.infosOrdonnance = null;
                        }
                    } else {
                        console.log('numeroOrdonnance == undefined ');
                    }
                }
            },
            (res: any) => this.onErrorRecherche(res.error.errorKey !== undefined ? res.error.errorKey : null)
        );
    }

    changeAdhesion() {
        this.changeMontant();
    }

    changementPrixUnitaire() {
        if (this.infosOrdonnance.natureOrdonnance == 'MEDICAMENT') {
            for (const detailOrd of this.infosOrdonnance.doms) {
                detailOrd.tiersPayant = (detailOrd.montant * detailOrd.tauxCouverture) / 100;
                detailOrd.ticketModerateur = detailOrd.montant - detailOrd.tiersPayant;
            }
        } else if (this.infosOrdonnance.natureOrdonnance == 'PRESTATION') {
            for (const detailPres of this.infosOrdonnance.dops) {
                detailPres.tiersPayant = (detailPres.montant * detailPres.tauxCouverture) / 100;
                detailPres.ticketModerateur = detailPres.montant - detailPres.tiersPayant;
            }
        }
        this.changeMontant();
    }

    changementDonneesCouverture(p_adhesion: IInfosAdhesionsCotisation) {
        console.log('p_adhesion', p_adhesion);
        let taux: number;
        taux = Number(this.tauxOfficine.libelle);
        if (this.infosOrdonnance.natureOrdonnance == 'MEDICAMENT') {
            // if (p_adhesion.soms.length > 0) {
            //Si servicesOffertMedics
            let qteFournie: number;
            let qtePrescrite: number;

            for (const detailOrd of this.infosOrdonnance.doms) {
                //Parcours liste medics
                qteFournie = 0;
                if (detailOrd.quantiteFournie != null) {
                    qteFournie = detailOrd.quantiteFournie;
                }
                qtePrescrite = detailOrd.quantitePrescrite;
                detailOrd.quantiteRestante = qtePrescrite - qteFournie;
                detailOrd.quantiteFournie = null;
                detailOrd.tauxCouverture = 0;
                detailOrd.tiersPayant = (detailOrd.montant * detailOrd.tauxCouverture) / 100;
                detailOrd.ticketModerateur = detailOrd.montant - detailOrd.tiersPayant;
                console.error('type tauxOfficine', this.tauxOfficine);

                for (const serviceMedics of this.allMedicaments) {
                    //Parcours liste serviceMedics
                    if (detailOrd.medicamentId === serviceMedics.id) {
                        detailOrd.tauxCouverture = taux;
                        detailOrd.tiersPayant = (detailOrd.montant * detailOrd.tauxCouverture) / 100;
                        detailOrd.ticketModerateur = detailOrd.montant - detailOrd.tiersPayant;
                        break;
                    }
                }

                /*for (const serviceMedics of p_adhesion.soms) {
                    //Parcours liste serviceMedics
                    if (detailOrd.medicamentId === serviceMedics.medicament.id) {
                        // Medicament trouvé
                        for (const paquetServices of p_adhesion.pstbsDTO) {
                            //Parcours paquetServices
                            if (paquetServices.serviceId === serviceMedics.serviceOffert.id) {
                                // PaquetServices trouvé
                                detailOrd.tauxCouverture = paquetServices.tauxCouverture;
                                detailOrd.tiersPayant = (detailOrd.montant * detailOrd.tauxCouverture) / 100;
                                detailOrd.ticketModerateur = detailOrd.montant - detailOrd.tiersPayant;
                                break;
                            }
                        }
                    }
                }*/
            }
            // }
        } else if (this.infosOrdonnance.natureOrdonnance == 'PRESTATION') {
            // if (p_adhesion.sops.length > 0) {
            //Si servicesOffertPrestas
            let qteFournie: number;
            let qtePrescrite: number;
            for (const detailOrd of this.infosOrdonnance.dops) {
                //Parcours liste prestas
                qteFournie = 0;
                if (detailOrd.quantiteFournie != null) {
                    qteFournie = detailOrd.quantiteFournie;
                }
                qtePrescrite = detailOrd.quantitePrescrite;
                detailOrd.quantiteRestante = qtePrescrite - qteFournie;
                detailOrd.quantiteFournie = null;
                detailOrd.tauxCouverture = 0;
                detailOrd.tiersPayant = (detailOrd.montant * detailOrd.tauxCouverture) / 100;
                detailOrd.ticketModerateur = detailOrd.montant - detailOrd.tiersPayant;

                for (const servicePrestas of this.allPrestations) {
                    //Parcours liste serviceMedics
                    if (detailOrd.prestationId === servicePrestas.id) {
                        detailOrd.tauxCouverture = taux;
                        detailOrd.tiersPayant = (detailOrd.montant * detailOrd.tauxCouverture) / 100;
                        detailOrd.ticketModerateur = detailOrd.montant - detailOrd.tiersPayant;
                        break;
                    }
                }

                /*for (const servicePrestas of p_adhesion.sops) {
                    //Parcours liste servicePrestas
                    if (detailOrd.prestationId === servicePrestas.prestation.id) {
                        // Prestation trouvée
                        for (const paquetServices of p_adhesion.pstbsDTO) {
                            //Parcours paquetServices
                            if (paquetServices.serviceId === servicePrestas.serviceOffert.id) {
                                // PaquetServices trouvé
                                detailOrd.tauxCouverture = paquetServices.tauxCouverture;
                                detailOrd.tiersPayant = (detailOrd.montant * detailOrd.tauxCouverture) / 100;
                                detailOrd.ticketModerateur = detailOrd.montant - detailOrd.tiersPayant;
                                break;
                            }
                        }
                    }
                }*/
            }
            // }
        }
    }

    changeMontant() {
        // this.changementDonneesCouverture(this.v_adhesion);

        /* this.calculMontantTotalBeneficiaire();

        this.calculMontantTotalAssureur();

        this.calculMontantTotal(); */

        this.montant_total = 0;
        this.montant_total_beneficiaire = 0;
        this.montant_total_assureur = 0;
        if (this.infosOrdonnance.natureOrdonnance == 'MEDICAMENT') {
            if (this.infosOrdonnance.doms.length > 0) {
                for (const detailOrd of this.infosOrdonnance.doms) {
                    if (detailOrd.quantiteFournie !== null && detailOrd.quantiteFournie > 0) {
                        this.montant_total += detailOrd.montant * detailOrd.quantiteFournie;
                        this.montant_total_beneficiaire += detailOrd.ticketModerateur * detailOrd.quantiteFournie;
                        this.montant_total_assureur += detailOrd.tiersPayant * detailOrd.quantiteFournie;

                        //detailOrd.quantiteRestante = detailOrd.quantitePrescrite - detailOrd.quantiteFournie;
                    }
                }
            }
        } else if (this.infosOrdonnance.natureOrdonnance == 'PRESTATION') {
            if (this.infosOrdonnance.dops.length > 0) {
                for (const detailPres of this.infosOrdonnance.dops) {
                    if (detailPres.quantiteFournie !== null && detailPres.quantiteFournie > 0) {
                        this.montant_total += detailPres.montant * detailPres.quantiteFournie;
                        this.montant_total_beneficiaire += detailPres.ticketModerateur * detailPres.quantiteFournie;
                        this.montant_total_assureur += detailPres.tiersPayant * detailPres.quantiteFournie;

                        //detailPres.quantiteRestante = detailPres.quantitePrescrite - detailPres.quantiteFournie;
                    }
                }
            }
        }
    }

    calculMontantTotal() {
        this.montant_total = 0;

        if (this.infosOrdonnance.natureOrdonnance == 'MEDICAMENT') {
            if (this.infosOrdonnance.doms.length > 0) {
                for (const detailOrd of this.infosOrdonnance.doms) {
                    this.montant_total += detailOrd.montant;
                }
            }
        } else {
            if (this.infosOrdonnance.dops.length > 0) {
                for (const detailPres of this.infosOrdonnance.dops) {
                    this.montant_total += detailPres.montant;
                }
            }
        }
    }

    calculMontantTotalBeneficiaire() {
        this.montant_total_beneficiaire = 0;

        if (this.infosOrdonnance.natureOrdonnance == 'MEDICAMENT') {
            if (this.infosOrdonnance.doms.length > 0) {
                for (const detailOrd of this.infosOrdonnance.doms) {
                    this.montant_total_beneficiaire += detailOrd.ticketModerateur;
                }
            }
        } else {
            if (this.infosOrdonnance.dops.length > 0) {
                for (const detailPres of this.infosOrdonnance.dops) {
                    this.montant_total_beneficiaire += detailPres.ticketModerateur;
                }
            }
        }
    }

    calculMontantTotalAssureur() {
        this.montant_total_assureur = 0;

        if (this.infosOrdonnance.natureOrdonnance == 'MEDICAMENT') {
            if (this.infosOrdonnance.doms.length > 0) {
                for (const detailOrd of this.infosOrdonnance.doms) {
                    this.montant_total_assureur += detailOrd.tiersPayant;
                }
            }
        } else {
            if (this.infosOrdonnance.dops.length > 0) {
                for (const detailPres of this.infosOrdonnance.dops) {
                    this.montant_total_assureur += detailPres.tiersPayant;
                }
            }
        }
    }

    verifQuantite(detailOrdonnance: DetailOrdonnanceMedic) {
        if (detailOrdonnance.quantiteFournie > detailOrdonnance.quantiteRestante) {
            detailOrdonnance.quantiteFournie = null;
            this.jhiAlertService.error('La quantité Fournie ne doit pas dépassée la quantité restante');
        }
        this.changeMontant();
    }

    save() {
        // console.log("iciccccccccccccccccccccccc")
        console.log('this.infosOrdonnance.dateNaissance ', this.infosOrdonnance.dateNaissance);
        console.log('this.infosOrdonnance.dateDelivrance ', this.infosOrdonnance.dateDelivrance);
        console.log('this.infosOrdonnance111 ', this.infosOrdonnance);
        console.log('this.v_adhesion111 ', this.v_adhesion);
        this.factureIndividuel.assureurId = this.v_adhesion.structureAffiliationId;
        this.factureIndividuel.nimeroPiece = this.infosOrdonnance.piece;
        this.factureIndividuel.personnePhysiqueId = this.v_adhesion.idAssure;
        this.factureIndividuel.typePiece = this.infosOrdonnance.typePiece;
        this.factureIndividuel.pointPrestationId = this.stateStorageService.getUserInfos().idStructure;
        this.factureIndividuel.prestataireId = this.stateStorageService.getUserInfos().idStructure;
        this.factureIndividuel.montant = this.montant_total;
        this.factureIndividuel.ticketModerateur = this.montant_total_beneficiaire;
        this.factureIndividuel.tiersPayant = this.montant_total_assureur;
        this.factureIndividuel.typeBeneficiaireId = this.v_adhesion.typeBeneficiaireId;
        this.infosOrdonnance.factureIndividuel = this.factureIndividuel;
        this.infosOrdonnance.userInfos = this.stateStorageService.getUserInfos();
        this.infosOrdonnance.montantTotal = this.montant_total;
        this.infosOrdonnance.adhesion = this.v_adhesion;
        let traitementsOrdonnance = new Array();
        let traitementOrdonnance = new TraitementOrdonnance();
        let nbreVente: number;
        nbreVente = 0;
        if (this.infosOrdonnance.natureOrdonnance == 'MEDICAMENT') {
            if (this.infosOrdonnance.doms.length > 0) {
                for (const detailOrd of this.infosOrdonnance.doms) {
                    if (detailOrd.quantiteFournie != null && detailOrd.quantiteFournie > 0) {
                        nbreVente++;
                        traitementOrdonnance.libelle = detailOrd.medicament.nomCommercial;
                        traitementOrdonnance.prestationMedicamentId = detailOrd.medicament.id;
                        traitementOrdonnance.quantiteFournie = detailOrd.quantiteFournie;
                        traitementOrdonnance.tauxCouverture = detailOrd.tauxCouverture;
                        traitementOrdonnance.prix = detailOrd.montant;
                        traitementOrdonnance.ticketModerateur = detailOrd.ticketModerateur;
                        traitementOrdonnance.tiersPayant = detailOrd.tiersPayant;
                        traitementOrdonnance.montant = detailOrd.ticketModerateur + detailOrd.tiersPayant;
                        traitementsOrdonnance.push(traitementOrdonnance);
                    }
                }
            }
        } else {
            if (this.infosOrdonnance.dops.length > 0) {
                for (const detailPres of this.infosOrdonnance.dops) {
                    if (detailPres.quantiteFournie != null && detailPres.quantiteFournie > 0) {
                        nbreVente++;
                        traitementOrdonnance.libelle = detailPres.prestation.libelle;
                        traitementOrdonnance.prestationMedicamentId = detailPres.prestation.id;
                        traitementOrdonnance.quantiteFournie = detailPres.quantiteFournie;
                        traitementOrdonnance.tauxCouverture = detailPres.tauxCouverture;
                        traitementOrdonnance.prix = detailPres.montant;
                        traitementOrdonnance.ticketModerateur = detailPres.ticketModerateur;
                        traitementOrdonnance.tiersPayant = detailPres.tiersPayant;
                        traitementOrdonnance.montant = detailPres.ticketModerateur + detailPres.tiersPayant;
                        traitementsOrdonnance.push(traitementOrdonnance);
                    }
                }
            }
        }
        if (nbreVente === 0) {
            if (this.infosOrdonnance.natureOrdonnance == 'MEDICAMENT') {
                this.jhiAlertService.error('Vous devez au moins fournir une quantité pour un médicament.', null, null);
            } else {
                this.jhiAlertService.error('Vous devez au moins fournir une quantité pour une prestation.', null, null);
            }
            return;
        }
        this.isSaving = true;
        console.log('infosOrdonnance222222222', this.infosOrdonnance);
        this.subscribeToSaveResponse(this.ordonnanceService.updateOrdonnance(this.infosOrdonnance));
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<IInfosOrdonnanceTraitement>>) {
        result.subscribe(
            (res: HttpResponse<IInfosOrdonnanceTraitement>) => this.onSaveSuccess(),
            (res: any) => this.onSaveError(res.error.errorKey !== undefined ? res.error.errorKey : null)
        );
    }

    protected onSaveSuccess() {
        this.isSaving = false;
        this.jhiAlertService.success('Ordonnance traitée avec succès.', null, null);
        this.previousState();
    }

    protected onSaveError(errorMessage: string) {
        this.isSaving = false;
        if (errorMessage === 'ORDONNANCE_TRAITEE') {
            this.jhiAlertService.error('Cette ordonnance est déjà traitée.', null, null);
        } else if (errorMessage === 'ORDONNANCE_INCOHERENCE') {
            this.jhiAlertService.error('Incohérence dans la saisie des données.', null, null);
        } else if (errorMessage === 'MEDICAMENT_QUANTITE_FOURNIE') {
            this.jhiAlertService.error('Vous devez au moins fournir une quantité pour un médicament.', null, null);
        } else if (errorMessage === 'PRESTATION_QUANTITE_FOURNIE') {
            this.jhiAlertService.error('Vous devez au moins fournir une quantité pour une prestation.', null, null);
        } else if (errorMessage === 'PRESTATAIRE_INTROUVABLE') {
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
        this.jhiAlertService.error(errorMessage, null, null);
    }

    protected onErrorRecherche(errorMessage: string) {
        if (errorMessage === 'ORDONNANCE_NOT_FOUND') {
            this.jhiAlertService.error("Aucune ordonnance n'a été trouvée avec ce numéro.", null, null);
        } else if (errorMessage === 'ORDONNANCE_TRAITEE') {
            this.jhiAlertService.error('Cette ordonnance est déjà traitée.', null, null);
        } else if (errorMessage === 'ORDONNANCE_INCOHERENCE') {
            this.jhiAlertService.error('Incohérence dans la saisie des données.', null, null);
        } else {
            this.jhiAlertService.error(errorMessage, null, null);
        }
    }

    previousState() {
        window.history.back();
    }
}
