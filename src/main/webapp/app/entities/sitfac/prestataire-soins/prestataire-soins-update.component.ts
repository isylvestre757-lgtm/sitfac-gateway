import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import * as moment from 'moment';
import { DATE_TIME_FORMAT } from 'app/shared/constants/input.constants';
import { JhiAlertService } from 'ng-jhipster';
import { IPrestataireSoins } from 'app/shared/model/sitfac/prestataire-soins.model';
import { PrestataireSoinsService } from './prestataire-soins.service';
import { StateStorageService } from 'app/core';

@Component({
    selector: 'jhi-prestataire-soins-update',
    templateUrl: './prestataire-soins-update.component.html'
})
export class PrestataireSoinsUpdateComponent implements OnInit {
    prestataireSoins: IPrestataireSoins;
    isSaving: boolean;
    dateNaissanceDp: any;
    dateCreation: string;
    dateLastUpdate: string;

    constructor(
        protected jhiAlertService: JhiAlertService,
        private stateStorageService: StateStorageService,
        protected prestataireSoinsService: PrestataireSoinsService,
        protected activatedRoute: ActivatedRoute
    ) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ prestataireSoins }) => {
            this.prestataireSoins = prestataireSoins;
            this.dateCreation =
                this.prestataireSoins.dateCreation != null ? this.prestataireSoins.dateCreation.format(DATE_TIME_FORMAT) : null;
            this.dateLastUpdate =
                this.prestataireSoins.dateLastUpdate != null ? this.prestataireSoins.dateLastUpdate.format(DATE_TIME_FORMAT) : null;
        });
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        if (this.prestataireSoins.nom.toString().trim() === '') {
            this.jhiAlertService.error('Vous devez renseigner le nom du prestataire de soins.', null, null);
            this.isSaving = false;
            return;
        }
        if (this.prestataireSoins.prenom.toString().trim() === '') {
            this.jhiAlertService.error('Vous devez renseigner le prénom du prestataire de soins.', null, null);
            this.isSaving = false;
            return;
        }
        if (this.prestataireSoins.sexe === null) {
            this.jhiAlertService.error('Vous devez renseigner le sexe du prestataire de soins.', null, null);
            this.isSaving = false;
            return;
        }
        if (this.prestataireSoins.adresse.toString().trim() === '') {
            this.jhiAlertService.error("Vous devez renseigner l'adresse du prestataire de soins.", null, null);
            this.isSaving = false;
            return;
        }
        if (this.prestataireSoins.telephone.toString().trim() === '') {
            this.jhiAlertService.error('Vous devez renseigner le téléphone du prestataire de soins.', null, null);
            this.isSaving = false;
            return;
        }
        if (this.prestataireSoins.typePiece.toString().trim() === '') {
            this.jhiAlertService.error('Vous devez renseigner le type de pièce du prestataire de soins.', null, null);
            this.isSaving = false;
            return;
        }
        if (this.prestataireSoins.piece.toString().trim() === '') {
            this.jhiAlertService.error('Vous devez renseigner lnuméro de pièce du prestataire de soins.', null, null);
            this.isSaving = false;
            return;
        }
        this.prestataireSoins.dateCreation = this.dateCreation != null ? moment(this.dateCreation, DATE_TIME_FORMAT) : null;
        this.prestataireSoins.dateLastUpdate = this.dateLastUpdate != null ? moment(this.dateLastUpdate, DATE_TIME_FORMAT) : null;
        if (this.prestataireSoins.id !== undefined) {
            this.prestataireSoins.idLastUserUpdate = this.stateStorageService.getUserInfos().id;
            this.subscribeToSaveResponse(this.prestataireSoinsService.update(this.prestataireSoins));
        } else {
            this.prestataireSoins.structureId = this.stateStorageService.getUserInfos().idStructure;
            this.prestataireSoins.idUserInsert = this.stateStorageService.getUserInfos().id;
            this.subscribeToSaveResponse(this.prestataireSoinsService.create(this.prestataireSoins));
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<IPrestataireSoins>>) {
        result.subscribe(
            (res: HttpResponse<IPrestataireSoins>) => this.onSaveSuccess(),
            (res: any) => this.onSaveError(res.error.title !== undefined ? res.error.title : null)
        );
    }

    protected onSaveSuccess() {
        this.isSaving = false;
        this.previousState();
    }

    protected onSaveError(errorMessage: string) {
        this.isSaving = false;
        if (errorMessage !== null) {
            this.jhiAlertService.error(errorMessage, null, null);
        } else {
            this.jhiAlertService.error('Une erreur est survenue.', null, null);
        }
    }

    protected onError(errorMessage: string) {
        this.jhiAlertService.error(errorMessage, null, null);
    }
}
