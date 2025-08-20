import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { IDetailOrdonnance } from 'app/shared/model/detail-ordonnance.model';

@Component({
    selector: 'jhi-detail-ordonnance-detail',
    templateUrl: './detail-ordonnance-detail.component.html'
})
export class DetailOrdonnanceDetailComponent implements OnInit {
    detailOrdonnance: IDetailOrdonnance;

    constructor(protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ detailOrdonnance }) => {
            this.detailOrdonnance = detailOrdonnance;
        });
    }

    previousState() {
        window.history.back();
    }
}
