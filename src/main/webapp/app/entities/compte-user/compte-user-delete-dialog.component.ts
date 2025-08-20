import { Component } from '@angular/core';

import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { JhiEventManager, JhiAlertService } from 'ng-jhipster';

import { IPersonne } from 'app/shared/model/personne.model';
import { CompteUserService } from './compte-user.service';

@Component({
    selector: 'jhi-compte-user-delete-dialog',
    templateUrl: './compte-user-delete-dialog.component.html'
})
export class CompteUserDeleteDialogComponent {
    personne: IPersonne;

    constructor(
        protected compteUserService: CompteUserService,
        public activeModal: NgbActiveModal,
        protected eventManager: JhiEventManager,
        protected jhiAlertService: JhiAlertService
    ) {}

    clear() {
        this.activeModal.dismiss('cancel');
    }

    confirmDelete(personne) {
        console.log(' ----------------------------------', personne);
        if (personne.idUser === undefined && personne.personneId != undefined) {
            this.compteUserService.deletePersonne(personne.personneId).subscribe(response => {
                this.eventManager.broadcast({
                    name: 'personneListModification',
                    content: 'Suppression de la personne réussie.'
                });
                this.activeModal.dismiss(true);
            });
        } else {
            this.activeModal.dismiss(true);
            this.jhiAlertService.error('Impossible de supprimer cette Personne', null, null);
        }
    }
}
