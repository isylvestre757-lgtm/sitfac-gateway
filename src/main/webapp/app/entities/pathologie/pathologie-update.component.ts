import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { IPathologie } from 'app/shared/model/pathologie.model';
import { PathologieService } from './pathologie.service';

@Component({
    selector: 'jhi-pathologie-update',
    templateUrl: './pathologie-update.component.html'
})
export class PathologieUpdateComponent implements OnInit {
    pathologie: IPathologie;
    isSaving: boolean;

    constructor(protected pathologieService: PathologieService, protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ pathologie }) => {
            this.pathologie = pathologie;
        });
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        if (this.pathologie.id !== undefined) {
            this.subscribeToSaveResponse(this.pathologieService.update(this.pathologie));
        } else {
            this.subscribeToSaveResponse(this.pathologieService.create(this.pathologie));
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<IPathologie>>) {
        result.subscribe((res: HttpResponse<IPathologie>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
    }

    protected onSaveSuccess() {
        this.isSaving = false;
        this.previousState();
    }

    protected onSaveError() {
        this.isSaving = false;
    }
}
