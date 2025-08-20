import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { IDetailFactureGlobal } from 'app/shared/model/detail-facture-global.model';

@Component({
    selector: 'jhi-detail-facture-global-detail',
    templateUrl: './detail-facture-global-detail.component.html'
})
export class DetailFactureGlobalDetailComponent implements OnInit {
    detailFactureGlobal: IDetailFactureGlobal;

    constructor(protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ detailFactureGlobal }) => {
            this.detailFactureGlobal = detailFactureGlobal;
        });
    }

    previousState() {
        window.history.back();
    }
}
