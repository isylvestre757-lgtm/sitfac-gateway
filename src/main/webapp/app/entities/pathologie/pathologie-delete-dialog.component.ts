import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { JhiEventManager } from 'ng-jhipster';

import { IPathologie } from 'app/shared/model/pathologie.model';
import { PathologieService } from './pathologie.service';

@Component({
    selector: 'jhi-pathologie-delete-dialog',
    templateUrl: './pathologie-delete-dialog.component.html'
})
export class PathologieDeleteDialogComponent {
    pathologie: IPathologie;

    constructor(
        protected pathologieService: PathologieService,
        public activeModal: NgbActiveModal,
        protected eventManager: JhiEventManager
    ) {}

    clear() {
        this.activeModal.dismiss('cancel');
    }

    confirmDelete(id: number) {
        this.pathologieService.delete(id).subscribe(response => {
            this.eventManager.broadcast({
                name: 'pathologieListModification',
                content: 'Deleted an pathologie'
            });
            this.activeModal.dismiss(true);
        });
    }
}

@Component({
    selector: 'jhi-pathologie-delete-popup',
    template: ''
})
export class PathologieDeletePopupComponent implements OnInit, OnDestroy {
    protected ngbModalRef: NgbModalRef;

    constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ pathologie }) => {
            setTimeout(() => {
                this.ngbModalRef = this.modalService.open(PathologieDeleteDialogComponent as Component, { size: 'lg', backdrop: 'static' });
                this.ngbModalRef.componentInstance.pathologie = pathologie;
                this.ngbModalRef.result.then(
                    result => {
                        this.router.navigate(['/pathologie', { outlets: { popup: null } }]);
                        this.ngbModalRef = null;
                    },
                    reason => {
                        this.router.navigate(['/pathologie', { outlets: { popup: null } }]);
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
