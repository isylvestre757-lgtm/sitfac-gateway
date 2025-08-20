import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { JhiAlertService } from 'ng-jhipster';
import { IDetailEntree } from 'app/shared/model/detail-entree.model';
import { DetailEntreeService } from './detail-entree.service';
import { IEntree } from 'app/shared/model/entree.model';
import { EntreeService } from 'app/entities/entree';

@Component({
    selector: 'jhi-detail-entree-update',
    templateUrl: './detail-entree-update.component.html'
})
export class DetailEntreeUpdateComponent implements OnInit {
    detailEntree: IDetailEntree;
    isSaving: boolean;

    entrees: IEntree[];

    constructor(
        protected jhiAlertService: JhiAlertService,
        protected detailEntreeService: DetailEntreeService,
        protected entreeService: EntreeService,
        protected activatedRoute: ActivatedRoute
    ) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ detailEntree }) => {
            this.detailEntree = detailEntree;
        });
        this.entreeService
            .query()
            .pipe(
                filter((mayBeOk: HttpResponse<IEntree[]>) => mayBeOk.ok),
                map((response: HttpResponse<IEntree[]>) => response.body)
            )
            .subscribe((res: IEntree[]) => (this.entrees = res), (res: HttpErrorResponse) => this.onError(res.message));
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        if (this.detailEntree.id !== undefined) {
            this.subscribeToSaveResponse(this.detailEntreeService.update(this.detailEntree));
        } else {
            this.subscribeToSaveResponse(this.detailEntreeService.create(this.detailEntree));
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<IDetailEntree>>) {
        result.subscribe((res: HttpResponse<IDetailEntree>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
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

    trackEntreeById(index: number, item: IEntree) {
        return item.id;
    }
}
