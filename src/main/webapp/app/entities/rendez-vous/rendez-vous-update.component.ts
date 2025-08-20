import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import * as moment from 'moment';
import { IRendezVous } from 'app/shared/model/sitfac/rendez-vous.model';
import { RendezVousService } from './rendez-vous.service';
import { RendezVousUpdateEtatComponent } from './rendez-vous-update-etat.component';
import { NgbModalRef, NgbModal } from '@ng-bootstrap/ng-bootstrap';
import { JhiAlertService } from 'ng-jhipster';

@Component({
    selector: 'jhi-rendez-vous-update',
    templateUrl: './rendez-vous-update.component.html'
})
export class RendezVousUpdateComponent implements OnInit {
    rendezVous: IRendezVous;
    isSaving: boolean;
    preferredDayDp: any;

    constructor(
        protected jhiAlertService: JhiAlertService,
        protected rendezVousService: RendezVousService,
        protected activatedRoute: ActivatedRoute
    ) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ rendezVous }) => {
            this.rendezVous = rendezVous;
        });
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        if (this.rendezVous.id !== undefined) {
            this.subscribeToSaveResponse(this.rendezVousService.update(this.rendezVous));
        } else {
            this.subscribeToSaveResponse(this.rendezVousService.create(this.rendezVous));
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<IRendezVous>>) {
        result.subscribe((res: HttpResponse<IRendezVous>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
    }

    protected onSaveSuccess() {
        this.isSaving = false;
        this.previousState();
    }

    protected onSaveError() {
        this.isSaving = false;
    }
}
