import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { JhiEventManager } from 'ng-jhipster';

import { INatureFacture } from 'app/shared/model/nature-facture.model';
import { NatureFactureService } from './nature-facture.service';
import { HttpErrorResponse } from '@angular/common/http';

@Component({
    selector: 'jhi-nature-facture-delete-dialog',
    templateUrl: './nature-facture-delete-dialog.component.html'
})
export class NatureFactureDeleteDialogComponent {
    natureFacture: INatureFacture;

    constructor(
        protected natureFactureService: NatureFactureService,
        public activeModal: NgbActiveModal,
        protected eventManager: JhiEventManager
    ) {}

    clear() {
        this.activeModal.dismiss('cancel');
    }

    confirmDelete(id: number) {
        this.natureFactureService.delete(id).subscribe(
            response => {
                this.eventManager.broadcast({
                    name: 'natureFactureListModification',
                    content: 'Suppréssion NatureFacture réussie !'
                });
            },
            (res: HttpErrorResponse) => {
                this.eventManager.broadcast({
                    name: 'natureFactureListModification',
                    content: 'Echec suppréssion NatureFacture !'
                });
            }
        );
        this.activeModal.dismiss(true);
    }
}

@Component({
    selector: 'jhi-nature-facture-delete-popup',
    template: ''
})
export class NatureFactureDeletePopupComponent implements OnInit, OnDestroy {
    protected ngbModalRef: NgbModalRef;

    constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ natureFacture }) => {
            setTimeout(() => {
                this.ngbModalRef = this.modalService.open(NatureFactureDeleteDialogComponent as Component, {
                    size: 'lg',
                    backdrop: 'static'
                });
                this.ngbModalRef.componentInstance.natureFacture = natureFacture;
                this.ngbModalRef.result.then(
                    result => {
                        this.router.navigate(['/nature-facture', { outlets: { popup: null } }]);
                        this.ngbModalRef = null;
                    },
                    reason => {
                        this.router.navigate(['/nature-facture', { outlets: { popup: null } }]);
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
