import { Component, OnInit, OnDestroy } from '@angular/core';
import { Subscription } from 'rxjs';
import { JhiEventManager, JhiParseLinks, JhiAlertService } from 'ng-jhipster';
import { CompteUserService } from '../compte-user/compte-user.service';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpResponse, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { ITEMS_PER_PAGE } from 'app/shared/constants/pagination.constants';
import { StateStorageService } from 'app/core';
import { IUserInfos } from 'app/shared/dto/userInfos';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { CompteUserDeleteDialogComponent } from '../compte-user/compte-user-delete-dialog.component';
import { ComptePrestataireService } from './compte-prestataire.service';

@Component({
    selector: 'jhi-compte-prestataire-list',
    templateUrl: './compte-prestataire-list.component.html',
    styles: []
})
export class ComptePrestataireListComponent implements OnInit, OnDestroy {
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

    protected ngbModalRef: NgbModalRef;

    constructor(
        protected comptePrestataireService: ComptePrestataireService,
        protected parseLinks: JhiParseLinks,
        protected jhiAlertService: JhiAlertService,
        protected activatedRoute: ActivatedRoute,
        protected router: Router,
        protected eventManager: JhiEventManager,
        private stateStorageService: StateStorageService,
        protected modalService: NgbModal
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
            .queryPersonnePrestataire({
                structureId: this.stateStorageService.getUserInfos().idStructure,
                page: this.page - 1,
                size: this.itemsPerPage,
                sort: this.sort()
            })
            .subscribe(
                (res: HttpResponse<IUserInfos[]>) => this.paginatePersonnes(res.body, res.headers),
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
        this.router.navigate(['/compte-user'], {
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
            '/compte-user',
            {
                page: this.page,
                sort: this.predicate + ',' + (this.reverse ? 'asc' : 'desc')
            }
        ]);
        this.loadAll();
    }

    ngOnInit() {
        this.loadAll();
        /* this.accountService.identity().then(account => {
          this.currentAccount = account;
      }); */
        this.registerChangeInPersonnes();
    }

    ngOnDestroy() {
        this.eventManager.destroy(this.eventSubscriber);
    }

    trackId(index: number, item: IUserInfos) {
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
        this.links = this.parseLinks.parse(headers.get('link'));
        this.totalItems = parseInt(headers.get('X-Total-Count'), 10);
        this.queryCount = this.totalItems;
        this.personnes = data;
    }

    protected onError(errorMessage: string) {
        this.jhiAlertService.error(errorMessage, null, null);
    }

    deletePersonne(personne) {
        console.log(' !!!!!!!!!!!!!!!!! ', personne);
        this.ngbModalRef = this.modalService.open(CompteUserDeleteDialogComponent as Component, { size: 'lg', backdrop: 'static' });
        this.ngbModalRef.componentInstance.personne = personne;
        this.ngbModalRef.result.then(
            result => {
                this.router.navigate([{ outlets: { popup: null } }]);
                this.ngbModalRef = null;
            },
            reason => {
                this.router.navigate([{ outlets: { popup: null } }]);
                this.ngbModalRef = null;
            }
        );
    }
}
