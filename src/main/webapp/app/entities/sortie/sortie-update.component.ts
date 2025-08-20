import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import * as moment from 'moment';
import { JhiAlertService, JhiParseLinks } from 'ng-jhipster';
import { ISortie } from 'app/shared/model/sortie.model';
import { SortieService } from './sortie.service';
import { IProduit } from 'app/shared/model/produit.model';
import { ProduitService } from 'app/entities/produit';
import { IDetailEntree } from 'app/shared/model/detail-entree.model';
import { DetailEntreeService } from 'app/entities/detail-entree';
import { StateStorageService } from 'app/core';
import { StockService } from '../stock';
import { IStock } from 'app/shared/model/stock.model';
import { ISortieDetailEntree, SortieDetailEntree } from 'app/shared/model/sortie-detail-entree.model';

@Component({
    selector: 'jhi-sortie-update',
    templateUrl: './sortie-update.component.html',
    styleUrls: ['./sortie.scss']
})
export class SortieUpdateComponent implements OnInit {
    sortie: ISortie;
    isSaving: boolean;

    produits: IProduit[];
    produit: IProduit;
    stock: IStock;

    detailentrees: IDetailEntree[];
    sortieDetailEntrees: ISortieDetailEntree[];
    sortieDetailEntree: ISortieDetailEntree;
    dateSortieDp: any;
    quantiteStock: any;
    estIdentifiable: boolean;

    structureId: any;
    userId: any;

    links: any;
    totalItems: any;
    itemsPerPage: any;
    page: any;
    predicate: any;
    previousPage: any;
    reverse: any;

    constructor(
        protected jhiAlertService: JhiAlertService,
        protected sortieService: SortieService,
        protected produitService: ProduitService,
        protected detailEntreeService: DetailEntreeService,
        protected activatedRoute: ActivatedRoute,
        protected storage: StateStorageService,
        protected parseLinks: JhiParseLinks,
        protected stockService: StockService
    ) {}

    ngOnInit() {
        this.sortieDetailEntrees = new Array();
        this.structureId = this.storage.getUserInfos().idStructure;
        this.userId = this.storage.getUserInfos().id;
        this.estIdentifiable = false;
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ sortie }) => {
            this.sortie = sortie;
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
        if (this.sortie.id !== undefined) {
            this.sortie.structureId = this.structureId;
            this.sortie.userInsert = this.userId;
            if (this.sortie.quantite > this.quantiteStock) {
                this.onError('la quantité saisie est supérieur à la quantité restante du Stock de ce produit ');
            } else {
                // this.subscribeToSaveResponse(this.sortieService.update(this.sortie));
                this.sortieService.update(this.sortie).subscribe(
                    (res: HttpResponse<ISortie>) => {
                        this.onSaveSuccessAndShow('Une sortie a été modifié avec succès');
                    },
                    (res: HttpErrorResponse) => this.onSaveError()
                );
            }
        } else {
            this.sortie.structureId = this.structureId;
            this.sortie.userInsert = this.userId;
            if (!this.sortie.produit.estIdentifiable) {
                if (this.sortie.quantite < 1) {
                    this.onError("impossible d'effectuer une sortie");
                    this.isSaving = false;
                }
                if (this.sortie.quantite > this.quantiteStock) {
                    this.onError('la quantité saisie est supérieur à la quantité restante du Stock de ce produit ');
                    this.isSaving = false;
                } else if (this.sortie.motifSortie == null || this.sortie.motifSortie == undefined) {
                    this.onError('Veuillez renseigner le motif !');
                    this.isSaving = false;
                } else {
                    // this.subscribeToSaveResponse(this.sortieService.create(this.sortie));
                    this.sortieService.create(this.sortie).subscribe(
                        (res: HttpResponse<ISortie>) => {
                            this.onSaveSuccessAndShow('Une nouvelle sortie a été crée avec succès');
                        },
                        (res: HttpErrorResponse) => this.onSaveError()
                    );
                }
            } else {
                // si le produit est identifiable
                // maj les reference dét
                console.log(this.sortie);
                this.sortieDetailEntree = new SortieDetailEntree();
                // this.sortieDetailEntree.detailEntree = this.detailentrees;
                this.sortieDetailEntree = {
                    sortieDTO: this.sortie,
                    detailEntreeDTO: this.detailentrees
                };
                for (let e of this.sortieDetailEntree.detailEntreeDTO) {
                    console.log(e);
                }
                // console.log("sortie details ** "+this.sortieDetailEntree.detailEntreeDTO);
                // this.subscribeToSaveResponse(this.sortieService.createSortieDetailEntree(this.sortieDetailEntree));
                this.sortieService.createSortieDetailEntree(this.sortieDetailEntree).subscribe(
                    (res: HttpResponse<ISortie>) => {
                        this.onSaveSuccessAndShow('Une nouvelle sortie a été crée avec succès');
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

    protected subscribeToSaveResponse(result: Observable<HttpResponse<ISortie>>) {
        result.subscribe((res: HttpResponse<ISortie>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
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

    trackDetailEntreeById(index: number, item: IDetailEntree) {
        return item.id;
    }

    getProduit(prod) {
        if (prod !== null) {
            this.produit = prod;
            this.estIdentifiable = prod.estIdentifiable;
            // console.log("produit estIdentifiable: " + this.estIdentifiable);
            this.loadStockProduit(this.structureId, this.produit.id);
        }
    }

    getQuantite(qte) {
        // this.isSaving = false;
        if (qte != null) {
            if (this.produit != null) {
                // console.log("quantité= " + qte);
                if (qte < 1) {
                    this.jhiAlertService.error('insérer une quantité supérieur à zero');
                } else {
                    if (qte > this.quantiteStock) {
                        this.onError('la quantité saisie est supérieur à la quantité restante du Stock de ce produit ');
                    } else {
                        if (this.estIdentifiable) {
                            // console.log("get " + qte + " details entree");
                            this.sortieService
                                .queryDetailEntreeByProduit(this.produit.id, this.structureId, qte, {
                                    page: this.page - 1,
                                    size: this.itemsPerPage,
                                    sort: this.sort()
                                })
                                .subscribe(
                                    (res: HttpResponse<IDetailEntree[]>) => this.paginateDetailEntree(res.body, res.headers),
                                    (res: HttpErrorResponse) => this.onError(res.message)
                                );
                        } else {
                            // console.log("get " + qte + " entrees");
                        }
                    }
                }
            }
        } else {
            this.onError('veuillez insérer la quantité ');
        }
    }

    protected paginateDetailEntree(data: IDetailEntree[], headers: HttpHeaders) {
        this.links = this.parseLinks.parse(headers.get('link'));
        this.totalItems = parseInt(headers.get('X-Total-Count'), 10);
        this.detailentrees = data;
        console.log(this.detailentrees);
    }

    sort() {
        const result = [this.predicate + ',' + (this.reverse ? 'asc' : 'desc')];
        if (this.predicate !== 'id') {
            result.push('id');
        }
        return result;
    }

    loadStockProduit(idStructure: number, idProduit: number) {
        this.stockService.findStockByStructureByProduit(idStructure, idProduit).subscribe(res => {
            this.stock = res.body;
            if (this.stock != null) {
                this.quantiteStock = this.stock.quantite;
                // console.log(this.quantiteStock)
            } else {
                this.quantiteStock = 0;
                //  console.log("quantite "+this.quantiteStock );
            }
        });
    }
}
