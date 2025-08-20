import { OnInit, Component } from '@angular/core';
import { DetailFactureIndivPrestaService } from '../detail-facture-indiv-presta';
import { HttpResponse, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { IDetailFactureIndivPresta } from 'app/shared/model/detail-facture-indiv-presta.model';
import { JhiAlertService, JhiParseLinks, JhiEventManager } from 'ng-jhipster';
import { Subscription } from 'rxjs';
import { ITEMS_PER_PAGE } from 'app/shared';
import { ActivatedRoute, Router } from '@angular/router';
import { DatePipe } from '@angular/common';

@Component({
    selector: 'jhi-dashbord',
    templateUrl: './situation-globale-activite.component.html'
})
export class SituationGlobaleActiviteComponent implements OnInit {
    currentAccount: any;
    detailFactureIndivPrestas: IDetailFactureIndivPresta[];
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

    dateDebut: string;
    dateFin: String;

    prestataireId: any;

    constructor(
        protected detailFactureIndivPrestaService: DetailFactureIndivPrestaService,
        protected parseLinks: JhiParseLinks,
        protected activatedRoute: ActivatedRoute,
        protected jhiAlertService: JhiAlertService,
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

    ngOnInit() {
        this.prestataireId = 1;
        this.dateRechercher();
        this.recherche();
    }

    sort() {
        const result = [this.predicate + ',' + (this.reverse ? 'asc' : 'desc')];
        if (this.predicate !== 'id') {
            result.push('id');
        }
        return result;
    }

    protected onError(errorMessage: string) {
        this.jhiAlertService.error(errorMessage, null, null);
    }

    dateRechercher() {
        const dateFormat = 'yyyy-MM-dd';
        // Today + 1 day - needed if the current day must be included
        const today: Date = new Date();
        const previousDate: Date = new Date();
        today.setDate(today.getDate());
        previousDate.setDate(previousDate.getDate() - 1);
        const date = new Date(today.getFullYear(), today.getMonth(), today.getDate());
        const dateBefore = new Date(previousDate.getFullYear(), previousDate.getMonth(), previousDate.getDate());
        this.dateDebut = this.datePipe.transform(dateBefore, dateFormat);
        this.dateFin = this.datePipe.transform(date, dateFormat);
    }

    recherche() {
        console.log(this.dateDebut + ' - ' + this.dateFin);
        this.detailFactureIndivPrestaService
            .getSituationGlobale(this.prestataireId, this.dateDebut, this.dateFin, {
                page: this.page - 1,
                size: this.itemsPerPage,
                sort: this.sort()
            })
            .subscribe(
                (res: HttpResponse<IDetailFactureIndivPresta[]>) => {
                    this.paginateFactureIndiv(res.body, res.headers);
                },
                (res: HttpErrorResponse) => this.onError(res.message)
            );
    }

    protected paginateFactureIndiv(data: IDetailFactureIndivPresta[], headers: HttpHeaders) {
        this.links = this.parseLinks.parse(headers.get('link'));
        this.totalItems = parseInt(headers.get('X-Total-Count'), 10);
        this.detailFactureIndivPrestas = data;
    }

    loadPage(page: number) {
        if (page !== this.previousPage) {
            this.previousPage = page;
            this.transition();
        }
    }

    transition() {
        this.router.navigate(['/facture-individuel/situation-activite-globale'], {
            queryParams: {
                page: this.page,
                size: this.itemsPerPage,
                sort: this.predicate + ',' + (this.reverse ? 'asc' : 'desc')
            }
        });
        this.recherche();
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
        this.recherche();
    }

    trackId(index: number, item: IDetailFactureIndivPresta) {
        return item.id;
    }

    registerChangeInSorties() {
        this.eventSubscriber = this.eventManager.subscribe('sortieListModification', response => this.recherche());
    }
}
