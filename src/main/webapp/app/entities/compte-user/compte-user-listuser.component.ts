import { Component, OnInit, OnDestroy } from '@angular/core';
import { IPersonne } from 'app/shared/model/personne.model';
import { Subscription } from 'rxjs';
import { JhiEventManager, JhiParseLinks, JhiAlertService } from 'ng-jhipster';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpResponse, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { ITEMS_PER_PAGE } from 'app/shared/constants/pagination.constants';
import { StateStorageService } from 'app/core';
import { IUserInfos } from 'app/shared/dto/userInfos';
import { IStructure } from 'app/shared/model/structure.model';
import { CompteUserService } from './compte-user.service';

@Component({
    selector: 'jhi-compte-user-listuser',
    templateUrl: './compte-user-listuser.component.html',
    styles: []
})
export class CompteUserListUserComponent implements OnInit, OnDestroy {
    structure: IStructure;
    isSaving: boolean;
    currentAccount: any;
    personnes: IUserInfos[];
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
    //comptes: IUserInfos[];

    constructor(
        protected compteUserService: CompteUserService,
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
        this.compteUserService.getListAffectationsByStructure(this.structure.id).subscribe(
            (res: HttpResponse<IUserInfos[]>) => {
                //this.comptes = res.body;
                this.paginatePersonnes(res.body, res.headers);
                //if (this.comptes.length === 0)this.comptes = null;
                //console.log('list_comptes: ' + res.body);
            },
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
        this.router.navigate(['/assureur', this.structure, 'listUsers'], {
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
            '/assureur',
            this.structure,
            'listUsers',
            {
                page: this.page,
                sort: this.predicate + ',' + (this.reverse ? 'asc' : 'desc')
            }
        ]);
        this.loadAll();
    }

    ngOnInit() {
        this.id_structure_connect = this.stateStorageService.getUserInfos().idStructure; //ID Structure à afficher
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ structure }) => {
            this.structure = structure;
        });

        this.loadAll();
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

    protected paginatePersonnes(data: IUserInfos[], headers: HttpHeaders) {
        //    this.links = this.parseLinks.parse(headers.get('link'));
        /* this.totalItems = parseInt(headers.get('X-Total-Count'), 10);
      this.queryCount = this.totalItems; */
        this.totalItems = data.length;
        this.queryCount = this.totalItems;
        this.personnes = data;
    }

    protected onError(errorMessage: string) {
        this.jhiAlertService.error(errorMessage, null, null);
    }
}
