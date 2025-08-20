import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { JhiAlertService } from 'ng-jhipster';
import { ITarifPrestation } from 'app/shared/model/tarif-prestation.model';
import { TarifPrestationService } from './tarif-prestation.service';
import { ITarif } from 'app/shared/model/tarif.model';
import { TarifService } from 'app/entities/tarif';
import { IPrestation } from 'app/shared/model/prestation.model';
import { PrestationService } from 'app/entities/prestation';

@Component({
    selector: 'jhi-tarif-prestation-update',
    templateUrl: './tarif-prestation-update.component.html'
})
export class TarifPrestationUpdateComponent implements OnInit {
    tarifPrestation: ITarifPrestation;
    isSaving: boolean;

    tarifs: ITarif[];

    prestations: IPrestation[];

    constructor(
        protected jhiAlertService: JhiAlertService,
        protected tarifPrestationService: TarifPrestationService,
        protected tarifService: TarifService,
        protected prestationService: PrestationService,
        protected activatedRoute: ActivatedRoute
    ) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ tarifPrestation }) => {
            this.tarifPrestation = tarifPrestation;
        });
        this.tarifService
            .query()
            .pipe(
                filter((mayBeOk: HttpResponse<ITarif[]>) => mayBeOk.ok),
                map((response: HttpResponse<ITarif[]>) => response.body)
            )
            .subscribe((res: ITarif[]) => (this.tarifs = res), (res: HttpErrorResponse) => this.onError(res.message));
        this.prestationService
            .query()
            .pipe(
                filter((mayBeOk: HttpResponse<IPrestation[]>) => mayBeOk.ok),
                map((response: HttpResponse<IPrestation[]>) => response.body)
            )
            .subscribe((res: IPrestation[]) => (this.prestations = res), (res: HttpErrorResponse) => this.onError(res.message));
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        if (this.tarifPrestation.id !== undefined) {
            this.subscribeToSaveResponse(this.tarifPrestationService.update(this.tarifPrestation));
        } else {
            this.subscribeToSaveResponse(this.tarifPrestationService.create(this.tarifPrestation));
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<ITarifPrestation>>) {
        result.subscribe((res: HttpResponse<ITarifPrestation>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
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

    trackTarifById(index: number, item: ITarif) {
        return item.id;
    }

    trackPrestationById(index: number, item: IPrestation) {
        return item.id;
    }
}
