import { Component, OnInit, OnDestroy } from '@angular/core';
import { HttpErrorResponse, HttpHeaders, HttpResponse } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { JhiEventManager, JhiParseLinks, JhiAlertService } from 'ng-jhipster';

import { IInventaire } from 'app/shared/model/inventaire.model';
import { AccountService, StateStorageService } from 'app/core';

import { ITEMS_PER_PAGE } from 'app/shared';
import { InventaireService } from './inventaire.service';
import { IPrestataire } from 'app/shared/model/prestataire.model';

@Component({
    selector: 'jhi-inventaire',
    templateUrl: './inventaire.component.html'
})
export class InventaireComponent implements OnInit, OnDestroy {
    currentAccount: any;
    inventaires: IInventaire[];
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

    prestataireId;
    prestataire: IPrestataire;

    constructor(
        protected inventaireService: InventaireService,
        protected parseLinks: JhiParseLinks,
        protected jhiAlertService: JhiAlertService,
        protected accountService: AccountService,
        protected activatedRoute: ActivatedRoute,
        protected router: Router,
        protected eventManager: JhiEventManager,
        protected stateStorageService: StateStorageService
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
        this.inventaireService
            .queryPrestataire({
                prestataireId: this.prestataireId,
                page: this.page - 1,
                size: this.itemsPerPage,
                sort: this.sort()
            })
            .subscribe(
                (res: HttpResponse<IInventaire[]>) => this.paginateInventaires(res.body, res.headers),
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
        this.router.navigate(['/inventaire'], {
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
            '/inventaire',
            {
                page: this.page,
                sort: this.predicate + ',' + (this.reverse ? 'asc' : 'desc')
            }
        ]);
        this.loadAll();
    }

    ngOnInit() {
        this.loadPrestataireByStruture();
        // this.loadAll();
        this.accountService.identity().then(account => {
            this.currentAccount = account;
        });
        this.registerChangeInInventaires();
    }

    ngOnDestroy() {
        this.eventManager.destroy(this.eventSubscriber);
    }

    trackId(index: number, item: IInventaire) {
        return item.id;
    }

    registerChangeInInventaires() {
        this.eventSubscriber = this.eventManager.subscribe('inventaireListModification', response => {
            this.onError(response.content);
            this.loadAll();
        });
    }

    sort() {
        const result = [this.predicate + ',' + (this.reverse ? 'asc' : 'desc')];
        if (this.predicate !== 'id') {
            result.push('id');
        }
        return result;
    }

    protected paginateInventaires(data: IInventaire[], headers: HttpHeaders) {
        this.links = this.parseLinks.parse(headers.get('link'));
        this.totalItems = parseInt(headers.get('X-Total-Count'), 10);
        this.inventaires = data;
    }

    protected onError(errorMessage: string) {
        this.jhiAlertService.error(errorMessage, null, null);
    }

    loadPrestataireByStruture() {
        this.inventaireService.getPrestataireByStructure(this.stateStorageService.getUserInfos().idStructure).subscribe(
            (res: HttpResponse<IPrestataire>) => {
                this.prestataire = res.body;
                if (this.prestataire != null) {
                    this.prestataireId = this.prestataire.id;
                    this.loadAll();
                }

                // console.log("***"+this.prestataire);
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );
    }
}
