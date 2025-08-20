import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { JhiEventManager } from 'ng-jhipster';

import { IPrestationProduit } from 'app/shared/model/prestation-produit.model';
import { PrestationProduitService } from './prestation-produit.service';

@Component({
    selector: 'jhi-prestation-produit-delete-dialog',
    templateUrl: './prestation-produit-delete-dialog.component.html'
})
export class PrestationProduitDeleteDialogComponent {
    prestationProduit: IPrestationProduit;

    constructor(
        protected prestationProduitService: PrestationProduitService,
        public activeModal: NgbActiveModal,
        protected eventManager: JhiEventManager
    ) {}

    clear() {
        this.activeModal.dismiss('cancel');
    }

    confirmDelete(id: number) {
        this.prestationProduitService.delete(id).subscribe(response => {
            this.eventManager.broadcast({
                name: 'prestationProduitListModification',
                content: 'Deleted an prestationProduit'
            });
            this.activeModal.dismiss(true);
        });
    }
}

@Component({
    selector: 'jhi-prestation-produit-delete-popup',
    template: ''
})
export class PrestationProduitDeletePopupComponent implements OnInit, OnDestroy {
    protected ngbModalRef: NgbModalRef;

    constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ prestationProduit }) => {
            setTimeout(() => {
                this.ngbModalRef = this.modalService.open(PrestationProduitDeleteDialogComponent as Component, {
                    size: 'lg',
                    backdrop: 'static'
                });
                this.ngbModalRef.componentInstance.prestationProduit = prestationProduit;
                this.ngbModalRef.result.then(
                    result => {
                        this.router.navigate(['/prestation-produit', { outlets: { popup: null } }]);
                        this.ngbModalRef = null;
                    },
                    reason => {
                        this.router.navigate(['/prestation-produit', { outlets: { popup: null } }]);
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
