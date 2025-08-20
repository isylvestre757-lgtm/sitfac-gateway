import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { ITarifPrestaStructure } from 'app/shared/model/tarif-presta-structure.model';

@Component({
    selector: 'jhi-tarif-presta-structure-detail',
    templateUrl: './tarif-presta-structure-detail.component.html'
})
export class TarifPrestaStructureDetailComponent implements OnInit {
    tarifPrestaStructure: ITarifPrestaStructure;

    constructor(protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ tarifPrestaStructure }) => {
            this.tarifPrestaStructure = tarifPrestaStructure;
        });
    }

    previousState() {
        window.history.back();
    }
}
