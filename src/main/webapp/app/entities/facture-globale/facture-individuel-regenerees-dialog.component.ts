import { Component, OnInit, OnDestroy, EventEmitter, Output, AfterContentChecked, Input } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { JhiEventManager } from 'ng-jhipster';

import { IFactureIndividuel } from 'app/shared/model/facture-individuel.model';
import { IClient } from 'app/shared/model/client.model';

@Component({
    selector: 'jhi-facture-individuel-regenerees-dialog',
    templateUrl: './facture-individuel-regenerees-dialog.component.html',
    styles: ['facture-globale.scss']
})
export class FactureIndividuelRegenereeDialogComponent {
    @Input() factureIndividuels: IFactureIndividuel[];
    @Output() clickevent = new EventEmitter<string>();
    @Output() factureIndividuel: IFactureIndividuel;

    constructor(public activeModal: NgbActiveModal, protected eventManager: JhiEventManager) {}

    clear() {
        this.activeModal.dismiss('cancel');
        this.clickevent.emit('cancel');
        //this.router.navigate(['']);
    }

    selectFactureIndividuelle(factureIndividuel) {
        this.factureIndividuel = factureIndividuel;
        this.activeModal.dismiss(true);
        this.clickevent.emit('Succès');
    }
}

@Component({
    selector: 'jhi-facture-individuel-regeneree-popup',
    template: ''
})
export class FactureIndividuelRegenereePopupComponent implements OnInit, OnDestroy {
    protected ngbModalRef: NgbModalRef;

    constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

    ngOnInit() {
        this.ngbModalRef = this.modalService.open(FactureIndividuelRegenereeDialogComponent as Component, {
            // size: 'sm',
            // backdrop: 'static'
        });
    }

    ngOnDestroy() {
        this.ngbModalRef = null;
    }
}
