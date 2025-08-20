import { Component, OnInit } from '@angular/core';
import { DashbordService } from './dashbord.service';
import { StateStorageService } from 'app/core';
import { IPrestataire } from 'app/shared/model/prestataire.model';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { JhiAlertService } from 'ng-jhipster';
import { IFactureIndividuel } from 'app/shared/model/facture-individuel.model';
import { IFactureGlobale } from 'app/shared/model/facture-globale.model';
import { FactureIndividuelService } from 'app/entities/facture-individuel/facture-individuel.service';
import { IdLibelleRegime } from 'app/shared/model/id-libelle-regime';
import { filter, map } from 'rxjs/operators';
import { IdLibelleStructure } from 'app/shared/model/id-libelle-structure';
import { IdLibelleTypeBeneficiaire, IIdLibelleTypeBeneficiaire } from 'app/shared/dto/id-libelle-type_beneficiaire';

import { NgbDateParserFormatter, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { NgbDateFRParserFormatter } from 'app/shared/util/dateformat';
import { NgbDateFRParserFormatterMonth } from 'app/shared/util/dateformatmonth';
import { IInfosDashboard, InfosDashboard } from 'app/shared/dto/infos-dashboard';

@Component({
    selector: 'jhi-dashbord',
    templateUrl: './dashbordmcd.component.html',
    styleUrls: ['dashbord.scss'],
    providers: [{ provide: NgbDateParserFormatter, useClass: NgbDateFRParserFormatterMonth }]
})
export class DashbordMCDComponent implements OnInit {
    infosDashboard: IInfosDashboard;
    mois: '';
    trancheAge: any;
    typeGratuite: any;

    prestataire: IPrestataire;
    prestataireId;
    totalPatient;
    factureIndivs: IFactureIndividuel[];
    allFactureGlobales: IFactureGlobale[];
    nbreFacture: number;
    montantTotalFacture: number;
    moyenFactures: any;
    moyenFacturePatien: any;
    factureGlobales: IFactureGlobale[];
    monyenFac: number;

    factureEnvoye: any;
    factureTraitee: any;
    factureReglee: any;

    regimes: IdLibelleRegime[];
    regime: IdLibelleRegime;

    assureurs: IdLibelleStructure[];
    assureur: IdLibelleStructure;

    typeBeneficiaires: IIdLibelleTypeBeneficiaire[];
    typeBeneficiaire: IIdLibelleTypeBeneficiaire;
    codeDistrict: string = '';

    constructor(
        protected factureIndividuelService: FactureIndividuelService,
        protected jhiAlertService: JhiAlertService,
        protected dashbordService: DashbordService,
        protected stateStorageService: StateStorageService
    ) {}

    ngOnInit() {
        this.infosDashboard = new InfosDashboard();
        this.codeDistrict = this.stateStorageService.getUserInfos().codeStructure;
        this.montantTotalFacture = 0;
        this.moyenFactures = 0;
        this.moyenFacturePatien = 0;
        this.totalPatient = 0;
        this.loadFactureGlobaleByCodeDistrictFiltre(this.codeDistrict);
        this.loadTypeBeneficiaireInitiative();

        // this.chargerRegimes();
        // this.loadPrestataireByStruture();
    }

    recherche(): void {
        this.infosDashboard = new InfosDashboard();
        this.reinitilisationValeur();
        this.loadFactureGlobaleByCodeDistrictFiltre(this.codeDistrict);
    }
    loadFactureGlobaleByCodeDistrictFiltre(codeDistrict: string) {
        this.allFactureGlobales = [];
        let trancheAgeDebut: number;
        let trancheAgeFin: number;
        if (this.trancheAge !== null && !Number.isNaN(Number.parseInt(this.trancheAge))) {
            trancheAgeDebut = (Number.parseInt(this.trancheAge) - 1) * 4 + (Number.parseInt(this.trancheAge) - 1);
            trancheAgeFin = trancheAgeDebut + 4;
        } else {
            trancheAgeDebut = 0;
            trancheAgeFin = 0;
        }
        let regimeId: string;
        regimeId = '';
        if (this.regime !== undefined && this.regime !== null) {
            regimeId = '' + this.regime.id;
        }

        this.dashbordService
            .getInfosMCD(
                codeDistrict,
                this.mois,
                trancheAgeDebut,
                trancheAgeFin,
                this.assureur !== undefined && this.assureur !== null && this.assureur.id !== undefined ? '' + this.assureur.id : '',
                this.typeBeneficiaire !== undefined && this.typeBeneficiaire !== null && this.typeBeneficiaire.id !== undefined
                    ? '' + this.typeBeneficiaire.id
                    : ''
            )
            .subscribe((res: HttpResponse<IInfosDashboard>) => {
                this.infosDashboard = res.body;
                console.log(' this.infosDashboard ', this.infosDashboard.nbreFacture);
            });
    }

    reinitilisationValeur(): void {
        this.infosDashboard.montantTotal = 0;
        this.infosDashboard.montantMoyen = 0;
        this.infosDashboard.moyenneFactureParPatient = 0;
        this.infosDashboard.nbreFacture = 0;
        this.infosDashboard.nbreFactureEnTraitement = 0;
        this.infosDashboard.nbreFactureEnvoyee = 0;
        this.infosDashboard.nbreFactureReglee = 0;
        this.infosDashboard.nbreMoyenPatient = 0;
        this.infosDashboard.nbrePatient = 0;
    }

    /*   chargerRegimes() {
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
    } */
    vider(): void {
        this.assureurs = [];
        this.assureur = new IdLibelleStructure();
        this.typeBeneficiaires = [];
        this.typeBeneficiaire = new IdLibelleTypeBeneficiaire();
    }

    loadTypeBeneficiaireInitiative() {
        console.log('ok');
        this.factureIndividuelService
            .findInfosTypeBeneficiaireInitiative()
            .pipe(
                filter((mayBeOk: HttpResponse<IIdLibelleTypeBeneficiaire[]>) => mayBeOk.ok),
                map((response: HttpResponse<IIdLibelleTypeBeneficiaire[]>) => response.body)
            )
            .subscribe(
                (res: IIdLibelleTypeBeneficiaire[]) => {
                    this.typeBeneficiaires = res;
                    console.log('ok', res);
                    if (this.typeBeneficiaires != null) {
                        this.typeBeneficiaires.sort((a, b) => a.libelle.localeCompare(b.libelle));
                    }
                },
                (res: any) => this.onErrorRecherche(res.error.errorKey !== undefined ? res.error.errorKey : null)
            );
    }
    /*onChangeRegime(regime: IdLibelleRegime) {
        this.vider();

        this.factureIndividuelService
            .queryAssureurRegime(this.stateStorageService.getUserInfos().idStructure, regime.code)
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

        this.factureIndividuelService
            .findInfosTypeBeneficiaire(regime.id, regime.code)
            .pipe(
                filter((mayBeOk: HttpResponse<IIdLibelleTypeBeneficiaire[]>) => mayBeOk.ok),
                map((response: HttpResponse<IIdLibelleTypeBeneficiaire[]>) => response.body)
            )
            .subscribe(
                (res: IIdLibelleTypeBeneficiaire[]) => {
                    this.typeBeneficiaires = res;
                    if (this.typeBeneficiaires != null) {
                        this.typeBeneficiaires.sort((a, b) => a.libelle.localeCompare(b.libelle));
                    }
                },
                (res: any) => this.onErrorRecherche(res.error.errorKey !== undefined ? res.error.errorKey : null)
            );
    }*/

    loadPrestataireByStruture() {
        this.dashbordService.getPrestataireByStructure(this.stateStorageService.getUserInfos().idStructure).subscribe(
            (res: HttpResponse<IPrestataire>) => {
                this.prestataire = res.body;
                this.prestataireId = this.prestataire.id;
                this.recherche();
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );
    }

    loadTotalPatient(idPrestataire: number) {
        this.dashbordService.getTotalPatient(idPrestataire).subscribe(res => {
            this.totalPatient = res.body;
            // console.log('totalPatient = ', this.totalPatient);
        });
    }

    loadLastOperations(idPrestataire: number) {
        this.dashbordService.getLastFactureIndivByPrestataire(idPrestataire).subscribe((res: HttpResponse<IFactureIndividuel[]>) => {
            this.factureIndivs = res.body;
            // console.log(this.factureIndivs);
        });
    }

    protected onError(errorMessage: string) {
        this.jhiAlertService.error(errorMessage, null, null);
    }

    protected onErrorRecherche(errorMessage: string) {
        if (errorMessage === 'ERREUR_LISTE_ASSUREURS') {
            this.jhiAlertService.success('Une erreur est survenue lors de la récupération de la liste des assureurs.', null, null);
        } else {
            this.jhiAlertService.error(errorMessage, null, null);
        }
    }

    loadFactureIndividuelByPrestataire(codeDistrict: string) {
        this.dashbordService.getFactureGlobaleByCodeDistrict(codeDistrict).subscribe((res: HttpResponse<IFactureGlobale[]>) => {
            this.allFactureGlobales = res.body;
            this.nbreFacture = this.allFactureGlobales.length;
            // console.log(this.allFactureIndivs);
            for (let factindif of this.allFactureGlobales) {
                this.montantTotalFacture += factindif.montant;
            }
            // console.log("montant total = "+this.montantTotalFacture);
            if (this.nbreFacture != 0) {
                this.moyenFactures = this.montantTotalFacture / this.nbreFacture;
                this.moyenFactures = Number.parseFloat(this.moyenFactures).toFixed();
                this.moyenFactures = parseInt(this.moyenFactures);
            }
            // console.log("montant moyen total = "+this.moyenFactures);

            if (this.totalPatient != 0) {
                this.moyenFacturePatien = this.montantTotalFacture / this.totalPatient;
                this.moyenFacturePatien = Number.parseFloat(this.moyenFacturePatien).toFixed();
            }
        });
    }

    loadNombreFactureIndividuelByPrestataire(idPrestataire: number) {
        this.dashbordService.getNombreFactureIndividuelByPrestataire(idPrestataire).subscribe((res: HttpResponse<number>) => {
            this.nbreFacture = res.body;
            // console.log(this.allFactureIndivs);
            // COMMENT BIG - 20210602
            // for (let factindif of this.allFactureIndivs) {
            //     this.montantTotalFacture += factindif.montant;
            // }
            // console.log("montant total = "+this.montantTotalFacture);
            if (this.nbreFacture != 0) {
                this.moyenFactures = this.montantTotalFacture / this.nbreFacture;
                this.moyenFactures = Number.parseFloat(this.moyenFactures).toFixed();
                this.moyenFactures = parseInt(this.moyenFactures);
            }
            // console.log("montant moyen total = "+this.moyenFactures);

            if (this.totalPatient != 0) {
                this.moyenFacturePatien = this.montantTotalFacture / this.totalPatient;
                this.moyenFacturePatien = Number.parseFloat(this.moyenFacturePatien).toFixed();
            }
        });
    }

    loadFactureGlobale(prestaraireId: number) {
        this.dashbordService.getFactureGlobale(prestaraireId).subscribe((res: HttpResponse<IFactureGlobale[]>) => {
            this.factureGlobales = res.body;
            // console.log(this.factureGlobales);
            this.nbrFactureEnvoye(this.factureGlobales);
            this.nbrFactureRegle(this.factureGlobales);
            this.nbrFactureTraitee(this.factureGlobales);
        });
    }

    nbrFactureEnvoye(factureGlobaleEnvoye: IFactureGlobale[]) {
        this.factureEnvoye = factureGlobaleEnvoye.filter(fge => fge.etat == 'ENVOYE').length;
        // console.log("Envoyee---> "+factureGlobaleEnvoye);
        // this.factureEnvoye = factureGlobaleEnvoye.length;
        console.log('factureEnvoye= ' + this.factureEnvoye);
    }

    nbrFactureTraitee(factureGlobaleTraitee: IFactureGlobale[]) {
        this.factureTraitee = factureGlobaleTraitee.filter(fgt => fgt.etat == 'TRAITE').length;
        // console.log("Traitee---> "+factureGlobaleTraitee);
        // this.factureTraitee = factureGlobaleTraitee.length;
        console.log('factureTraitee= ' + this.factureTraitee);
    }

    nbrFactureRegle(factureGlobaleReglee: IFactureGlobale[]) {
        this.factureReglee = factureGlobaleReglee.filter(fgr => fgr.etat == 'REGLE').length;
        // console.log("Reglee ---> "+factureGlobaleReglee);
        // this.factureReglee = factureGlobaleReglee.length;
        console.log('factureReglee= ' + this.factureReglee);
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
}
