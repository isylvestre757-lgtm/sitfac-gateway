import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { JhiEventManager } from 'ng-jhipster';

import { IFactureIndivSortie } from 'app/shared/model/facture-indiv-sortie.model';
import { FactureIndivSortieService } from './facture-indiv-sortie.service';

@Component({
    selector: 'jhi-facture-indiv-sortie-delete-dialog',
    templateUrl: './facture-indiv-sortie-delete-dialog.component.html'
})
export class FactureIndivSortieDeleteDialogComponent {
    factureIndivSortie: IFactureIndivSortie;

    constructor(
        protected factureIndivSortieService: FactureIndivSortieService,
        public activeModal: NgbActiveModal,
        protected eventManager: JhiEventManager
    ) {}

    clear() {
        this.activeModal.dismiss('cancel');
    }

    confirmDelete(id: number) {
        this.factureIndivSortieService.delete(id).subscribe(response => {
            this.eventManager.broadcast({
                name: 'factureIndivSortieListModification',
                content: 'Deleted an factureIndivSortie'
            });
            this.activeModal.dismiss(true);
        });
    }
}

@Component({
    selector: 'jhi-facture-indiv-sortie-delete-popup',
    template: ''
})
export class FactureIndivSortieDeletePopupComponent implements OnInit, OnDestroy {
    protected ngbModalRef: NgbModalRef;

    constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ factureIndivSortie }) => {
            setTimeout(() => {
                this.ngbModalRef = this.modalService.open(FactureIndivSortieDeleteDialogComponent as Component, {
                    size: 'lg',
                    backdrop: 'static'
                });
                this.ngbModalRef.componentInstance.factureIndivSortie = factureIndivSortie;
                this.ngbModalRef.result.then(
                    result => {
                        this.router.navigate(['/facture-indiv-sortie', { outlets: { popup: null } }]);
                        this.ngbModalRef = null;
                    },
                    reason => {
                        this.router.navigate(['/facture-indiv-sortie', { outlets: { popup: null } }]);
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
