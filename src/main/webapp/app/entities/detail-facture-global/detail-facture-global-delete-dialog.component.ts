import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { JhiEventManager } from 'ng-jhipster';

import { IDetailFactureGlobal } from 'app/shared/model/detail-facture-global.model';
import { DetailFactureGlobalService } from './detail-facture-global.service';

@Component({
    selector: 'jhi-detail-facture-global-delete-dialog',
    templateUrl: './detail-facture-global-delete-dialog.component.html'
})
export class DetailFactureGlobalDeleteDialogComponent {
    detailFactureGlobal: IDetailFactureGlobal;

    constructor(
        protected detailFactureGlobalService: DetailFactureGlobalService,
        public activeModal: NgbActiveModal,
        protected eventManager: JhiEventManager
    ) {}

    clear() {
        this.activeModal.dismiss('cancel');
    }

    confirmDelete(id: number) {
        this.detailFactureGlobalService.delete(id).subscribe(response => {
            this.eventManager.broadcast({
                name: 'detailFactureGlobalListModification',
                content: 'Deleted an detailFactureGlobal'
            });
            this.activeModal.dismiss(true);
        });
    }
}

@Component({
    selector: 'jhi-detail-facture-global-delete-popup',
    template: ''
})
export class DetailFactureGlobalDeletePopupComponent implements OnInit, OnDestroy {
    protected ngbModalRef: NgbModalRef;

    constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ detailFactureGlobal }) => {
            setTimeout(() => {
                this.ngbModalRef = this.modalService.open(DetailFactureGlobalDeleteDialogComponent as Component, {
                    size: 'lg',
                    backdrop: 'static'
                });
                this.ngbModalRef.componentInstance.detailFactureGlobal = detailFactureGlobal;
                this.ngbModalRef.result.then(
                    result => {
                        this.router.navigate(['/detail-facture-global', { outlets: { popup: null } }]);
                        this.ngbModalRef = null;
                    },
                    reason => {
                        this.router.navigate(['/detail-facture-global', { outlets: { popup: null } }]);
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
