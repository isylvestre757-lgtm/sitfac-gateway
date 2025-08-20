import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { IDetailOrdonnanceMedic } from 'app/shared/model/detail-ordonnance-medic.model';

@Component({
    selector: 'jhi-detail-ordonnance-medic-detail',
    templateUrl: './detail-ordonnance-medic-detail.component.html'
})
export class DetailOrdonnanceMedicDetailComponent implements OnInit {
    detailOrdonnanceMedic: IDetailOrdonnanceMedic;

    constructor(protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ detailOrdonnanceMedic }) => {
            this.detailOrdonnanceMedic = detailOrdonnanceMedic;
        });
    }

    previousState() {
        window.history.back();
    }
}
