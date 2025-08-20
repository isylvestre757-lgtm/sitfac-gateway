import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { JhiEventManager } from 'ng-jhipster';

import { IOrdonnance } from 'app/shared/model/ordonnance.model';
import { OrdonnanceService } from './ordonnance.service';

@Component({
    selector: 'jhi-ordonnance-delete-dialog',
    templateUrl: './ordonnance-delete-dialog.component.html'
})
export class OrdonnanceDeleteDialogComponent {
    ordonnance: IOrdonnance;

    constructor(
        protected ordonnanceService: OrdonnanceService,
        public activeModal: NgbActiveModal,
        protected eventManager: JhiEventManager
    ) {}

    clear() {
        this.activeModal.dismiss('cancel');
    }

    confirmDelete(id: number) {
        this.ordonnanceService.delete(id).subscribe(response => {
            this.eventManager.broadcast({
                name: 'ordonnanceListModification',
                content: 'Deleted an ordonnance'
            });
            this.activeModal.dismiss(true);
        });
    }
}

@Component({
    selector: 'jhi-ordonnance-delete-popup',
    template: ''
})
export class OrdonnanceDeletePopupComponent implements OnInit, OnDestroy {
    protected ngbModalRef: NgbModalRef;

    constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ ordonnance }) => {
            setTimeout(() => {
                this.ngbModalRef = this.modalService.open(OrdonnanceDeleteDialogComponent as Component, { size: 'lg', backdrop: 'static' });
                this.ngbModalRef.componentInstance.ordonnance = ordonnance;
                this.ngbModalRef.result.then(
                    result => {
                        this.router.navigate(['/ordonnance', { outlets: { popup: null } }]);
                        this.ngbModalRef = null;
                    },
                    reason => {
                        this.router.navigate(['/ordonnance', { outlets: { popup: null } }]);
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
