import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { JhiEventManager } from 'ng-jhipster';

import { IEntree } from 'app/shared/model/entree.model';
import { EntreeService } from './entree.service';

@Component({
    selector: 'jhi-entree-delete-dialog',
    templateUrl: './entree-delete-dialog.component.html'
})
export class EntreeDeleteDialogComponent {
    entree: IEntree;

    constructor(protected entreeService: EntreeService, public activeModal: NgbActiveModal, protected eventManager: JhiEventManager) {}

    clear() {
        this.activeModal.dismiss('cancel');
    }

    confirmDelete(id: number) {
        this.entreeService.delete(id).subscribe(response => {
            this.eventManager.broadcast({
                name: 'entreeListModification',
                content: 'Deleted an entree'
            });
            this.activeModal.dismiss(true);
        });
    }
}

@Component({
    selector: 'jhi-entree-delete-popup',
    template: ''
})
export class EntreeDeletePopupComponent implements OnInit, OnDestroy {
    protected ngbModalRef: NgbModalRef;

    constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ entree }) => {
            setTimeout(() => {
                this.ngbModalRef = this.modalService.open(EntreeDeleteDialogComponent as Component, { size: 'lg', backdrop: 'static' });
                this.ngbModalRef.componentInstance.entree = entree;
                this.ngbModalRef.result.then(
                    result => {
                        this.router.navigate(['/entree', { outlets: { popup: null } }]);
                        this.ngbModalRef = null;
                    },
                    reason => {
                        this.router.navigate(['/entree', { outlets: { popup: null } }]);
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
