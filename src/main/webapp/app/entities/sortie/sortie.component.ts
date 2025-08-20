import { Component, OnInit, OnDestroy } from '@angular/core';
import { HttpErrorResponse, HttpHeaders, HttpResponse } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { JhiEventManager, JhiParseLinks, JhiAlertService } from 'ng-jhipster';

import { ISortie } from 'app/shared/model/sortie.model';
import { AccountService, StateStorageService } from 'app/core';

import { ITEMS_PER_PAGE } from 'app/shared';
import { SortieService } from './sortie.service';
import { IProduit } from 'app/shared/model/produit.model';
import { ProduitService } from '../produit';
import { Moment } from 'moment';
import { DatePipe } from '@angular/common';

@Component({
    selector: 'jhi-sortie',
    templateUrl: './sortie.component.html',
    styleUrls: ['./sortie.scss']
})
export class SortieComponent implements OnInit, OnDestroy {
    dateDebut: Moment;
    dateFin: Moment;
    nomProduit: any;
    currentAccount: any;
    sorties: ISortie[];
    error: any;
    success: any;
    eventSubscriber: Subscription;
    routeData: any;
    links: any;
    totalItems: any;
    itemsPerPage: any;
    page: any;
    predicate: any;
    previousPage: any;
    reverse: any;
    structureId: any;
    produits: IProduit[];

    constructor(
        protected sortieService: SortieService,
        protected parseLinks: JhiParseLinks,
        protected jhiAlertService: JhiAlertService,
        protected accountService: AccountService,
        protected activatedRoute: ActivatedRoute,
        protected produitService: ProduitService,
        private stateStorageService: StateStorageService,
        protected router: Router,
        protected eventManager: JhiEventManager,
        private datePipe: DatePipe
    ) {
        this.itemsPerPage = ITEMS_PER_PAGE;
        this.routeData = this.activatedRoute.data.subscribe(data => {
            this.page = data.pagingParams.page;
            this.previousPage = data.pagingParams.page;
            this.reverse = data.pagingParams.ascending;
            this.predicate = data.pagingParams.predicate;
        });
    }

    loadAll() {
        this.sortieService
            .querySortieByStructure(this.structureId, {
                page: this.page - 1,
                size: this.itemsPerPage,
                sort: this.sort()
            })
            .subscribe(
                (res: HttpResponse<ISortie[]>) => this.paginateSorties(res.body, res.headers),
                (res: HttpErrorResponse) => this.onError(res.message)
            );
    }

    loadPage(page: number) {
        if (page !== this.previousPage) {
            this.previousPage = page;
            this.transition();
        }
    }

    transition() {
        this.router.navigate(['/sortie'], {
            queryParams: {
                page: this.page,
                size: this.itemsPerPage,
                sort: this.predicate + ',' + (this.reverse ? 'asc' : 'desc')
            }
        });
        this.loadAll();
    }

    clear() {
        this.page = 0;
        this.router.navigate([
            '/sortie',
            {
                page: this.page,
                sort: this.predicate + ',' + (this.reverse ? 'asc' : 'desc')
            }
        ]);
        this.loadAll();
    }

    ngOnInit() {
        this.structureId = this.stateStorageService.getUserInfos().idStructure;
        this.loadAll();
        this.loadProduit();
        this.accountService.identity().then(account => {
            this.currentAccount = account;
        });
        this.registerChangeInSorties();
    }

    ngOnDestroy() {
        this.eventManager.destroy(this.eventSubscriber);
    }

    trackId(index: number, item: ISortie) {
        return item.id;
    }

    registerChangeInSorties() {
        this.eventSubscriber = this.eventManager.subscribe('sortieListModification', response => this.loadAll());
    }

    sort() {
        const result = [this.predicate + ',' + (this.reverse ? 'asc' : 'desc')];
        if (this.predicate !== 'id') {
            result.push('id');
        }
        return result;
    }

    protected paginateSorties(data: ISortie[], headers: HttpHeaders) {
        this.links = this.parseLinks.parse(headers.get('link'));
        this.totalItems = parseInt(headers.get('X-Total-Count'), 10);
        this.sorties = data;
    }

    protected onError(errorMessage: string) {
        this.jhiAlertService.error(errorMessage, null, null);
    }

    loadProduit() {
        this.produitService.query().subscribe(
            (res: HttpResponse<IProduit[]>) => {
                this.produits = res.body;
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );
    }
    getProduit(nomProduit) {
        this.nomProduit = nomProduit;
    }
    rechercheProduit() {
        console.log('rechhhhhhhhhhhhhhhhhhhhh', this.dateDebut, ' ', this.dateFin, ' ', this.nomProduit);
        if (this.dateDebut < this.dateFin) {
            this.sortieService
                .querySearchSortieByStructure(this.structureId, this.nomProduit, this.dateDebut, this.dateFin, {
                    page: this.page - 1,
                    size: this.itemsPerPage,
                    sort: this.sort()
                })
                .subscribe(
                    (res: HttpResponse<ISortie[]>) => this.paginateSorties(res.body, res.headers),
                    (res: HttpErrorResponse) => this.onError(res.message)
                );
        } else {
            this.jhiAlertService.error('la date de début doit être inférieur à la date de fin');
        }
    }
}
