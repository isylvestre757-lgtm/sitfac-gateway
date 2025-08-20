import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import * as moment from 'moment';
import { DATE_TIME_FORMAT } from 'app/shared/constants/input.constants';
import { JhiAlertService } from 'ng-jhipster';
import { ITarif } from 'app/shared/model/tarif.model';
import { TarifService } from './tarif.service';
import { IPrestataire } from 'app/shared/model/prestataire.model';
import { PrestataireService } from 'app/entities/prestataire';
import { StateStorageService } from 'app/core';

@Component({
    selector: 'jhi-tarif-update',
    templateUrl: './tarif-update.component.html'
})
export class TarifUpdateComponent implements OnInit {
    tarif: ITarif;
    isSaving: boolean;

    prestataires: IPrestataire[];
    dateInsert: string;
    dateLasteUpdate: string;

    constructor(
        protected jhiAlertService: JhiAlertService,
        protected tarifService: TarifService,
        protected prestataireService: PrestataireService,
        protected activatedRoute: ActivatedRoute,
        protected stateStorageService: StateStorageService
    ) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ tarif }) => {
            this.tarif = tarif;
            this.dateInsert = this.tarif.dateInsert != null ? this.tarif.dateInsert.format(DATE_TIME_FORMAT) : null;
            this.dateLasteUpdate = this.tarif.dateLasteUpdate != null ? this.tarif.dateLasteUpdate.format(DATE_TIME_FORMAT) : null;
        });
        // this.prestataireService
        //     .query()
        //     .pipe(
        //         filter((mayBeOk: HttpResponse<IPrestataire[]>) => mayBeOk.ok),
        //         map((response: HttpResponse<IPrestataire[]>) => response.body)
        //     )
        //     .subscribe((res: IPrestataire[]) => (this.prestataires = res), (res: HttpErrorResponse) => this.onError(res.message));
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        this.tarif.dateInsert = this.dateInsert != null ? moment(this.dateInsert, DATE_TIME_FORMAT) : null;
        this.tarif.dateLasteUpdate = this.dateLasteUpdate != null ? moment(this.dateLasteUpdate, DATE_TIME_FORMAT) : null;
        if (this.tarif.id !== undefined) {
            if (this.tarif.tarifMin <= this.tarif.tarifMax) {
                this.tarif.userUpdateId = this.stateStorageService.getUserInfos().id;
                this.subscribeToSaveResponse(this.tarifService.update(this.tarif));
            } else {
                this.jhiAlertService.error('le tarif Min doit être inferieur ou égale au tarif Max');
            }
        } else {
            // this.subscribeToSaveResponse(this.tarifService.create(this.tarif));
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<ITarif>>) {
        result.subscribe((res: HttpResponse<ITarif>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
    }

    protected onSaveSuccess() {
        this.isSaving = false;
        this.previousState();
    }

    protected onSaveError() {
        this.isSaving = false;
    }

    protected onError(errorMessage: string) {
        this.jhiAlertService.error(errorMessage, null, null);
    }

    trackPrestataireById(index: number, item: IPrestataire) {
        return item.id;
    }
}
