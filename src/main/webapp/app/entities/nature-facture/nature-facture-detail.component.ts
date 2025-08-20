import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { INatureFacture } from 'app/shared/model/nature-facture.model';

@Component({
    selector: 'jhi-nature-facture-detail',
    templateUrl: './nature-facture-detail.component.html'
})
export class NatureFactureDetailComponent implements OnInit {
    natureFacture: INatureFacture;

    constructor(protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ natureFacture }) => {
            this.natureFacture = natureFacture;
        });
    }

    previousState() {
        window.history.back();
    }
}
