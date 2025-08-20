import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { IPersonne } from 'app/shared/model/personne.model';

@Component({
    selector: 'jhi-personne-detail',
    templateUrl: './compte-prestataire-detail.component.html'
})
export class ComptePrestataireDetailComponent implements OnInit {
    personne: IPersonne;
    userId: number;

    constructor(protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ personne }) => {
            this.personne = personne;
        });

        this.userId = Number(this.activatedRoute.snapshot.paramMap.get('id'));
    }

    previousState() {
        window.history.back();
    }
}
