import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { JhiEventManager } from 'ng-jhipster';

import { IEpisodeMaladie } from 'app/shared/model/episode-maladie.model';
import { EpisodeMaladieService } from './episode-maladie.service';

@Component({
    selector: 'jhi-episode-maladie-delete-dialog',
    templateUrl: './episode-maladie-delete-dialog.component.html'
})
export class EpisodeMaladieDeleteDialogComponent {
    episodeMaladie: IEpisodeMaladie;

    constructor(
        protected episodeMaladieService: EpisodeMaladieService,
        public activeModal: NgbActiveModal,
        protected eventManager: JhiEventManager
    ) {}

    clear() {
        this.activeModal.dismiss('cancel');
    }

    confirmDelete(id: number) {
        this.episodeMaladieService.delete(id).subscribe(response => {
            this.eventManager.broadcast({
                name: 'episodeMaladieListModification',
                content: 'Deleted an episodeMaladie'
            });
            this.activeModal.dismiss(true);
        });
    }
}

@Component({
    selector: 'jhi-episode-maladie-delete-popup',
    template: ''
})
export class EpisodeMaladieDeletePopupComponent implements OnInit, OnDestroy {
    protected ngbModalRef: NgbModalRef;

    constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ episodeMaladie }) => {
            setTimeout(() => {
                this.ngbModalRef = this.modalService.open(EpisodeMaladieDeleteDialogComponent as Component, {
                    size: 'lg',
                    backdrop: 'static'
                });
                this.ngbModalRef.componentInstance.episodeMaladie = episodeMaladie;
                this.ngbModalRef.result.then(
                    result => {
                        this.router.navigate(['/episode-maladie', { outlets: { popup: null } }]);
                        this.ngbModalRef = null;
                    },
                    reason => {
                        this.router.navigate(['/episode-maladie', { outlets: { popup: null } }]);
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
