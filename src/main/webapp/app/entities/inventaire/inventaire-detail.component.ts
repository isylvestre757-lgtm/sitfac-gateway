import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { IInventaire } from 'app/shared/model/inventaire.model';

@Component({
    selector: 'jhi-inventaire-detail',
    templateUrl: './inventaire-detail.component.html'
})
export class InventaireDetailComponent implements OnInit {
    inventaire: IInventaire;

    constructor(protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ inventaire }) => {
            this.inventaire = inventaire;
        });
    }

    previousState() {
        window.history.back();
    }
}
