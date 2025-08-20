import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { IEnrolUser } from 'app/shared/model/enrol-user.model';

@Component({
    selector: 'jhi-enrol-user-detail',
    templateUrl: './enrol-user-detail.component.html'
})
export class EnrolUserDetailComponent implements OnInit {
    enrolUser: IEnrolUser;

    constructor(protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ enrolUser }) => {
            this.enrolUser = enrolUser;
        });
    }

    previousState() {
        window.history.back();
    }
}
