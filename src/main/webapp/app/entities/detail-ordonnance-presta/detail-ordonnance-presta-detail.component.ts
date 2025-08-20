import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { IDetailOrdonnancePresta } from 'app/shared/model/detail-ordonnance-presta.model';

@Component({
    selector: 'jhi-detail-ordonnance-presta-detail',
    templateUrl: './detail-ordonnance-presta-detail.component.html'
})
export class DetailOrdonnancePrestaDetailComponent implements OnInit {
    detailOrdonnancePresta: IDetailOrdonnancePresta;

    constructor(protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ detailOrdonnancePresta }) => {
            this.detailOrdonnancePresta = detailOrdonnancePresta;
        });
    }

    previousState() {
        window.history.back();
    }
}
