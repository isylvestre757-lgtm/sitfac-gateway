import { Component, OnInit, OnDestroy, EventEmitter, Output, AfterContentChecked } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { JhiEventManager } from 'ng-jhipster';

import { IFactureIndividuel } from 'app/shared/model/facture-individuel.model';
import { FactureIndividuelService } from './facture-individuel.service';

@Component({
    selector: 'jhi-facture-individuel-confirme-annulation-dialog',
    templateUrl: './facture-individuel-confirme-annulation-dialog.component.html',
    styles: ['facture-individuel.scss']
})
export class FactureIndividuelConfirmeAnnulationDialogComponent {
    factureIndividuel: IFactureIndividuel;
    @Output() clickevent = new EventEmitter<string>();

    constructor(
        protected factureIndividuelService: FactureIndividuelService,
        public activeModal: NgbActiveModal,
        protected eventManager: JhiEventManager,
        private router: Router
    ) {}

    clear() {
        this.activeModal.dismiss('cancel');
        this.clickevent.emit('cancel');
        //this.router.navigate(['']);
    }

    confirmContinue() {
        this.activeModal.dismiss(true);
        this.clickevent.emit('Succès');
    }
}

@Component({
    selector: 'jhi-facture-individuel-delete-popup',
    template: ''
})
export class FactureIndividuelConfirmeAnnulationPopupComponent implements OnInit, OnDestroy {
    protected ngbModalRef: NgbModalRef;

    constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

    ngOnInit() {
        // this.activatedRoute.data.subscribe(({ factureIndividuel }) => {
        //     setTimeout(() => {
        //         this.ngbModalRef = this.modalService.open(FactureIndividuelContinueInitiativeDialogComponent as Component, {
        //             size: 'sm',
        //             backdrop: 'static'
        //         });
        //         this.ngbModalRef.componentInstance.factureIndividuel = factureIndividuel;
        //         this.ngbModalRef.result.then(
        //             result => {
        //                 this.router.navigate(['/facture-individuel', { outlets: { popup: null } }]);
        //                 this.ngbModalRef = null;
        //             },
        //             reason => {
        //                 this.router.navigate(['/facture-individuel', { outlets: { popup: null } }]);
        //                 this.ngbModalRef = null;
        //             }
        //         );
        //     }, 0);
        // });

        this.ngbModalRef = this.modalService.open(FactureIndividuelConfirmeAnnulationDialogComponent as Component, {
            size: 'sm',
            backdrop: 'static'
        });
    }

    ngOnDestroy() {
        this.ngbModalRef = null;
    }
}
