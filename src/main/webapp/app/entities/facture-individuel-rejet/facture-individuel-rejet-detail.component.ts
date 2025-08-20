import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { IFactureIndividuelRejet } from 'app/shared/model/facture-individuel-rejet.model';

@Component({
    selector: 'jhi-facture-individuel-rejet-detail',
    templateUrl: './facture-individuel-rejet-detail.component.html'
})
export class FactureIndividuelRejetDetailComponent implements OnInit {
    factureIndividuelRejet: IFactureIndividuelRejet;

    constructor(protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ factureIndividuelRejet }) => {
            this.factureIndividuelRejet = factureIndividuelRejet;
        });
    }

    previousState() {
        window.history.back();
    }
}
