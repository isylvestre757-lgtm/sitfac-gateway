import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { JhiEventManager } from 'ng-jhipster';

import { IDetailOrdonnance } from 'app/shared/model/detail-ordonnance.model';
import { DetailOrdonnanceService } from './detail-ordonnance.service';

@Component({
    selector: 'jhi-detail-ordonnance-delete-dialog',
    templateUrl: './detail-ordonnance-delete-dialog.component.html'
})
export class DetailOrdonnanceDeleteDialogComponent {
    detailOrdonnance: IDetailOrdonnance;

    constructor(
        protected detailOrdonnanceService: DetailOrdonnanceService,
        public activeModal: NgbActiveModal,
        protected eventManager: JhiEventManager
    ) {}

    clear() {
        this.activeModal.dismiss('cancel');
    }

    confirmDelete(id: number) {
        this.detailOrdonnanceService.delete(id).subscribe(response => {
            this.eventManager.broadcast({
                name: 'detailOrdonnanceListModification',
                content: 'Deleted an detailOrdonnance'
            });
            this.activeModal.dismiss(true);
        });
    }
}

@Component({
    selector: 'jhi-detail-ordonnance-delete-popup',
    template: ''
})
export class DetailOrdonnanceDeletePopupComponent implements OnInit, OnDestroy {
    protected ngbModalRef: NgbModalRef;

    constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ detailOrdonnance }) => {
            setTimeout(() => {
                this.ngbModalRef = this.modalService.open(DetailOrdonnanceDeleteDialogComponent as Component, {
                    size: 'lg',
                    backdrop: 'static'
                });
                this.ngbModalRef.componentInstance.detailOrdonnance = detailOrdonnance;
                this.ngbModalRef.result.then(
                    result => {
                        this.router.navigate(['/detail-ordonnance', { outlets: { popup: null } }]);
                        this.ngbModalRef = null;
                    },
                    reason => {
                        this.router.navigate(['/detail-ordonnance', { outlets: { popup: null } }]);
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
