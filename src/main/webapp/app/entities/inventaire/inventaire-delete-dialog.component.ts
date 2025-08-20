import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { JhiEventManager } from 'ng-jhipster';

import { IInventaire } from 'app/shared/model/inventaire.model';
import { InventaireService } from './inventaire.service';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';

@Component({
    selector: 'jhi-inventaire-delete-dialog',
    templateUrl: './inventaire-delete-dialog.component.html'
})
export class InventaireDeleteDialogComponent {
    inventaire: IInventaire;

    constructor(
        protected inventaireService: InventaireService,
        public activeModal: NgbActiveModal,
        protected eventManager: JhiEventManager
    ) {}

    clear() {
        this.activeModal.dismiss('cancel');
    }

    confirmDelete(id: number) {
        this.inventaireService.delete(id).subscribe(
            (response: HttpResponse<any>) => {
                this.eventManager.broadcast({
                    name: 'inventaireListModification',
                    content: 'Un Inventaire est supprimé avec succès.'
                });
                this.activeModal.dismiss(true);
            },
            (res: HttpErrorResponse) => {
                this.eventManager.broadcast({
                    name: "Impossible de supprimer l'inventaire ",
                    content: 'inventaire'
                });
                this.activeModal.dismiss(true);
            }
        );
    }
}

@Component({
    selector: 'jhi-inventaire-delete-popup',
    template: ''
})
export class InventaireDeletePopupComponent implements OnInit, OnDestroy {
    protected ngbModalRef: NgbModalRef;

    constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ inventaire }) => {
            setTimeout(() => {
                this.ngbModalRef = this.modalService.open(InventaireDeleteDialogComponent as Component, { size: 'lg', backdrop: 'static' });
                this.ngbModalRef.componentInstance.inventaire = inventaire;
                this.ngbModalRef.result.then(
                    result => {
                        this.router.navigate([{ outlets: { popup: null } }], { replaceUrl: true, queryParamsHandling: 'merge' });
                        this.ngbModalRef = null;
                    },
                    reason => {
                        this.router.navigate([{ outlets: { popup: null } }], { replaceUrl: true, queryParamsHandling: 'merge' });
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
