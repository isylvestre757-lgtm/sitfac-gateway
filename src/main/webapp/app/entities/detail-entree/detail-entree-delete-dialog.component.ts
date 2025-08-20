import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { JhiEventManager } from 'ng-jhipster';

import { IDetailEntree } from 'app/shared/model/detail-entree.model';
import { DetailEntreeService } from './detail-entree.service';

@Component({
    selector: 'jhi-detail-entree-delete-dialog',
    templateUrl: './detail-entree-delete-dialog.component.html'
})
export class DetailEntreeDeleteDialogComponent {
    detailEntree: IDetailEntree;

    constructor(
        protected detailEntreeService: DetailEntreeService,
        public activeModal: NgbActiveModal,
        protected eventManager: JhiEventManager
    ) {}

    clear() {
        this.activeModal.dismiss('cancel');
    }

    confirmDelete(id: number) {
        this.detailEntreeService.delete(id).subscribe(response => {
            this.eventManager.broadcast({
                name: 'detailEntreeListModification',
                content: 'Deleted an detailEntree'
            });
            this.activeModal.dismiss(true);
        });
    }
}

@Component({
    selector: 'jhi-detail-entree-delete-popup',
    template: ''
})
export class DetailEntreeDeletePopupComponent implements OnInit, OnDestroy {
    protected ngbModalRef: NgbModalRef;

    constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ detailEntree }) => {
            setTimeout(() => {
                this.ngbModalRef = this.modalService.open(DetailEntreeDeleteDialogComponent as Component, {
                    size: 'lg',
                    backdrop: 'static'
                });
                this.ngbModalRef.componentInstance.detailEntree = detailEntree;
                this.ngbModalRef.result.then(
                    result => {
                        this.router.navigate(['/detail-entree', { outlets: { popup: null } }]);
                        this.ngbModalRef = null;
                    },
                    reason => {
                        this.router.navigate(['/detail-entree', { outlets: { popup: null } }]);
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
