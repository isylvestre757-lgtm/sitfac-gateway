import { Component, OnInit, Output, Input, EventEmitter } from '@angular/core';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { filter, map } from 'rxjs/operators';
import { NgbActiveModal, NgbDateParserFormatter } from '@ng-bootstrap/ng-bootstrap';
import { NgbDateFRParserFormatter } from 'app/shared/util/dateformat';
import { IAdhesion } from 'app/shared/model/adhesion.model';
import { StateStorageService } from 'app/core/auth/state-storage.service';
import { ITableValeur } from 'app/shared/model/table-valeur.model';
import { RendezVousService } from './rendez-vous.service';
import { IRendezVous } from 'app/shared/model/sitfac/rendez-vous.model';

@Component({
    selector: 'jhi-rendez-vous-update-etat',
    templateUrl: './rendez-vous-update-etat.component.html',
    styleUrls: ['./rendez-vous.scss'],
    providers: [{ provide: NgbDateParserFormatter, useClass: NgbDateFRParserFormatter }]
})
export class RendezVousUpdateEtatComponent implements OnInit {
    @Input() rv: IRendezVous;
    @Input() titre: string;
    @Input() message: string;
    @Output() clickevent = new EventEmitter<string>();
    isSaving: boolean;

    constructor(
        private activeModal: NgbActiveModal,
        protected rendezVousService: RendezVousService,
        private stateStorageService: StateStorageService
    ) {}

    ngOnInit() {
        this.isSaving = false;
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.clickevent.emit('success update etat');
    }

    close() {
        this.clickevent.emit('closed');
        this.activeModal.dismiss('Succès');
    }

    protected onError(errorMessage: string) {
        this.isSaving = false;
        // this.jhiAlertService.error(errorMessage, null, null);
    }
}
