import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { JhiAlertService } from 'ng-jhipster';
import { IFactureindividuellePathologie } from 'app/shared/model/factureindividuelle-pathologie.model';
import { FactureindividuellePathologieService } from './factureindividuelle-pathologie.service';
import { IFactureIndividuel } from 'app/shared/model/facture-individuel.model';
import { FactureIndividuelService } from 'app/entities/facture-individuel';
import { IPathologie } from 'app/shared/model/pathologie.model';
import { PathologieService } from 'app/entities/pathologie';

@Component({
    selector: 'jhi-factureindividuelle-pathologie-update',
    templateUrl: './factureindividuelle-pathologie-update.component.html'
})
export class FactureindividuellePathologieUpdateComponent implements OnInit {
    factureindividuellePathologie: IFactureindividuellePathologie;
    isSaving: boolean;

    factureindividuels: IFactureIndividuel[];

    pathologies: IPathologie[];

    constructor(
        protected jhiAlertService: JhiAlertService,
        protected factureindividuellePathologieService: FactureindividuellePathologieService,
        protected factureIndividuelService: FactureIndividuelService,
        protected pathologieService: PathologieService,
        protected activatedRoute: ActivatedRoute
    ) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ factureindividuellePathologie }) => {
            this.factureindividuellePathologie = factureindividuellePathologie;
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
        this.pathologieService
            .query()
            .pipe(
                filter((mayBeOk: HttpResponse<IPathologie[]>) => mayBeOk.ok),
                map((response: HttpResponse<IPathologie[]>) => response.body)
            )
            .subscribe((res: IPathologie[]) => (this.pathologies = res), (res: HttpErrorResponse) => this.onError(res.message));
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        if (this.factureindividuellePathologie.id !== undefined) {
            this.subscribeToSaveResponse(this.factureindividuellePathologieService.update(this.factureindividuellePathologie));
        } else {
            this.subscribeToSaveResponse(this.factureindividuellePathologieService.create(this.factureindividuellePathologie));
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<IFactureindividuellePathologie>>) {
        result.subscribe(
            (res: HttpResponse<IFactureindividuellePathologie>) => this.onSaveSuccess(),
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

    trackPathologieById(index: number, item: IPathologie) {
        return item.id;
    }
}
