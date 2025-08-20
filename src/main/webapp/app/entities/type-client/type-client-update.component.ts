import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { ITypeClient } from 'app/shared/model/type-client.model';
import { TypeClientService } from './type-client.service';

@Component({
    selector: 'jhi-type-client-update',
    templateUrl: './type-client-update.component.html'
})
export class TypeClientUpdateComponent implements OnInit {
    typeClient: ITypeClient;
    isSaving: boolean;

    constructor(protected typeClientService: TypeClientService, protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ typeClient }) => {
            this.typeClient = typeClient;
        });
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        if (this.typeClient.id !== undefined) {
            this.subscribeToSaveResponse(this.typeClientService.update(this.typeClient));
        } else {
            this.subscribeToSaveResponse(this.typeClientService.create(this.typeClient));
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<ITypeClient>>) {
        result.subscribe((res: HttpResponse<ITypeClient>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
    }

    protected onSaveSuccess() {
        this.isSaving = false;
        this.previousState();
    }

    protected onSaveError() {
        this.isSaving = false;
    }
}
