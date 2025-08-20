import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { JhiAlertService } from 'ng-jhipster';
import { IDetailFactureIndivPresta } from 'app/shared/model/detail-facture-indiv-presta.model';
import { DetailFactureIndivPrestaService } from './detail-facture-indiv-presta.service';
import { IFactureIndividuel } from 'app/shared/model/facture-individuel.model';
import { FactureIndividuelService } from 'app/entities/facture-individuel';

@Component({
    selector: 'jhi-detail-facture-indiv-presta-update',
    templateUrl: './detail-facture-indiv-presta-update.component.html'
})
export class DetailFactureIndivPrestaUpdateComponent implements OnInit {
    detailFactureIndivPresta: IDetailFactureIndivPresta;
    isSaving: boolean;

    factureindividuels: IFactureIndividuel[];

    constructor(
        protected jhiAlertService: JhiAlertService,
        protected detailFactureIndivPrestaService: DetailFactureIndivPrestaService,
        protected factureIndividuelService: FactureIndividuelService,
        protected activatedRoute: ActivatedRoute
    ) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ detailFactureIndivPresta }) => {
            this.detailFactureIndivPresta = detailFactureIndivPresta;
        });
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
        if (this.detailFactureIndivPresta.id !== undefined) {
            this.subscribeToSaveResponse(this.detailFactureIndivPrestaService.update(this.detailFactureIndivPresta));
        } else {
            this.subscribeToSaveResponse(this.detailFactureIndivPrestaService.create(this.detailFactureIndivPresta));
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<IDetailFactureIndivPresta>>) {
        result.subscribe(
            (res: HttpResponse<IDetailFactureIndivPresta>) => this.onSaveSuccess(),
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

    trackFactureIndividuelById(index: number, item: IFactureIndividuel) {
        return item.id;
    }
}
