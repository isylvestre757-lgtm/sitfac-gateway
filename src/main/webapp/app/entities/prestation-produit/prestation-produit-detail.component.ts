import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { IPrestationProduit } from 'app/shared/model/prestation-produit.model';

@Component({
    selector: 'jhi-prestation-produit-detail',
    templateUrl: './prestation-produit-detail.component.html'
})
export class PrestationProduitDetailComponent implements OnInit {
    prestationProduit: IPrestationProduit;

    constructor(protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ prestationProduit }) => {
            this.prestationProduit = prestationProduit;
        });
    }

    previousState() {
        window.history.back();
    }
}
