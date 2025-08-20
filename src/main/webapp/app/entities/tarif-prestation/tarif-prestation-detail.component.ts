import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { ITarifPrestation } from 'app/shared/model/tarif-prestation.model';

@Component({
    selector: 'jhi-tarif-prestation-detail',
    templateUrl: './tarif-prestation-detail.component.html'
})
export class TarifPrestationDetailComponent implements OnInit {
    tarifPrestation: ITarifPrestation;

    constructor(protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ tarifPrestation }) => {
            this.tarifPrestation = tarifPrestation;
        });
    }

    previousState() {
        window.history.back();
    }
}
