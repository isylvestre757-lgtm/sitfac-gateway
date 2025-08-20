import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { JhiEventManager } from 'ng-jhipster';

import { IFactureGlobale } from 'app/shared/model/facture-globale.model';
import { FactureGlobaleService } from './facture-globale.service';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
    selector: 'jhi-facture-globale-delete-dialog',
    templateUrl: './facture-globale-delete-dialog.component.html'
})
export class FactureGlobaleDeleteDialogComponent {
    factureGlobale: IFactureGlobale;

    constructor(
        protected factureGlobaleService: FactureGlobaleService,
        public activeModal: NgbActiveModal,
        protected eventManager: JhiEventManager
    ) {}

    clear() {
        this.activeModal.dismiss('cancel');
    }

    confirmDelete(id: number) {
        this.factureGlobaleService.delete(id).subscribe(
            response => {
                this.eventManager.broadcast({
                    name: 'factureGlobaleListModification',
                    content: 'Suppréssion facture globale réussie!'
                });
            },
            (res: HttpErrorResponse) => {
                this.eventManager.broadcast({
                    name: 'factureGlobaleListModification',
                    content: 'Echec suppréssion facture globale !'
                });
            }
        );
        this.activeModal.dismiss(true);
    }
}

@Component({
    selector: 'jhi-facture-globale-delete-popup',
    template: ''
})
export class FactureGlobaleDeletePopupComponent implements OnInit, OnDestroy {
    protected ngbModalRef: NgbModalRef;

    constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ factureGlobale }) => {
            setTimeout(() => {
                this.ngbModalRef = this.modalService.open(FactureGlobaleDeleteDialogComponent as Component, {
                    size: 'lg',
                    backdrop: 'static'
                });
                this.ngbModalRef.componentInstance.factureGlobale = factureGlobale;
                this.ngbModalRef.result.then(
                    result => {
                        this.router.navigate(['/facture-globale', { outlets: { popup: null } }]);
                        this.ngbModalRef = null;
                    },
                    reason => {
                        this.router.navigate(['/facture-globale', { outlets: { popup: null } }]);
                        this.ngbModalRef = null;
                    }
                );
            }, 0);
        });
    }

    ngOnDestroy() {
        this.ngbModalRef = null;
    }
}
