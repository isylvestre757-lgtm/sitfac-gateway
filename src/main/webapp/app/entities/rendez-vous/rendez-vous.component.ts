import { Component, OnInit, OnDestroy } from '@angular/core';
import { HttpErrorResponse, HttpHeaders, HttpResponse } from '@angular/common/http';
import { ActivatedRoute, Router } from '@angular/router';
import { Subscription, Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { JhiEventManager, JhiParseLinks, JhiAlertService } from 'ng-jhipster';

import { IRendezVous } from 'app/shared/model/sitfac/rendez-vous.model';
import { AccountService, StateStorageService } from 'app/core';

import { ITEMS_PER_PAGE } from 'app/shared';
import { RendezVousService } from './rendez-vous.service';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { RendezVousUpdateEtatComponent } from './rendez-vous-update-etat.component';
import { IResponse } from 'app/shared/model/response';

@Component({
    selector: 'jhi-rendez-vous',
    templateUrl: './rendez-vous.component.html'
})
export class RendezVousComponent implements OnInit, OnDestroy {
    currentAccount: any;
    rendezVous: IRendezVous[];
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

    motCles: string;
    dateDebut: string;
    dateFin: string;

    modalRef: any;

    constructor(
        private modalService: NgbModal,
        private stateStorageService: StateStorageService,
        protected rendezVousService: RendezVousService,
        protected parseLinks: JhiParseLinks,
        protected jhiAlertService: JhiAlertService,
        protected accountService: AccountService,
        protected activatedRoute: ActivatedRoute,
        protected router: Router,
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
        this.rendezVousService
            .queryByStructureAndMotcles(this.stateStorageService.getUserInfos().codeStructure, this.motCles, this.dateDebut, this.dateFin, {
                page: this.page - 1,
                size: this.itemsPerPage,
                sort: this.sort()
            })
            .subscribe(
                (res: HttpResponse<IRendezVous[]>) => this.paginateRendezVous(res.body, res.headers),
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
        this.router.navigate(['/rendez-vous/structure/mot-cles'], {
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
            '/rendez-vous',
            {
                page: this.page,
                sort: this.predicate + ',' + (this.reverse ? 'asc' : 'desc')
            }
        ]);
        this.loadAll();
    }

    ngOnInit() {
        this.motCles = '';
        this.dateDebut = '';
        this.dateFin = '';
        this.loadAll();
        this.accountService.identity().then(account => {
            this.currentAccount = account;
        });
        this.registerChangeInRendezVous();
    }

    ngOnDestroy() {
        this.eventManager.destroy(this.eventSubscriber);
    }

    trackId(index: number, item: IRendezVous) {
        return item.id;
    }

    registerChangeInRendezVous() {
        this.eventSubscriber = this.eventManager.subscribe('rendezVousListModification', response => this.loadAll());
    }

    sort() {
        const result = [this.predicate + ',' + (this.reverse ? 'asc' : 'desc')];
        if (this.predicate !== 'id') {
            result.push('id');
        }
        return result;
    }

    protected paginateRendezVous(data: IRendezVous[], headers: HttpHeaders) {
        this.links = this.parseLinks.parse(headers.get('link'));
        this.totalItems = parseInt(headers.get('X-Total-Count'), 10);
        this.rendezVous = data;
    }

    protected onError(errorMessage: string) {
        this.jhiAlertService.error(errorMessage, null, null);
    }
    recherche() {
        this.loadAll();
    }

    updateRendezVous(rv: IRendezVous, status: number): NgbModalRef {
        this.modalRef = this.modalService.open(RendezVousUpdateEtatComponent);
        const contentComponentInstance = this.modalRef.componentInstance;
        if (status === 1) {
            contentComponentInstance.titre = 'Confirmation rendez-vous';
            contentComponentInstance.message = 'Voulez-vous vraiment confirmer ce rendez-vous ?';
        } else {
            contentComponentInstance.titre = 'Rejet rendez-vous';
            contentComponentInstance.message = 'Voulez-vous vraiment rejeter ce rendez-vous ?';
        }
        contentComponentInstance.rv = rv;
        // contentComponentInstance.titulairePrincipal = this.titulairePrincipal;

        this.modalRef.componentInstance.clickevent.subscribe(emit => {
            if (emit === 'success update etat') {
                let motif: string;
                motif = this.modalRef.componentInstance.motif;
                rv.status = status;
                this.subscribeToUpdateEtatAdherentResponse(this.rendezVousService.updateEtatRendezVous(rv));
            }
        });
        return this.modalRef;
    }

    // Update Etat adherent
    protected subscribeToUpdateEtatAdherentResponse(result: Observable<HttpResponse<IResponse>>) {
        result.subscribe(
            (res: HttpResponse<IResponse>) => this.onUpdateEtatAdherentSuccess(res.body),
            (res: any) => this.onUpdateEtatAdherentError(res.error.errorKey !== undefined ? res.error.errorKey : null)
        );
    }

    protected onUpdateEtatAdherentSuccess(response: IResponse) {
        this.modalRef.dismiss();
        if (response.status) {
            this.jhiAlertService.success(response.msg, null, null);
            for (let rv of this.rendezVous) {
                if (rv.id === response.data.id) {
                    rv = response.data;
                    break;
                }
            }
        } else {
            this.jhiAlertService.success(response.msg, null, null);
        }
    }

    protected onUpdateEtatAdherentError(msg: string) {
        if (msg === 'ECHEC_CHANGEMENT_ETAT') {
            this.jhiAlertService.error('Assuré introuvable.', null, null);
        } else {
            this.jhiAlertService.error('Vérifiez les informations saisies.', null, null);
        }
        this.modalRef.componentInstance.isSaving = false;
    }
}
