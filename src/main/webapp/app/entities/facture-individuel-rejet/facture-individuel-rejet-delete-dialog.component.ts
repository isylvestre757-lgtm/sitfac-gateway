import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { JhiEventManager } from 'ng-jhipster';

import { IFactureIndividuelRejet } from 'app/shared/model/facture-individuel-rejet.model';
import { FactureIndividuelRejetService } from './facture-individuel-rejet.service';

@Component({
    selector: 'jhi-facture-individuel-rejet-delete-dialog',
    templateUrl: './facture-individuel-rejet-delete-dialog.component.html'
})
export class FactureIndividuelRejetDeleteDialogComponent {
    factureIndividuelRejet: IFactureIndividuelRejet;

    constructor(
        protected factureIndividuelRejetService: FactureIndividuelRejetService,
        public activeModal: NgbActiveModal,
        protected eventManager: JhiEventManager
    ) {}

    clear() {
        this.activeModal.dismiss('cancel');
    }

    confirmDelete(id: number) {
        this.factureIndividuelRejetService.delete(id).subscribe(response => {
            this.eventManager.broadcast({
                name: 'factureIndividuelRejetListModification',
                content: 'Deleted an factureIndividuelRejet'
            });
            this.activeModal.dismiss(true);
        });
    }
}

@Component({
    selector: 'jhi-facture-individuel-rejet-delete-popup',
    template: ''
})
export class FactureIndividuelRejetDeletePopupComponent implements OnInit, OnDestroy {
    protected ngbModalRef: NgbModalRef;

    constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ factureIndividuelRejet }) => {
            setTimeout(() => {
                this.ngbModalRef = this.modalService.open(FactureIndividuelRejetDeleteDialogComponent as Component, {
                    size: 'lg',
                    backdrop: 'static'
                });
                this.ngbModalRef.componentInstance.factureIndividuelRejet = factureIndividuelRejet;
                this.ngbModalRef.result.then(
                    result => {
                        this.router.navigate(['/facture-individuel-rejet', { outlets: { popup: null } }]);
                        this.ngbModalRef = null;
                    },
                    reason => {
                        this.router.navigate(['/facture-individuel-rejet', { outlets: { popup: null } }]);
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
