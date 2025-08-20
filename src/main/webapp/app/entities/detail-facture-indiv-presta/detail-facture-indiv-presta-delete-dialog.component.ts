import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { JhiEventManager } from 'ng-jhipster';

import { IDetailFactureIndivPresta } from 'app/shared/model/detail-facture-indiv-presta.model';
import { DetailFactureIndivPrestaService } from './detail-facture-indiv-presta.service';

@Component({
    selector: 'jhi-detail-facture-indiv-presta-delete-dialog',
    templateUrl: './detail-facture-indiv-presta-delete-dialog.component.html'
})
export class DetailFactureIndivPrestaDeleteDialogComponent {
    detailFactureIndivPresta: IDetailFactureIndivPresta;

    constructor(
        protected detailFactureIndivPrestaService: DetailFactureIndivPrestaService,
        public activeModal: NgbActiveModal,
        protected eventManager: JhiEventManager
    ) {}

    clear() {
        this.activeModal.dismiss('cancel');
    }

    confirmDelete(id: number) {
        this.detailFactureIndivPrestaService.delete(id).subscribe(response => {
            this.eventManager.broadcast({
                name: 'detailFactureIndivPrestaListModification',
                content: 'Deleted an detailFactureIndivPresta'
            });
            this.activeModal.dismiss(true);
        });
    }
}

@Component({
    selector: 'jhi-detail-facture-indiv-presta-delete-popup',
    template: ''
})
export class DetailFactureIndivPrestaDeletePopupComponent implements OnInit, OnDestroy {
    protected ngbModalRef: NgbModalRef;

    constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ detailFactureIndivPresta }) => {
            setTimeout(() => {
                this.ngbModalRef = this.modalService.open(DetailFactureIndivPrestaDeleteDialogComponent as Component, {
                    size: 'lg',
                    backdrop: 'static'
                });
                this.ngbModalRef.componentInstance.detailFactureIndivPresta = detailFactureIndivPresta;
                this.ngbModalRef.result.then(
                    result => {
                        this.router.navigate(['/detail-facture-indiv-presta', { outlets: { popup: null } }]);
                        this.ngbModalRef = null;
                    },
                    reason => {
                        this.router.navigate(['/detail-facture-indiv-presta', { outlets: { popup: null } }]);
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
