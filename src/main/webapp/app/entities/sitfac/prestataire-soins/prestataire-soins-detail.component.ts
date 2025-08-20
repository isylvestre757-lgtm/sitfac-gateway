import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { IPrestataireSoins } from 'app/shared/model/sitfac/prestataire-soins.model';

@Component({
    selector: 'jhi-prestataire-soins-detail',
    templateUrl: './prestataire-soins-detail.component.html'
})
export class PrestataireSoinsDetailComponent implements OnInit {
    prestataireSoins: IPrestataireSoins;

    constructor(protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ prestataireSoins }) => {
            this.prestataireSoins = prestataireSoins;
        });
    }

    previousState() {
        window.history.back();
    }
}
