import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { IDetailFactureIndivPresta } from 'app/shared/model/detail-facture-indiv-presta.model';

@Component({
    selector: 'jhi-detail-facture-indiv-presta-detail',
    templateUrl: './detail-facture-indiv-presta-detail.component.html'
})
export class DetailFactureIndivPrestaDetailComponent implements OnInit {
    detailFactureIndivPresta: IDetailFactureIndivPresta;

    constructor(protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ detailFactureIndivPresta }) => {
            this.detailFactureIndivPresta = detailFactureIndivPresta;
        });
    }

    previousState() {
        window.history.back();
    }
}
