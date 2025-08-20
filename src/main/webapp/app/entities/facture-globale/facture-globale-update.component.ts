import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import * as moment from 'moment';
import { IFactureGlobale } from 'app/shared/model/facture-globale.model';
import { FactureGlobaleService } from './facture-globale.service';

@Component({
    selector: 'jhi-facture-globale-update',
    templateUrl: './facture-globale-update.component.html'
})
export class FactureGlobaleUpdateComponent implements OnInit {
    factureGlobale: IFactureGlobale;
    isSaving: boolean;
    insertDateDp: any;
    updateDateDp: any;
    dateEmissionDp: any;
    dateReceptionDp: any;
    dateDebutDp: any;
    dateFinDp: any;

    constructor(protected factureGlobaleService: FactureGlobaleService, protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ factureGlobale }) => {
            this.factureGlobale = factureGlobale;
        });
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        if (this.factureGlobale.id !== undefined) {
            this.subscribeToSaveResponse(this.factureGlobaleService.update(this.factureGlobale));
        } else {
            this.factureGlobale.etat = 'SAISIE';
            this.subscribeToSaveResponse(this.factureGlobaleService.create(this.factureGlobale));
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<IFactureGlobale>>) {
        result.subscribe((res: HttpResponse<IFactureGlobale>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
    }

    protected onSaveSuccess() {
        this.isSaving = false;
        this.previousState();
    }

    protected onSaveError() {
        this.isSaving = false;
    }
}
