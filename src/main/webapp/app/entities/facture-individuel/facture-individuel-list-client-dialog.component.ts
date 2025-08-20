import { Component, OnInit, OnDestroy, EventEmitter, Output, AfterContentChecked, Input } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';

import { NgbActiveModal, NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { JhiEventManager } from 'ng-jhipster';

import { IFactureIndividuel } from 'app/shared/model/facture-individuel.model';
import { FactureIndividuelService } from './facture-individuel.service';
import { IClient } from 'app/shared/model/client.model';

@Component({
    selector: 'jhi-facture-individuel-list-client-dialog',
    templateUrl: './facture-individuel-list-client-dialog.component.html',
    styles: ['facture-individuel.scss']
})
export class FactureIndividuelListClientDialogComponent {
    @Input() clients: IClient[];
    @Output() clickevent = new EventEmitter<string>();
    @Output() client: IClient;

    constructor(public activeModal: NgbActiveModal, protected eventManager: JhiEventManager) {}

    clear() {
        this.activeModal.dismiss('cancel');
        this.clickevent.emit('cancel');
        //this.router.navigate(['']);
    }

    selectClient(client) {
        this.client = client;
        this.activeModal.dismiss(true);
        this.clickevent.emit('Succès');
    }
}

@Component({
    selector: 'jhi-facture-individuel-delete-popup',
    template: ''
})
export class FactureIndividuelListClientPopupComponent implements OnInit, OnDestroy {
    protected ngbModalRef: NgbModalRef;

    constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

    ngOnInit() {
        this.ngbModalRef = this.modalService.open(FactureIndividuelListClientDialogComponent as Component, {
            // size: 'sm',
            // backdrop: 'static'
        });
    }

    ngOnDestroy() {
        this.ngbModalRef = null;
    }
}
