import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import * as moment from 'moment';
import { DATE_TIME_FORMAT } from 'app/shared/constants/input.constants';
import { JhiAlertService } from 'ng-jhipster';
import { IClient } from 'app/shared/model/client.model';
import { ClientService } from './client.service';
import { ITypeClient } from 'app/shared/model/type-client.model';
import { TypeClientService } from 'app/entities/type-client';

@Component({
    selector: 'jhi-client-update',
    templateUrl: './client-update.component.html'
})
export class ClientUpdateComponent implements OnInit {
    client: IClient;
    isSaving: boolean;

    typeclients: ITypeClient[];
    dateInsert: string;
    lastDateUpdate: string;

    constructor(
        protected jhiAlertService: JhiAlertService,
        protected clientService: ClientService,
        protected typeClientService: TypeClientService,
        protected activatedRoute: ActivatedRoute
    ) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ client }) => {
            this.client = client;
            this.dateInsert = this.client.dateInsert != null ? this.client.dateInsert.format(DATE_TIME_FORMAT) : null;
            this.lastDateUpdate = this.client.lastDateUpdate != null ? this.client.lastDateUpdate.format(DATE_TIME_FORMAT) : null;
        });
        this.typeClientService
            .query()
            .pipe(
                filter((mayBeOk: HttpResponse<ITypeClient[]>) => mayBeOk.ok),
                map((response: HttpResponse<ITypeClient[]>) => response.body)
            )
            .subscribe((res: ITypeClient[]) => (this.typeclients = res), (res: HttpErrorResponse) => this.onError(res.message));
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        this.client.dateInsert = this.dateInsert != null ? moment(this.dateInsert, DATE_TIME_FORMAT) : null;
        this.client.lastDateUpdate = this.lastDateUpdate != null ? moment(this.lastDateUpdate, DATE_TIME_FORMAT) : null;
        if (this.client.id !== undefined) {
            this.subscribeToSaveResponse(this.clientService.update(this.client));
        } else {
            this.subscribeToSaveResponse(this.clientService.create(this.client));
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<IClient>>) {
        result.subscribe((res: HttpResponse<IClient>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
    }

    protected onSaveSuccess() {
        this.isSaving = false;
        this.previousState();
    }

    protected onSaveError() {
        this.isSaving = false;
    }

    protected onError(errorMessage: string) {
        this.jhiAlertService.error(errorMessage, null, null);
    }

    trackTypeClientById(index: number, item: ITypeClient) {
        return item.id;
    }
}
