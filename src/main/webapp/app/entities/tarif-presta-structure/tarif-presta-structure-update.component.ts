import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { ITarifPrestaStructure } from 'app/shared/model/tarif-presta-structure.model';
import { TarifPrestaStructureService } from './tarif-presta-structure.service';

@Component({
    selector: 'jhi-tarif-presta-structure-update',
    templateUrl: './tarif-presta-structure-update.component.html'
})
export class TarifPrestaStructureUpdateComponent implements OnInit {
    tarifPrestaStructure: ITarifPrestaStructure;
    isSaving: boolean;

    constructor(protected tarifPrestaStructureService: TarifPrestaStructureService, protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ tarifPrestaStructure }) => {
            this.tarifPrestaStructure = tarifPrestaStructure;
        });
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        /*if (this.tarifPrestaStructure.prestation.id !== undefined) {
            this.subscribeToSaveResponse(this.tarifPrestaStructureService.update(this.tarifPrestaStructure));
        } else {
            this.subscribeToSaveResponse(this.tarifPrestaStructureService.create(this.tarifPrestaStructure));
        }*/
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<ITarifPrestaStructure>>) {
        result.subscribe(
            (res: HttpResponse<ITarifPrestaStructure>) => this.onSaveSuccess(),
            (res: HttpErrorResponse) => this.onSaveError()
        );
    }

    protected onSaveSuccess() {
        this.isSaving = false;
        this.previousState();
    }

    protected onSaveError() {
        this.isSaving = false;
    }
}
