import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { JhiEventManager } from 'ng-jhipster';

import { IEnrolUser } from 'app/shared/model/enrol-user.model';
import { EnrolUserService } from './enrol-user.service';

@Component({
    selector: 'jhi-enrol-user-delete-dialog',
    templateUrl: './enrol-user-delete-dialog.component.html'
})
export class EnrolUserDeleteDialogComponent {
    enrolUser: IEnrolUser;

    constructor(
        protected enrolUserService: EnrolUserService,
        public activeModal: NgbActiveModal,
        protected eventManager: JhiEventManager
    ) {}

    clear() {
        this.activeModal.dismiss('cancel');
    }

    confirmDelete(id: number) {
        this.enrolUserService.delete(id).subscribe(response => {
            this.eventManager.broadcast({
                name: 'enrolUserListModification',
                content: 'Deleted an enrolUser'
            });
            this.activeModal.dismiss(true);
        });
    }
}

@Component({
    selector: 'jhi-enrol-user-delete-popup',
    template: ''
})
export class EnrolUserDeletePopupComponent implements OnInit, OnDestroy {
    protected ngbModalRef: NgbModalRef;

    constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ enrolUser }) => {
            setTimeout(() => {
                this.ngbModalRef = this.modalService.open(EnrolUserDeleteDialogComponent as Component, { size: 'lg', backdrop: 'static' });
                this.ngbModalRef.componentInstance.enrolUser = enrolUser;
                this.ngbModalRef.result.then(
                    result => {
                        this.router.navigate(['/enrol-user', { outlets: { popup: null } }]);
                        this.ngbModalRef = null;
                    },
                    reason => {
                        this.router.navigate(['/enrol-user', { outlets: { popup: null } }]);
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
