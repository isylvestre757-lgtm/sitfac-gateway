import { Component, OnInit, OnDestroy } from '@angular/core';
import { HttpErrorResponse, HttpHeaders, HttpResponse } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { JhiEventManager, JhiParseLinks, JhiAlertService } from 'ng-jhipster';

import { ITarif } from 'app/shared/model/tarif.model';
import { AccountService, StateStorageService } from 'app/core';

import { ITEMS_PER_PAGE } from 'app/shared';
import { TarifService } from './tarif.service';
import { PrestataireService } from '../prestataire';
import { IPrestataire } from 'app/shared/model/prestataire.model';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { TarifDeleteDialogComponent } from './tarif-delete-dialog.component';

@Component({
    selector: 'jhi-tarif',
    templateUrl: './tarif.component.html'
})
export class TarifComponent implements OnInit, OnDestroy {
    currentAccount: any;
    tarifs: ITarif[];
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
    ngbModalRef: NgbModalRef;

    prestataire: IPrestataire;
    prestataireId: number;
    structureId: number;

    constructor(
        protected tarifService: TarifService,
        protected parseLinks: JhiParseLinks,
        protected jhiAlertService: JhiAlertService,
        protected accountService: AccountService,
        protected activatedRoute: ActivatedRoute,
        protected router: Router,
        protected eventManager: JhiEventManager,
        protected prestataireService: PrestataireService,
        protected stateStorageService: StateStorageService,
        private modalService: NgbModal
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
        this.tarifService
            .queryByPrestataire(this.prestataireId, {
                page: this.page - 1,
                size: this.itemsPerPage,
                sort: this.sort()
            })
            .subscribe(
                (res: HttpResponse<ITarif[]>) => this.paginateTarifs(res.body, res.headers),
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
        this.router.navigate(['/tarif'], {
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
            '/tarif',
            {
                page: this.page,
                sort: this.predicate + ',' + (this.reverse ? 'asc' : 'desc')
            }
        ]);
        this.loadAll();
    }

    loadPrestataire() {
        this.prestataireService.queryPrestatairesByStructure(this.stateStorageService.getUserInfos().idStructure).subscribe(
            (res: HttpResponse<IPrestataire>) => {
                this.prestataire = res.body;
                this.prestataireId = this.prestataire.id;
                this.loadAll();
                console.log('prestaId ', this.prestataireId);
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );
    }

    ngOnInit() {
        this.loadPrestataire();

        this.accountService.identity().then(account => {
            this.currentAccount = account;
        });

        this.registerChangeInTarifs();
    }

    ngOnDestroy() {
        this.eventManager.destroy(this.eventSubscriber);
    }

    trackId(index: number, item: ITarif) {
        return item.id;
    }

    registerChangeInTarifs() {
        this.eventSubscriber = this.eventManager.subscribe('tarifListModification', response => this.loadAll());
    }

    sort() {
        const result = [this.predicate + ',' + (this.reverse ? 'asc' : 'desc')];
        if (this.predicate !== 'id') {
            result.push('id');
        }
        return result;
    }

    protected paginateTarifs(data: ITarif[], headers: HttpHeaders) {
        this.links = this.parseLinks.parse(headers.get('link'));
        this.totalItems = parseInt(headers.get('X-Total-Count'), 10);
        this.tarifs = data;
    }

    protected onError(errorMessage: string) {
        this.jhiAlertService.error(errorMessage, null, null);
    }

    deleteTarif(tarif: ITarif) {
        this.ngbModalRef = this.modalService.open(TarifDeleteDialogComponent as Component, {
            size: 'lg',
            backdrop: 'static'
        });
        this.ngbModalRef.componentInstance.tarif = tarif;
        this.ngbModalRef.result.then(
            result => {
                this.ngbModalRef = null;
            },
            reason => {
                this.ngbModalRef = null;
            }
        );

        this.ngbModalRef;
    }
}
