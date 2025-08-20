import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import * as moment from 'moment';
import { JhiAlertService } from 'ng-jhipster';
import { IEntree } from 'app/shared/model/entree.model';
import { EntreeService } from './entree.service';
import { IProduit } from 'app/shared/model/produit.model';
import { ProduitService } from 'app/entities/produit';
import { StateStorageService } from 'app/core';
import { DATE_TIME_FORMAT } from 'app/shared';

@Component({
    selector: 'jhi-entree-update',
    templateUrl: './entree-update.component.html'
})
export class EntreeUpdateComponent implements OnInit {
    entree: IEntree;
    isSaving: boolean;

    produits: IProduit[];
    structureId: any;
    userId: any;

    dateBLivraison: string;

    constructor(
        protected jhiAlertService: JhiAlertService,
        protected entreeService: EntreeService,
        protected produitService: ProduitService,
        private stateStorageService: StateStorageService,
        protected activatedRoute: ActivatedRoute
    ) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ entree }) => {
            this.entree = entree;
            this.dateBLivraison = this.entree.dateBLivraison != null ? this.entree.dateBLivraison.format(DATE_TIME_FORMAT) : null;
        });
        this.userId = this.stateStorageService.getUserInfos().id;
        this.structureId = this.stateStorageService.getUserInfos().idStructure;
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
        this.entree.dateBLivraison = this.dateBLivraison != null ? moment(this.dateBLivraison, DATE_TIME_FORMAT) : null;

        if (this.entree.id !== undefined) {
            this.entree.structureId = this.structureId;
            this.entree.userUpdateId = this.userId;
            if (this.entree.quantite < 1) {
                this.isSaving = false;
                this.jhiAlertService.error('la quantité doit être superieur à zéro');
            } else {
                // this.subscribeToSaveResponse(this.entreeService.update(this.entree));
                this.entreeService.update(this.entree).subscribe(
                    (res: HttpResponse<IEntree>) => {
                        this.onSaveSuccessAndShow('Une entrée a été modifié avec succès');
                    },
                    (res: HttpErrorResponse) => this.onSaveError()
                );
            }
        } else {
            this.entree.structureId = this.structureId;
            this.entree.insertUserId = this.userId;
            if (this.entree.quantite < 1) {
                this.isSaving = false;
                this.jhiAlertService.error('la quantité doit être superieur à zéro');
            } else {
                // this.subscribeToSaveResponse(this.entreeService.create(this.entree));
                this.entreeService.create(this.entree).subscribe(
                    (res: HttpResponse<IEntree>) => {
                        this.onSaveSuccessAndShow('Une nouvelle entrée a été crée avec succès');
                    },
                    (res: HttpErrorResponse) => this.onSaveError()
                );
            }
        }
    }

    protected onSaveSuccessAndShow(successMessage: string) {
        this.isSaving = false;
        this.previousState();
        this.onMessageSuccess(successMessage);
    }

    protected onMessageSuccess(succesMessage: string) {
        this.jhiAlertService.success(succesMessage, null, null);
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<IEntree>>) {
        result.subscribe((res: HttpResponse<IEntree>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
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
