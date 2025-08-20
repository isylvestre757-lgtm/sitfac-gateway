import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import * as moment from 'moment';
import { DATE_TIME_FORMAT } from 'app/shared/constants/input.constants';
import { IServices } from 'app/shared/model/sitfac/services.model';
import { ServicesService } from './services.service';
import { StateStorageService } from 'app/core';
import { JhiAlertService } from 'ng-jhipster';

@Component({
    selector: 'jhi-services-update',
    templateUrl: './services-update.component.html'
})
export class ServicesUpdateComponent implements OnInit {
    services: IServices;
    isSaving: boolean;
    date_creation: string;
    date_last_update: string;

    constructor(
        protected jhiAlertService: JhiAlertService,
        private stateStorageService: StateStorageService,
        protected servicesService: ServicesService,
        protected activatedRoute: ActivatedRoute
    ) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ services }) => {
            this.services = services;
            this.date_creation = this.services.date_creation != null ? this.services.date_creation.format(DATE_TIME_FORMAT) : null;
            this.date_last_update = this.services.date_last_update != null ? this.services.date_last_update.format(DATE_TIME_FORMAT) : null;
        });
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        if (this.services.libelle.toString().trim() === '') {
            this.jhiAlertService.error('Vous devez renseigner le code du service.', null, null);
            this.isSaving = false;
            return;
        }
        if (this.services.code.toString().trim() === '') {
            this.jhiAlertService.error('Vous devez renseigner le libellé du service.', null, null);
            this.isSaving = false;
            return;
        }
        if (this.services.etat === null) {
            this.jhiAlertService.error("Vous devez renseigner l'état' du service.", null, null);
            this.isSaving = false;
            return;
        }
        this.services.date_creation = this.date_creation != null ? moment(this.date_creation, DATE_TIME_FORMAT) : null;
        this.services.date_last_update = this.date_last_update != null ? moment(this.date_last_update, DATE_TIME_FORMAT) : null;
        if (this.services.id !== undefined) {
            this.services.id_last_user_update = this.stateStorageService.getUserInfos().id;
            this.subscribeToSaveResponse(this.servicesService.update(this.services));
        } else {
            this.services.structure_id = this.stateStorageService.getUserInfos().idStructure;
            this.services.id_user_insert = this.stateStorageService.getUserInfos().id;
            this.subscribeToSaveResponse(this.servicesService.create(this.services));
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<IServices>>) {
        result.subscribe(
            (res: HttpResponse<IServices>) => this.onSaveSuccess(),
            //(res: HttpErrorResponse) => this.onSaveError()
            (res: any) => this.onSaveError(res.error.title !== undefined ? res.error.title : null)
        );
    }

    protected onSaveSuccess() {
        this.isSaving = false;
        this.previousState();
    }

    /* protected onSaveError(msgErreur: string) {
        this.isSaving = false;
    } */

    protected onSaveError(errorMessage: string) {
        this.isSaving = false;
        if (errorMessage !== null) {
            this.jhiAlertService.error(errorMessage, null, null);
        } else {
            this.jhiAlertService.error('Une erreur est survenue.', null, null);
        }
    }
}
