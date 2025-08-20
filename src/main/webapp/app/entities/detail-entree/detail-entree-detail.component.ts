import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { IDetailEntree } from 'app/shared/model/detail-entree.model';

@Component({
    selector: 'jhi-detail-entree-detail',
    templateUrl: './detail-entree-detail.component.html'
})
export class DetailEntreeDetailComponent implements OnInit {
    detailEntree: IDetailEntree;

    constructor(protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ detailEntree }) => {
            this.detailEntree = detailEntree;
        });
    }

    previousState() {
        window.history.back();
    }
}
