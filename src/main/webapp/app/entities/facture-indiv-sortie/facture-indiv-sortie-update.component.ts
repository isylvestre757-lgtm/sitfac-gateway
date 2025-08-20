import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { JhiAlertService } from 'ng-jhipster';
import { IFactureIndivSortie } from 'app/shared/model/facture-indiv-sortie.model';
import { FactureIndivSortieService } from './facture-indiv-sortie.service';
import { ISortie } from 'app/shared/model/sortie.model';
import { SortieService } from 'app/entities/sortie';

@Component({
    selector: 'jhi-facture-indiv-sortie-update',
    templateUrl: './facture-indiv-sortie-update.component.html'
})
export class FactureIndivSortieUpdateComponent implements OnInit {
    factureIndivSortie: IFactureIndivSortie;
    isSaving: boolean;

    sorties: ISortie[];

    constructor(
        protected jhiAlertService: JhiAlertService,
        protected factureIndivSortieService: FactureIndivSortieService,
        protected sortieService: SortieService,
        protected activatedRoute: ActivatedRoute
    ) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ factureIndivSortie }) => {
            this.factureIndivSortie = factureIndivSortie;
        });
        this.sortieService
            .query()
            .pipe(
                filter((mayBeOk: HttpResponse<ISortie[]>) => mayBeOk.ok),
                map((response: HttpResponse<ISortie[]>) => response.body)
            )
            .subscribe((res: ISortie[]) => (this.sorties = res), (res: HttpErrorResponse) => this.onError(res.message));
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        if (this.factureIndivSortie.id !== undefined) {
            this.subscribeToSaveResponse(this.factureIndivSortieService.update(this.factureIndivSortie));
        } else {
            this.subscribeToSaveResponse(this.factureIndivSortieService.create(this.factureIndivSortie));
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<IFactureIndivSortie>>) {
        result.subscribe((res: HttpResponse<IFactureIndivSortie>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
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

    trackSortieById(index: number, item: ISortie) {
        return item.id;
    }
}
