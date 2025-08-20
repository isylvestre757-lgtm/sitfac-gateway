import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { JhiAlertService } from 'ng-jhipster';
import { IDetailOrdonnanceMedic } from 'app/shared/model/detail-ordonnance-medic.model';
import { DetailOrdonnanceMedicService } from './detail-ordonnance-medic.service';
import { IOrdonnance } from 'app/shared/model/ordonnance.model';
import { OrdonnanceService } from 'app/entities/ordonnance';

@Component({
    selector: 'jhi-detail-ordonnance-medic-update',
    templateUrl: './detail-ordonnance-medic-update.component.html'
})
export class DetailOrdonnanceMedicUpdateComponent implements OnInit {
    detailOrdonnanceMedic: IDetailOrdonnanceMedic;
    isSaving: boolean;

    ordonnances: IOrdonnance[];

    constructor(
        protected jhiAlertService: JhiAlertService,
        protected detailOrdonnanceMedicService: DetailOrdonnanceMedicService,
        protected ordonnanceService: OrdonnanceService,
        protected activatedRoute: ActivatedRoute
    ) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ detailOrdonnanceMedic }) => {
            this.detailOrdonnanceMedic = detailOrdonnanceMedic;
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
        if (this.detailOrdonnanceMedic.id !== undefined) {
            this.subscribeToSaveResponse(this.detailOrdonnanceMedicService.update(this.detailOrdonnanceMedic));
        } else {
            this.subscribeToSaveResponse(this.detailOrdonnanceMedicService.create(this.detailOrdonnanceMedic));
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<IDetailOrdonnanceMedic>>) {
        result.subscribe(
            (res: HttpResponse<IDetailOrdonnanceMedic>) => this.onSaveSuccess(),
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
