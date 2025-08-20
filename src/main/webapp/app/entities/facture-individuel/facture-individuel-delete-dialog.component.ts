import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { JhiEventManager } from 'ng-jhipster';

import { IFactureIndividuel } from 'app/shared/model/facture-individuel.model';
import { FactureIndividuelService } from './facture-individuel.service';

@Component({
    selector: 'jhi-facture-individuel-delete-dialog',
    templateUrl: './facture-individuel-delete-dialog.component.html'
})
export class FactureIndividuelDeleteDialogComponent {
    factureIndividuel: IFactureIndividuel;

    constructor(
        protected factureIndividuelService: FactureIndividuelService,
        public activeModal: NgbActiveModal,
        protected eventManager: JhiEventManager
    ) {}

    clear() {
        this.activeModal.dismiss('cancel');
    }

    confirmDelete(id: number) {
        this.factureIndividuelService.delete(id).subscribe(response => {
            this.eventManager.broadcast({
                name: 'factureIndividuelListModification',
                content: 'Deleted an factureIndividuel'
            });
            this.activeModal.dismiss(true);
        });
    }
}

@Component({
    selector: 'jhi-facture-individuel-delete-popup',
    template: ''
})
export class FactureIndividuelDeletePopupComponent implements OnInit, OnDestroy {
    protected ngbModalRef: NgbModalRef;

    constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ factureIndividuel }) => {
            setTimeout(() => {
                this.ngbModalRef = this.modalService.open(FactureIndividuelDeleteDialogComponent as Component, {
                    size: 'lg',
                    backdrop: 'static'
                });
                this.ngbModalRef.componentInstance.factureIndividuel = factureIndividuel;
                this.ngbModalRef.result.then(
                    result => {
                        this.router.navigate(['/facture-individuel', { outlets: { popup: null } }]);
                        this.ngbModalRef = null;
                    },
                    reason => {
                        this.router.navigate(['/facture-individuel', { outlets: { popup: null } }]);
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
