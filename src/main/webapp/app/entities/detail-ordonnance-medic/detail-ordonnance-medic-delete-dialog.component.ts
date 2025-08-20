import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { JhiEventManager } from 'ng-jhipster';

import { IDetailOrdonnanceMedic } from 'app/shared/model/detail-ordonnance-medic.model';
import { DetailOrdonnanceMedicService } from './detail-ordonnance-medic.service';

@Component({
    selector: 'jhi-detail-ordonnance-medic-delete-dialog',
    templateUrl: './detail-ordonnance-medic-delete-dialog.component.html'
})
export class DetailOrdonnanceMedicDeleteDialogComponent {
    detailOrdonnanceMedic: IDetailOrdonnanceMedic;

    constructor(
        protected detailOrdonnanceMedicService: DetailOrdonnanceMedicService,
        public activeModal: NgbActiveModal,
        protected eventManager: JhiEventManager
    ) {}

    clear() {
        this.activeModal.dismiss('cancel');
    }

    confirmDelete(id: number) {
        this.detailOrdonnanceMedicService.delete(id).subscribe(response => {
            this.eventManager.broadcast({
                name: 'detailOrdonnanceMedicListModification',
                content: 'Deleted an detailOrdonnanceMedic'
            });
            this.activeModal.dismiss(true);
        });
    }
}

@Component({
    selector: 'jhi-detail-ordonnance-medic-delete-popup',
    template: ''
})
export class DetailOrdonnanceMedicDeletePopupComponent implements OnInit, OnDestroy {
    protected ngbModalRef: NgbModalRef;

    constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ detailOrdonnanceMedic }) => {
            setTimeout(() => {
                this.ngbModalRef = this.modalService.open(DetailOrdonnanceMedicDeleteDialogComponent as Component, {
                    size: 'lg',
                    backdrop: 'static'
                });
                this.ngbModalRef.componentInstance.detailOrdonnanceMedic = detailOrdonnanceMedic;
                this.ngbModalRef.result.then(
                    result => {
                        this.router.navigate(['/detail-ordonnance-medic', { outlets: { popup: null } }]);
                        this.ngbModalRef = null;
                    },
                    reason => {
                        this.router.navigate(['/detail-ordonnance-medic', { outlets: { popup: null } }]);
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
