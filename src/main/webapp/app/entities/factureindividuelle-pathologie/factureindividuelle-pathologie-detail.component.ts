import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { IFactureindividuellePathologie } from 'app/shared/model/factureindividuelle-pathologie.model';

@Component({
    selector: 'jhi-factureindividuelle-pathologie-detail',
    templateUrl: './factureindividuelle-pathologie-detail.component.html'
})
export class FactureindividuellePathologieDetailComponent implements OnInit {
    factureindividuellePathologie: IFactureindividuellePathologie;

    constructor(protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ factureindividuellePathologie }) => {
            this.factureindividuellePathologie = factureindividuellePathologie;
        });
    }

    previousState() {
        window.history.back();
    }
}
