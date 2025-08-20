import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { ITypeClient } from 'app/shared/model/type-client.model';

@Component({
    selector: 'jhi-type-client-detail',
    templateUrl: './type-client-detail.component.html'
})
export class TypeClientDetailComponent implements OnInit {
    typeClient: ITypeClient;

    constructor(protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ typeClient }) => {
            this.typeClient = typeClient;
        });
    }

    previousState() {
        window.history.back();
    }
}
