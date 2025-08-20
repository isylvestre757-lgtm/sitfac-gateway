import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { JhiAlertService } from 'ng-jhipster';
import { IDetailOrdonnance } from 'app/shared/model/detail-ordonnance.model';
import { DetailOrdonnanceService } from './detail-ordonnance.service';
import { IOrdonnance } from 'app/shared/model/ordonnance.model';
import { OrdonnanceService } from 'app/entities/ordonnance';
import { IFactureIndividuel } from 'app/shared/model/facture-individuel.model';
import { FactureIndividuelService } from 'app/entities/facture-individuel';

@Component({
    selector: 'jhi-detail-ordonnance-update',
    templateUrl: './detail-ordonnance-update.component.html'
})
export class DetailOrdonnanceUpdateComponent implements OnInit {
    detailOrdonnance: IDetailOrdonnance;
    isSaving: boolean;

    ordonnances: IOrdonnance[];

    factureindividuels: IFactureIndividuel[];

    constructor(
        protected jhiAlertService: JhiAlertService,
        protected detailOrdonnanceService: DetailOrdonnanceService,
        protected ordonnanceService: OrdonnanceService,
        protected factureIndividuelService: FactureIndividuelService,
        protected activatedRoute: ActivatedRoute
    ) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ detailOrdonnance }) => {
            this.detailOrdonnance = detailOrdonnance;
        });
        this.ordonnanceService
            .query()
            .pipe(
                filter((mayBeOk: HttpResponse<IOrdonnance[]>) => mayBeOk.ok),
                map((response: HttpResponse<IOrdonnance[]>) => response.body)
            )
            .subscribe((res: IOrdonnance[]) => (this.ordonnances = res), (res: HttpErrorResponse) => this.onError(res.message));
        this.factureIndividuelService
            .query()
            .pipe(
                filter((mayBeOk: HttpResponse<IFactureIndividuel[]>) => mayBeOk.ok),
                map((response: HttpResponse<IFactureIndividuel[]>) => response.body)
            )
            .subscribe(
                (res: IFactureIndividuel[]) => (this.factureindividuels = res),
                (res: HttpErrorResponse) => this.onError(res.message)
            );
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        if (this.detailOrdonnance.id !== undefined) {
            this.subscribeToSaveResponse(this.detailOrdonnanceService.update(this.detailOrdonnance));
        } else {
            this.subscribeToSaveResponse(this.detailOrdonnanceService.create(this.detailOrdonnance));
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<IDetailOrdonnance>>) {
        result.subscribe((res: HttpResponse<IDetailOrdonnance>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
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

    trackFactureIndividuelById(index: number, item: IFactureIndividuel) {
        return item.id;
    }
}
