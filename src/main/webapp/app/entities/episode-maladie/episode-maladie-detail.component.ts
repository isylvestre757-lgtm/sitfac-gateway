import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { IEpisodeMaladie } from 'app/shared/model/episode-maladie.model';

@Component({
    selector: 'jhi-episode-maladie-detail',
    templateUrl: './episode-maladie-detail.component.html'
})
export class EpisodeMaladieDetailComponent implements OnInit {
    episodeMaladie: IEpisodeMaladie;

    constructor(protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ episodeMaladie }) => {
            this.episodeMaladie = episodeMaladie;
        });
    }

    previousState() {
        window.history.back();
    }
}
