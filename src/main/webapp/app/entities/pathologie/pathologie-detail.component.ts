import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { IPathologie } from 'app/shared/model/pathologie.model';

@Component({
    selector: 'jhi-pathologie-detail',
    templateUrl: './pathologie-detail.component.html'
})
export class PathologieDetailComponent implements OnInit {
    pathologie: IPathologie;

    constructor(protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ pathologie }) => {
            this.pathologie = pathologie;
        });
    }

    previousState() {
        window.history.back();
    }
}
