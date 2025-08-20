import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { JhiEventManager } from 'ng-jhipster';

import { IFactureindividuellePathologie } from 'app/shared/model/factureindividuelle-pathologie.model';
import { FactureindividuellePathologieService } from './factureindividuelle-pathologie.service';

@Component({
    selector: 'jhi-factureindividuelle-pathologie-delete-dialog',
    templateUrl: './factureindividuelle-pathologie-delete-dialog.component.html'
})
export class FactureindividuellePathologieDeleteDialogComponent {
    factureindividuellePathologie: IFactureindividuellePathologie;

    constructor(
        protected factureindividuellePathologieService: FactureindividuellePathologieService,
        public activeModal: NgbActiveModal,
        protected eventManager: JhiEventManager
    ) {}

    clear() {
        this.activeModal.dismiss('cancel');
    }

    confirmDelete(id: number) {
        this.factureindividuellePathologieService.delete(id).subscribe(response => {
            this.eventManager.broadcast({
                name: 'factureindividuellePathologieListModification',
                content: 'Deleted an factureindividuellePathologie'
            });
            this.activeModal.dismiss(true);
        });
    }
}

@Component({
    selector: 'jhi-factureindividuelle-pathologie-delete-popup',
    template: ''
})
export class FactureindividuellePathologieDeletePopupComponent implements OnInit, OnDestroy {
    protected ngbModalRef: NgbModalRef;

    constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ factureindividuellePathologie }) => {
            setTimeout(() => {
                this.ngbModalRef = this.modalService.open(FactureindividuellePathologieDeleteDialogComponent as Component, {
                    size: 'lg',
                    backdrop: 'static'
                });
                this.ngbModalRef.componentInstance.factureindividuellePathologie = factureindividuellePathologie;
                this.ngbModalRef.result.then(
                    result => {
                        this.router.navigate(['/factureindividuelle-pathologie', { outlets: { popup: null } }]);
                        this.ngbModalRef = null;
                    },
                    reason => {
                        this.router.navigate(['/factureindividuelle-pathologie', { outlets: { popup: null } }]);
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
