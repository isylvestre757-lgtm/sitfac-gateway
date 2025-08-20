import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { JhiEventManager } from 'ng-jhipster';

import { IRendezVous } from 'app/shared/model/sitfac/rendez-vous.model';
import { RendezVousService } from './rendez-vous.service';

@Component({
    selector: 'jhi-rendez-vous-validation-dialog',
    templateUrl: './rendez-vous-validation-dialog.component.html'
})
export class RendezVousValidationDialogComponent {
    rendezVous: IRendezVous;

    constructor(
        protected rendezVousService: RendezVousService,
        public activeModal: NgbActiveModal,
        protected eventManager: JhiEventManager
    ) {}

    clear() {
        this.activeModal.dismiss('cancel');
    }

    confirmDelete(id: number) {
        this.rendezVousService.delete(id).subscribe(response => {
            this.eventManager.broadcast({
                name: 'rendezVousListModification',
                content: 'Deleted an rendezVous'
            });
            this.activeModal.dismiss(true);
        });
    }
}

@Component({
    selector: 'jhi-rendez-vous-validation-popup',
    template: ''
})
export class RendezVousValidationPopupComponent implements OnInit, OnDestroy {
    protected ngbModalRef: NgbModalRef;

    constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ rendezVous }) => {
            setTimeout(() => {
                this.ngbModalRef = this.modalService.open(RendezVousValidationDialogComponent as Component, {
                    size: 'lg',
                    backdrop: 'static'
                });
                this.ngbModalRef.componentInstance.rendezVous = rendezVous;
                this.ngbModalRef.result.then(
                    result => {
                        this.router.navigate(['/rendez-vous', { outlets: { popup: null } }]);
                        this.ngbModalRef = null;
                    },
                    reason => {
                        this.router.navigate(['/rendez-vous', { outlets: { popup: null } }]);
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
