import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { JhiAlertService } from 'ng-jhipster';
import { IPrestationProduit } from 'app/shared/model/prestation-produit.model';
import { PrestationProduitService } from './prestation-produit.service';
import { IProduit } from 'app/shared/model/produit.model';
import { ProduitService } from 'app/entities/produit';

@Component({
    selector: 'jhi-prestation-produit-update',
    templateUrl: './prestation-produit-update.component.html'
})
export class PrestationProduitUpdateComponent implements OnInit {
    prestationProduit: IPrestationProduit;
    isSaving: boolean;

    produits: IProduit[];

    constructor(
        protected jhiAlertService: JhiAlertService,
        protected prestationProduitService: PrestationProduitService,
        protected produitService: ProduitService,
        protected activatedRoute: ActivatedRoute
    ) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ prestationProduit }) => {
            this.prestationProduit = prestationProduit;
        });
        this.produitService
            .query()
            .pipe(
                filter((mayBeOk: HttpResponse<IProduit[]>) => mayBeOk.ok),
                map((response: HttpResponse<IProduit[]>) => response.body)
            )
            .subscribe((res: IProduit[]) => (this.produits = res), (res: HttpErrorResponse) => this.onError(res.message));
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        if (this.prestationProduit.id !== undefined) {
            this.subscribeToSaveResponse(this.prestationProduitService.update(this.prestationProduit));
        } else {
            this.subscribeToSaveResponse(this.prestationProduitService.create(this.prestationProduit));
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<IPrestationProduit>>) {
        result.subscribe((res: HttpResponse<IPrestationProduit>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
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

    trackProduitById(index: number, item: IProduit) {
        return item.id;
    }
}
