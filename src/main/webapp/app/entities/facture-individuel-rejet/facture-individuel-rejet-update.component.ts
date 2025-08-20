import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import * as moment from 'moment';
import { JhiAlertService } from 'ng-jhipster';
import { IFactureIndividuelRejet } from 'app/shared/model/facture-individuel-rejet.model';
import { FactureIndividuelRejetService } from './facture-individuel-rejet.service';
import { IFactureIndividuel } from 'app/shared/model/facture-individuel.model';
import { FactureIndividuelService } from 'app/entities/facture-individuel';
import { IMotifRejetFacture } from 'app/shared/model/motif-rejet-facture.model';
import { MotifRejetFactureService } from 'app/entities/motif-rejet-facture';

@Component({
    selector: 'jhi-facture-individuel-rejet-update',
    templateUrl: './facture-individuel-rejet-update.component.html'
})
export class FactureIndividuelRejetUpdateComponent implements OnInit {
    factureIndividuelRejet: IFactureIndividuelRejet;
    isSaving: boolean;

    factureindividuels: IFactureIndividuel[];

    motifrejetfactures: IMotifRejetFacture[];
    dateRejetDp: any;

    constructor(
        protected jhiAlertService: JhiAlertService,
        protected factureIndividuelRejetService: FactureIndividuelRejetService,
        protected factureIndividuelService: FactureIndividuelService,
        protected motifRejetFactureService: MotifRejetFactureService,
        protected activatedRoute: ActivatedRoute
    ) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ factureIndividuelRejet }) => {
            this.factureIndividuelRejet = factureIndividuelRejet;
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
        this.motifRejetFactureService
            .query()
            .pipe(
                filter((mayBeOk: HttpResponse<IMotifRejetFacture[]>) => mayBeOk.ok),
                map((response: HttpResponse<IMotifRejetFacture[]>) => response.body)
            )
            .subscribe(
                (res: IMotifRejetFacture[]) => (this.motifrejetfactures = res),
                (res: HttpErrorResponse) => this.onError(res.message)
            );
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        if (this.factureIndividuelRejet.id !== undefined) {
            this.subscribeToSaveResponse(this.factureIndividuelRejetService.update(this.factureIndividuelRejet));
        } else {
            this.subscribeToSaveResponse(this.factureIndividuelRejetService.create(this.factureIndividuelRejet));
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<IFactureIndividuelRejet>>) {
        result.subscribe(
            (res: HttpResponse<IFactureIndividuelRejet>) => this.onSaveSuccess(),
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

    trackMotifRejetFactureById(index: number, item: IMotifRejetFacture) {
        return item.id;
    }
}
