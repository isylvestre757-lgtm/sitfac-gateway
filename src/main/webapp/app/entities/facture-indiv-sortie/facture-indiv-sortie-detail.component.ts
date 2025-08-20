import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { IFactureIndivSortie } from 'app/shared/model/facture-indiv-sortie.model';

@Component({
    selector: 'jhi-facture-indiv-sortie-detail',
    templateUrl: './facture-indiv-sortie-detail.component.html'
})
export class FactureIndivSortieDetailComponent implements OnInit {
    factureIndivSortie: IFactureIndivSortie;

    constructor(protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ factureIndivSortie }) => {
            this.factureIndivSortie = factureIndivSortie;
        });
    }

    previousState() {
        window.history.back();
    }
}
