import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import * as moment from 'moment';
import { IEnrolUser } from 'app/shared/model/enrol-user.model';
import { EnrolUserService } from './enrol-user.service';

@Component({
    selector: 'jhi-enrol-user-update',
    templateUrl: './enrol-user-update.component.html'
})
export class EnrolUserUpdateComponent implements OnInit {
    enrolUser: IEnrolUser;
    isSaving: boolean;
    dateEnrolementDp: any;

    constructor(protected enrolUserService: EnrolUserService, protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ enrolUser }) => {
            this.enrolUser = enrolUser;
        });
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        if (this.enrolUser.id !== undefined) {
            this.subscribeToSaveResponse(this.enrolUserService.update(this.enrolUser));
        } else {
            this.subscribeToSaveResponse(this.enrolUserService.create(this.enrolUser));
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<IEnrolUser>>) {
        result.subscribe((res: HttpResponse<IEnrolUser>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
    }

    protected onSaveSuccess() {
        this.isSaving = false;
        this.previousState();
    }

    protected onSaveError() {
        this.isSaving = false;
    }
}
