import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { IFactureIndividuel } from 'app/shared/model/facture-individuel.model';

@Component({
    selector: 'jhi-facture-individuel-detail',
    templateUrl: './facture-individuel-detail.component.html'
})
export class FactureIndividuelDetailComponent implements OnInit {
    factureIndividuel: IFactureIndividuel;

    constructor(protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ factureIndividuel }) => {
            this.factureIndividuel = factureIndividuel;
        });
    }

    previousState() {
        window.history.back();
    }
}
