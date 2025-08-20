import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { JhiEventManager } from 'ng-jhipster';

import { IDetailOrdonnancePresta } from 'app/shared/model/detail-ordonnance-presta.model';
import { DetailOrdonnancePrestaService } from './detail-ordonnance-presta.service';

@Component({
    selector: 'jhi-detail-ordonnance-presta-delete-dialog',
    templateUrl: './detail-ordonnance-presta-delete-dialog.component.html'
})
export class DetailOrdonnancePrestaDeleteDialogComponent {
    detailOrdonnancePresta: IDetailOrdonnancePresta;

    constructor(
        protected detailOrdonnancePrestaService: DetailOrdonnancePrestaService,
        public activeModal: NgbActiveModal,
        protected eventManager: JhiEventManager
    ) {}

    clear() {
        this.activeModal.dismiss('cancel');
    }

    confirmDelete(id: number) {
        this.detailOrdonnancePrestaService.delete(id).subscribe(response => {
            this.eventManager.broadcast({
                name: 'detailOrdonnancePrestaListModification',
                content: 'Deleted an detailOrdonnancePresta'
            });
            this.activeModal.dismiss(true);
        });
    }
}

@Component({
    selector: 'jhi-detail-ordonnance-presta-delete-popup',
    template: ''
})
export class DetailOrdonnancePrestaDeletePopupComponent implements OnInit, OnDestroy {
    protected ngbModalRef: NgbModalRef;

    constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ detailOrdonnancePresta }) => {
            setTimeout(() => {
                this.ngbModalRef = this.modalService.open(DetailOrdonnancePrestaDeleteDialogComponent as Component, {
                    size: 'lg',
                    backdrop: 'static'
                });
                this.ngbModalRef.componentInstance.detailOrdonnancePresta = detailOrdonnancePresta;
                this.ngbModalRef.result.then(
                    result => {
                        this.router.navigate(['/detail-ordonnance-presta', { outlets: { popup: null } }]);
                        this.ngbModalRef = null;
                    },
                    reason => {
                        this.router.navigate(['/detail-ordonnance-presta', { outlets: { popup: null } }]);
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
