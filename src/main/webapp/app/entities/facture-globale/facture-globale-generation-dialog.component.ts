import { Component, OnInit, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { JhiEventManager } from 'ng-jhipster';

import { IFactureGlobale } from 'app/shared/model/facture-globale.model';
import { FactureGlobaleService } from './facture-globale.service';
import { SumFactureIndividuel } from 'app/shared/model/sum-facture-individuel.model';

@Component({
    selector: 'jhi-facture-globale-generation-dialog',
    templateUrl: './facture-globale-generation-dialog.component.html'
})
export class FactureGlobaleGenerationDialogComponent {
    factureGlobale: IFactureGlobale;
    sumFactureIndiv: SumFactureIndividuel;
    constructor(
        protected factureGlobaleService: FactureGlobaleService,
        public activeModal: NgbActiveModal,
        protected eventManager: JhiEventManager
    ) {}

    clear() {
        this.activeModal.dismiss('cancel');
    }

    confirmGeneration(sumFactureIndiv: SumFactureIndividuel) {
        console.log('GENERATION ....................................', sumFactureIndiv);
        /* this.factureGlobaleService.delete(id).subscribe(response => {
            this.eventManager.broadcast({
                name: 'factureGlobaleListModification',
                content: 'Generation an factureGlobale'
            });
            this.activeModal.dismiss(true);
        });*/
    }
}

@Component({
    selector: 'jhi-facture-globale-generation-popup',
    template: ''
})
export class FactureGlobaleGenerationPopupComponent implements OnInit, OnDestroy {
    protected ngbModalRef: NgbModalRef;

    constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}
    assureurId: string;
    ngOnInit() {
        this.activatedRoute.data.subscribe(({ factureGlobale }) => {
            setTimeout(() => {
                this.ngbModalRef = this.modalService.open(FactureGlobaleGenerationDialogComponent as Component, {
                    size: 'lg',
                    backdrop: 'static'
                });
                this.ngbModalRef.componentInstance.factureGlobale = factureGlobale;
                this.ngbModalRef.result.then(
                    result => {
                        this.router.navigate(['/facture-globale', { outlets: { popup: null } }]);
                        this.ngbModalRef = null;
                    },
                    reason => {
                        this.router.navigate(['/facture-globale', { outlets: { popup: null } }]);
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
