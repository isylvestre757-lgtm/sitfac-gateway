import { Component, OnInit, OnDestroy } from '@angular/core';
import { HttpErrorResponse, HttpHeaders, HttpResponse } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { JhiEventManager, JhiParseLinks, JhiAlertService } from 'ng-jhipster';
import { AccountService, StateStorageService } from 'app/core';

import { ITEMS_PER_PAGE } from 'app/shared';
import { ConventionUdamService } from './convention-udam.service';
import { NgbDateFRParserFormatter } from 'app/shared/util/dateformat';
import { NgbDateParserFormatter, NgbDatepickerConfig, NgbCalendar, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { IConventionPretty } from 'app/shared/model/convention-pretty.model';

@Component({
    selector: 'jhi-convention',
    templateUrl: './convention-udam.component.html',
    providers: [{ provide: NgbDateParserFormatter, useClass: NgbDateFRParserFormatter }]
})
export class ConventionUdamComponent implements OnInit, OnDestroy {
    currentAccount: any;
    conventions: IConventionPretty[];
    error: any;
    success: any;
    eventSubscriber: Subscription;
    eventSubscriberUpdate: Subscription;
    eventSubscriberCreate: Subscription;
    routeData: any;
    links: any;
    totalItems: any;
    itemsPerPage: any;
    page: any;
    predicate: any;
    previousPage: any;
    reverse: any;
    pageSize: number;
    ngbModalRef: NgbModalRef;

    constructor(
        protected conventionService: ConventionUdamService,
        protected parseLinks: JhiParseLinks,
        protected jhiAlertService: JhiAlertService,
        protected accountService: AccountService,
        protected activatedRoute: ActivatedRoute,
        protected router: Router,
        protected eventManager: JhiEventManager,
        private stateStorageService: StateStorageService,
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

    ngOnInit() {
        this.loadAll();
        this.accountService.identity().then(account => {
            this.currentAccount = account;
        });
        this.registerChangeInConventions();

        this.eventManager.subscribe('createConventionSuccess', msg => {
            console.log('createConventionSuccess :::::::::::::::', msg.content);
            this.onSuccess(msg.content);
            this.loadAll();
        });

        this.eventManager.subscribe('updateConventionSuccess', msg => {
            console.log('updateConventionSuccess +++++++++++++++', msg.content);
            this.onSuccess(msg.content);
            this.loadAll();
        });
    }

    loadAll() {
        this.conventionService
            .queryByPrestataire({
                prestataireId: this.stateStorageService.getUserInfos().idStructure,
                page: this.page - 1,
                size: this.itemsPerPage,
                sort: this.sort()
            })
            .subscribe(
                (res: HttpResponse<IConventionPretty[]>) => this.paginateConventions(res.body, res.headers),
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
        this.router.navigate(['/convention'], {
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
            '/convention',
            {
                page: this.page,
                sort: this.predicate + ',' + (this.reverse ? 'asc' : 'desc')
            }
        ]);
        this.loadAll();
    }

    ngOnDestroy() {
        this.eventManager.destroy(this.eventSubscriber);
    }

    trackId(index: number, item: IConventionPretty) {
        return item.id;
    }

    registerChangeInConventions() {
        this.eventSubscriber = this.eventManager.subscribe('conventionListModification', response => {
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

    protected paginateConventions(data: IConventionPretty[], headers: HttpHeaders) {
        this.links = this.parseLinks.parse(headers.get('link'));
        this.totalItems = parseInt(headers.get('X-Total-Count'), 10);
        this.conventions = data;
    }

    protected onError(errorMessage: string) {
        this.jhiAlertService.error(errorMessage, null, null);
    }

    protected onSuccess(succesMessage: string) {
        this.jhiAlertService.success(succesMessage, null, null);
    }
}
