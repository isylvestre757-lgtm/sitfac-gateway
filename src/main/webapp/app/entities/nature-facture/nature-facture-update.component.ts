import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { INatureFacture } from 'app/shared/model/nature-facture.model';
import { NatureFactureService } from './nature-facture.service';

@Component({
    selector: 'jhi-nature-facture-update',
    templateUrl: './nature-facture-update.component.html'
})
export class NatureFactureUpdateComponent implements OnInit {
    natureFacture: INatureFacture;
    isSaving: boolean;

    constructor(protected natureFactureService: NatureFactureService, protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ natureFacture }) => {
            this.natureFacture = natureFacture;
        });
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        if (this.natureFacture.id !== undefined) {
            this.subscribeToSaveResponse(this.natureFactureService.update(this.natureFacture));
        } else {
            this.subscribeToSaveResponse(this.natureFactureService.create(this.natureFacture));
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<INatureFacture>>) {
        result.subscribe((res: HttpResponse<INatureFacture>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
    }

    protected onSaveSuccess() {
        this.isSaving = false;
        this.previousState();
    }

    protected onSaveError() {
        this.isSaving = false;
    }
}
