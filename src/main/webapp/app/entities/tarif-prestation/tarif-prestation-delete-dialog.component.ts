import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { JhiEventManager } from 'ng-jhipster';

import { ITarifPrestation } from 'app/shared/model/tarif-prestation.model';
import { TarifPrestationService } from './tarif-prestation.service';

@Component({
    selector: 'jhi-tarif-prestation-delete-dialog',
    templateUrl: './tarif-prestation-delete-dialog.component.html'
})
export class TarifPrestationDeleteDialogComponent {
    tarifPrestation: ITarifPrestation;

    constructor(
        protected tarifPrestationService: TarifPrestationService,
        public activeModal: NgbActiveModal,
        protected eventManager: JhiEventManager
    ) {}

    clear() {
        this.activeModal.dismiss('cancel');
    }

    confirmDelete(id: number) {
        this.tarifPrestationService.delete(id).subscribe(response => {
            this.eventManager.broadcast({
                name: 'tarifPrestationListModification',
                content: 'Deleted an tarifPrestation'
            });
            this.activeModal.dismiss(true);
        });
    }
}

@Component({
    selector: 'jhi-tarif-prestation-delete-popup',
    template: ''
})
export class TarifPrestationDeletePopupComponent implements OnInit, OnDestroy {
    protected ngbModalRef: NgbModalRef;

    constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ tarifPrestation }) => {
            setTimeout(() => {
                this.ngbModalRef = this.modalService.open(TarifPrestationDeleteDialogComponent as Component, {
                    size: 'lg',
                    backdrop: 'static'
                });
                this.ngbModalRef.componentInstance.tarifPrestation = tarifPrestation;
                this.ngbModalRef.result.then(
                    result => {
                        this.router.navigate(['/tarif-prestation', { outlets: { popup: null } }]);
                        this.ngbModalRef = null;
                    },
                    reason => {
                        this.router.navigate(['/tarif-prestation', { outlets: { popup: null } }]);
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
