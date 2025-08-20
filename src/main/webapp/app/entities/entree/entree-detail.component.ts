import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { IEntree } from 'app/shared/model/entree.model';
import { EntreeService } from './entree.service';
import { IDetailEntree } from 'app/shared/model/detail-entree.model';

@Component({
    selector: 'jhi-entree-detail',
    templateUrl: './entree-detail.component.html',
    styleUrls: ['./entree.scss']
})
export class EntreeDetailComponent implements OnInit {
    entree: IEntree;
    detailEntrees: IDetailEntree[];

    constructor(protected activatedRoute: ActivatedRoute, protected entreeService: EntreeService) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ entree }) => {
            this.entree = entree;
            // console.log(this.entree.produit.estIdentifiable);
            // console.log(this.entree);
            if (this.entree.produit.estIdentifiable) {
                this.detailEntrees = this.entree.detailsEntreeDTO;
            }
        });
    }

    previousState() {
        window.history.back();
    }
}
