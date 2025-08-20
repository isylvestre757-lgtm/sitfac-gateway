import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { JhiEventManager } from 'ng-jhipster';

import { ITypeClient } from 'app/shared/model/type-client.model';
import { TypeClientService } from './type-client.service';

@Component({
    selector: 'jhi-type-client-delete-dialog',
    templateUrl: './type-client-delete-dialog.component.html'
})
export class TypeClientDeleteDialogComponent {
    typeClient: ITypeClient;

    constructor(
        protected typeClientService: TypeClientService,
        public activeModal: NgbActiveModal,
        protected eventManager: JhiEventManager
    ) {}

    clear() {
        this.activeModal.dismiss('cancel');
    }

    confirmDelete(id: number) {
        this.typeClientService.delete(id).subscribe(response => {
            this.eventManager.broadcast({
                name: 'typeClientListModification',
                content: 'Deleted an typeClient'
            });
            this.activeModal.dismiss(true);
        });
    }
}

@Component({
    selector: 'jhi-type-client-delete-popup',
    template: ''
})
export class TypeClientDeletePopupComponent implements OnInit, OnDestroy {
    protected ngbModalRef: NgbModalRef;

    constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ typeClient }) => {
            setTimeout(() => {
                this.ngbModalRef = this.modalService.open(TypeClientDeleteDialogComponent as Component, { size: 'lg', backdrop: 'static' });
                this.ngbModalRef.componentInstance.typeClient = typeClient;
                this.ngbModalRef.result.then(
                    result => {
                        this.router.navigate(['/type-client', { outlets: { popup: null } }]);
                        this.ngbModalRef = null;
                    },
                    reason => {
                        this.router.navigate(['/type-client', { outlets: { popup: null } }]);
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
