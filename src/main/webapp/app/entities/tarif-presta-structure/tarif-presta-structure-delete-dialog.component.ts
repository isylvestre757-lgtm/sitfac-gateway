import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { JhiEventManager } from 'ng-jhipster';

import { ITarifPrestaStructure } from 'app/shared/model/tarif-presta-structure.model';
import { TarifPrestaStructureService } from './tarif-presta-structure.service';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
    selector: 'jhi-tarif-presta-structure-delete-dialog',
    templateUrl: './tarif-presta-structure-delete-dialog.component.html'
})
export class TarifPrestaStructureDeleteDialogComponent {
    tarifPrestaStructure: ITarifPrestaStructure;

    constructor(
        protected tarifPrestaStructureService: TarifPrestaStructureService,
        public activeModal: NgbActiveModal,
        protected eventManager: JhiEventManager
    ) {}

    clear() {
        this.activeModal.dismiss('cancel');
    }

    confirmDelete(id: number) {
        this.tarifPrestaStructureService.delete(id).subscribe(
            response => {
                this.eventManager.broadcast({
                    name: 'tarifPrestaStructureListModification',
                    content: 'Suppréssion TarifPrestaStructure réussie !'
                });
            },
            (res: HttpErrorResponse) => {
                this.eventManager.broadcast({
                    name: 'tarifPrestaStructureListModification',
                    content: 'Echec suppréssion TarifPrestaStructure !'
                });
            }
        );
        this.activeModal.dismiss(true);
    }
}

@Component({
    selector: 'jhi-tarif-presta-structure-delete-popup',
    template: ''
})
export class TarifPrestaStructureDeletePopupComponent implements OnInit, OnDestroy {
    protected ngbModalRef: NgbModalRef;

    constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ tarifPrestaStructure }) => {
            setTimeout(() => {
                this.ngbModalRef = this.modalService.open(TarifPrestaStructureDeleteDialogComponent as Component, {
                    size: 'lg',
                    backdrop: 'static'
                });
                this.ngbModalRef.componentInstance.tarifPrestaStructure = tarifPrestaStructure;
                this.ngbModalRef.result.then(
                    result => {
                        this.router.navigate(['/tarif-presta-structure', { outlets: { popup: null } }]);
                        this.ngbModalRef = null;
                    },
                    reason => {
                        this.router.navigate(['/tarif-presta-structure', { outlets: { popup: null } }]);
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
