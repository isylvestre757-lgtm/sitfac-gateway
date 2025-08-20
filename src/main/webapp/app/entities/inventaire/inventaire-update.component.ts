import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import * as moment from 'moment';
import { DATE_TIME_FORMAT } from 'app/shared/constants/input.constants';
import { JhiAlertService } from 'ng-jhipster';
import { IInventaire } from 'app/shared/model/inventaire.model';
import { InventaireService } from './inventaire.service';
import { IProduit } from 'app/shared/model/produit.model';
import { ProduitService } from 'app/entities/produit';
import { StateStorageService } from 'app/core';
import { IPrestataire } from 'app/shared/model/prestataire.model';

@Component({
    selector: 'jhi-inventaire-update',
    templateUrl: './inventaire-update.component.html'
})
export class InventaireUpdateComponent implements OnInit {
    inventaire: IInventaire;
    isSaving: boolean;

    produits: IProduit[];
    dateEnregistrement: string;

    prestataire: IPrestataire;
    prestataireId;

    constructor(
        protected jhiAlertService: JhiAlertService,
        protected inventaireService: InventaireService,
        protected produitService: ProduitService,
        protected activatedRoute: ActivatedRoute,
        protected stateStorageService: StateStorageService
    ) {}

    ngOnInit() {
        this.loadPrestataireByStruture();
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ inventaire }) => {
            this.inventaire = inventaire;
            this.dateEnregistrement =
                this.inventaire.dateEnregistrement != null ? this.inventaire.dateEnregistrement.format(DATE_TIME_FORMAT) : null;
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
        this.inventaire.dateEnregistrement = this.dateEnregistrement != null ? moment(this.dateEnregistrement, DATE_TIME_FORMAT) : null;
        if (this.inventaire.id !== undefined) {
            // this.subscribeToSaveResponse(this.inventaireService.update(this.inventaire));
            this.inventaireService.update(this.inventaire).subscribe(
                (res: HttpResponse<IInventaire>) => {
                    this.onSaveSuccessAndShow('Un inventaire a été modifié avec succès.');
                },
                (res: HttpErrorResponse) => this.onSaveError()
            );
        } else {
            this.inventaire.userInsertId = this.stateStorageService.getUserInfos().id;
            this.inventaire.prestataireId = this.prestataireId;
            // this.subscribeToSaveResponse(this.inventaireService.create(this.inventaire));
            this.inventaireService.create(this.inventaire).subscribe(
                (res: HttpResponse<IInventaire>) => {
                    this.onSaveSuccessAndShow('Un inventaire a été crée avec succès.');
                },
                (res: HttpErrorResponse) => this.onSaveError()
            );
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

    protected subscribeToSaveResponse(result: Observable<HttpResponse<IInventaire>>) {
        result.subscribe((res: HttpResponse<IInventaire>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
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

    loadPrestataireByStruture() {
        this.inventaireService.getPrestataireByStructure(this.stateStorageService.getUserInfos().idStructure).subscribe(
            (res: HttpResponse<IPrestataire>) => {
                this.prestataire = res.body;
                this.prestataireId = this.prestataire.id;

                // console.log("***"+this.prestataire);
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );
    }
}
