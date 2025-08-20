import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { JhiAlertService } from 'ng-jhipster';
import { IDetailFactureGlobal } from 'app/shared/model/detail-facture-global.model';
import { DetailFactureGlobalService } from './detail-facture-global.service';
import { IFactureIndividuel } from 'app/shared/model/facture-individuel.model';
import { FactureIndividuelService } from 'app/entities/facture-individuel';
import { IFactureGlobale } from 'app/shared/model/facture-globale.model';
import { FactureGlobaleService } from 'app/entities/facture-globale';

@Component({
    selector: 'jhi-detail-facture-global-update',
    templateUrl: './detail-facture-global-update.component.html'
})
export class DetailFactureGlobalUpdateComponent implements OnInit {
    detailFactureGlobal: IDetailFactureGlobal;
    isSaving: boolean;

    factureindividuels: IFactureIndividuel[];

    factureglobales: IFactureGlobale[];

    constructor(
        protected jhiAlertService: JhiAlertService,
        protected detailFactureGlobalService: DetailFactureGlobalService,
        protected factureIndividuelService: FactureIndividuelService,
        protected factureGlobaleService: FactureGlobaleService,
        protected activatedRoute: ActivatedRoute
    ) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ detailFactureGlobal }) => {
            this.detailFactureGlobal = detailFactureGlobal;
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
        this.factureGlobaleService
            .query()
            .pipe(
                filter((mayBeOk: HttpResponse<IFactureGlobale[]>) => mayBeOk.ok),
                map((response: HttpResponse<IFactureGlobale[]>) => response.body)
            )
            .subscribe((res: IFactureGlobale[]) => (this.factureglobales = res), (res: HttpErrorResponse) => this.onError(res.message));
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        if (this.detailFactureGlobal.id !== undefined) {
            this.subscribeToSaveResponse(this.detailFactureGlobalService.update(this.detailFactureGlobal));
        } else {
            this.subscribeToSaveResponse(this.detailFactureGlobalService.create(this.detailFactureGlobal));
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<IDetailFactureGlobal>>) {
        result.subscribe((res: HttpResponse<IDetailFactureGlobal>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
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

    trackFactureGlobaleById(index: number, item: IFactureGlobale) {
        return item.id;
    }
}
