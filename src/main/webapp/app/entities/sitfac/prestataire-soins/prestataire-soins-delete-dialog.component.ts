import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { JhiEventManager } from 'ng-jhipster';

import { IPrestataireSoins } from 'app/shared/model/sitfac/prestataire-soins.model';
import { PrestataireSoinsService } from './prestataire-soins.service';
import { StateStorageService } from 'app/core';

@Component({
    selector: 'jhi-prestataire-soins-delete-dialog',
    templateUrl: './prestataire-soins-delete-dialog.component.html'
})
export class PrestataireSoinsDeleteDialogComponent {
    prestataireSoins: IPrestataireSoins;

    constructor(
        private stateStorageService: StateStorageService,
        protected prestataireSoinsService: PrestataireSoinsService,
        public activeModal: NgbActiveModal,
        protected eventManager: JhiEventManager
    ) {}

    clear() {
        this.activeModal.dismiss('cancel');
    }

    confirmDelete(id: number) {
        this.prestataireSoinsService.delete(this.stateStorageService.getUserInfos().id, id).subscribe(response => {
            this.eventManager.broadcast({
                name: 'prestataireSoinsListModification',
                content: 'Deleted an prestataireSoins'
            });
            this.activeModal.dismiss(true);
        });
    }
}

@Component({
    selector: 'jhi-prestataire-soins-delete-popup',
    template: ''
})
export class PrestataireSoinsDeletePopupComponent implements OnInit, OnDestroy {
    protected ngbModalRef: NgbModalRef;

    constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ prestataireSoins }) => {
            setTimeout(() => {
                this.ngbModalRef = this.modalService.open(PrestataireSoinsDeleteDialogComponent as Component, {
                    size: 'lg',
                    backdrop: 'static'
                });
                this.ngbModalRef.componentInstance.prestataireSoins = prestataireSoins;
                this.ngbModalRef.result.then(
                    result => {
                        this.router.navigate(['/prestataire-soins', { outlets: { popup: null } }]);
                        this.ngbModalRef = null;
                    },
                    reason => {
                        this.router.navigate(['/prestataire-soins', { outlets: { popup: null } }]);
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
