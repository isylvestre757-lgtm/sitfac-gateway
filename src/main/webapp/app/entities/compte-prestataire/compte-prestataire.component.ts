import { Component, OnInit, OnDestroy } from '@angular/core';
import { IPersonne } from 'app/shared/model/personne.model';
import { Subscription } from 'rxjs';
import { JhiEventManager, JhiParseLinks, JhiAlertService } from 'ng-jhipster';
import { ComptePrestataireService } from './compte-prestataire.service';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpResponse, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { ITEMS_PER_PAGE } from 'app/shared/constants/pagination.constants';
import { StateStorageService } from 'app/core';
import { IUserTab } from 'app/shared/model/userTab.model';

@Component({
    selector: 'jhi-compte-prestataire',
    templateUrl: './compte-prestataire.component.html',
    styleUrls: ['./compte-prestataire.scss']
})
export class ComptePrestataireComponent implements OnInit, OnDestroy {
    currentAccount: any;
    personnes: IUserTab[];
    error: any;
    success: any;
    eventSubscriber: Subscription;
    routeData: any;
    links: any;
    totalItems: any;
    queryCount: any;
    itemsPerPage: any;
    page: any;
    predicate: any;
    previousPage: any;
    reverse: any;
    id_structure_connect: number;
    motCles: string;

    constructor(
        protected comptePrestataireService: ComptePrestataireService,
        protected parseLinks: JhiParseLinks,
        protected jhiAlertService: JhiAlertService,
        protected activatedRoute: ActivatedRoute,
        protected router: Router,
        private stateStorageService: StateStorageService,
        protected eventManager: JhiEventManager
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
        this.comptePrestataireService
            .queryPersonnesGestamByMotcles(this.motCles, {
                page: this.page - 1,
                size: this.itemsPerPage,
                sort: this.sort()
            })
            .subscribe(
                (res: HttpResponse<IUserTab[]>) => this.paginatePersonnes(res.body, res.headers),
                (res: HttpErrorResponse) => this.onError(res.message)
            );
    }
    Y;

    loadPage(page: number) {
        if (page !== this.previousPage) {
            this.previousPage = page;
            this.transition();
        }
    }

    transition() {
        this.router.navigate(['/compte-prestataire'], {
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
            '/compte-prestataire',
            {
                page: this.page,
                sort: this.predicate + ',' + (this.reverse ? 'asc' : 'desc')
            }
        ]);
        this.loadAll();
    }

    ngOnInit() {
        this.id_structure_connect = this.stateStorageService.getUserInfos().idStructure; //ID Structure à afficher
        this.motCles = '';
        this.loadAll();
        /* this.accountService.identity().then(account => {
          this.currentAccount = account;
      }); */
        this.registerChangeInPersonnes();
    }

    ngOnDestroy() {
        this.eventManager.destroy(this.eventSubscriber);
    }

    trackId(index: number, item: IPersonne) {
        return item.id;
    }

    registerChangeInPersonnes() {
        this.eventSubscriber = this.eventManager.subscribe('personneListModification', response => this.loadAll());
    }

    sort() {
        const result = [this.predicate + ',' + (this.reverse ? 'asc' : 'desc')];
        if (this.predicate !== 'id') {
            result.push('id');
        }
        return result;
    }

    previousState() {
        window.history.back();
    }

    recherche() {
        this.loadAll();
    }
    protected paginatePersonnes(data: IPersonne[], headers: HttpHeaders) {
        this.links = this.parseLinks.parse(headers.get('link'));
        this.totalItems = parseInt(headers.get('X-Total-Count'), 10);
        this.queryCount = this.totalItems;
        /* this.totalItems = data.length;
        this.queryCount = this.totalItems; */
        this.personnes = data;
    }

    protected onError(errorMessage: string) {
        this.jhiAlertService.error(errorMessage, null, null);
    }
}
