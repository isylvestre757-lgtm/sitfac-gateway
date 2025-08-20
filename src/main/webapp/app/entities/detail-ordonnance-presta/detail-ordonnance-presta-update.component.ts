import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { JhiAlertService } from 'ng-jhipster';
import { IDetailOrdonnancePresta } from 'app/shared/model/detail-ordonnance-presta.model';
import { DetailOrdonnancePrestaService } from './detail-ordonnance-presta.service';
import { IOrdonnance } from 'app/shared/model/ordonnance.model';
import { OrdonnanceService } from 'app/entities/ordonnance';

@Component({
    selector: 'jhi-detail-ordonnance-presta-update',
    templateUrl: './detail-ordonnance-presta-update.component.html'
})
export class DetailOrdonnancePrestaUpdateComponent implements OnInit {
    detailOrdonnancePresta: IDetailOrdonnancePresta;
    isSaving: boolean;

    ordonnances: IOrdonnance[];

    constructor(
        protected jhiAlertService: JhiAlertService,
        protected detailOrdonnancePrestaService: DetailOrdonnancePrestaService,
        protected ordonnanceService: OrdonnanceService,
        protected activatedRoute: ActivatedRoute
    ) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ detailOrdonnancePresta }) => {
            this.detailOrdonnancePresta = detailOrdonnancePresta;
        });
        this.ordonnanceService
            .query()
            .pipe(
                filter((mayBeOk: HttpResponse<IOrdonnance[]>) => mayBeOk.ok),
                map((response: HttpResponse<IOrdonnance[]>) => response.body)
            )
            .subscribe((res: IOrdonnance[]) => (this.ordonnances = res), (res: HttpErrorResponse) => this.onError(res.message));
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        if (this.detailOrdonnancePresta.id !== undefined) {
            this.subscribeToSaveResponse(this.detailOrdonnancePrestaService.update(this.detailOrdonnancePresta));
        } else {
            this.subscribeToSaveResponse(this.detailOrdonnancePrestaService.create(this.detailOrdonnancePresta));
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<IDetailOrdonnancePresta>>) {
        result.subscribe(
            (res: HttpResponse<IDetailOrdonnancePresta>) => this.onSaveSuccess(),
            (res: HttpErrorResponse) => this.onSaveError()
        );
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

    trackOrdonnanceById(index: number, item: IOrdonnance) {
        return item.id;
    }
}
