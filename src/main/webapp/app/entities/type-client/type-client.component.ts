import { Component, OnInit, OnDestroy } from '@angular/core';
import { HttpErrorResponse, HttpResponse } from '@angular/common/http';
import { Subscription } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { JhiEventManager, JhiAlertService } from 'ng-jhipster';

import { ITypeClient } from 'app/shared/model/type-client.model';
import { AccountService } from 'app/core';
import { TypeClientService } from './type-client.service';

@Component({
    selector: 'jhi-type-client',
    templateUrl: './type-client.component.html'
})
export class TypeClientComponent implements OnInit, OnDestroy {
    typeClients: ITypeClient[];
    currentAccount: any;
    eventSubscriber: Subscription;

    constructor(
        protected typeClientService: TypeClientService,
        protected jhiAlertService: JhiAlertService,
        protected eventManager: JhiEventManager,
        protected accountService: AccountService
    ) {}

    loadAll() {
        this.typeClientService
            .query()
            .pipe(
                filter((res: HttpResponse<ITypeClient[]>) => res.ok),
                map((res: HttpResponse<ITypeClient[]>) => res.body)
            )
            .subscribe(
                (res: ITypeClient[]) => {
                    this.typeClients = res;
                },
                (res: HttpErrorResponse) => this.onError(res.message)
            );
    }

    ngOnInit() {
        this.loadAll();
        this.accountService.identity().then(account => {
            this.currentAccount = account;
        });
        this.registerChangeInTypeClients();
    }

    ngOnDestroy() {
        this.eventManager.destroy(this.eventSubscriber);
    }

    trackId(index: number, item: ITypeClient) {
        return item.id;
    }

    registerChangeInTypeClients() {
        this.eventSubscriber = this.eventManager.subscribe('typeClientListModification', response => this.loadAll());
    }

    protected onError(errorMessage: string) {
        this.jhiAlertService.error(errorMessage, null, null);
    }
}
