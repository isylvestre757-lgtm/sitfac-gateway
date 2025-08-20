import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { IEpisodeMaladie } from 'app/shared/model/episode-maladie.model';
import { EpisodeMaladieService } from './episode-maladie.service';

@Component({
    selector: 'jhi-episode-maladie-update',
    templateUrl: './episode-maladie-update.component.html'
})
export class EpisodeMaladieUpdateComponent implements OnInit {
    episodeMaladie: IEpisodeMaladie;
    isSaving: boolean;

    constructor(protected episodeMaladieService: EpisodeMaladieService, protected activatedRoute: ActivatedRoute) {}

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ episodeMaladie }) => {
            this.episodeMaladie = episodeMaladie;
        });
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        if (this.episodeMaladie.id !== undefined) {
            this.subscribeToSaveResponse(this.episodeMaladieService.update(this.episodeMaladie));
        } else {
            this.subscribeToSaveResponse(this.episodeMaladieService.create(this.episodeMaladie));
        }
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<IEpisodeMaladie>>) {
        result.subscribe((res: HttpResponse<IEpisodeMaladie>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
    }

    protected onSaveSuccess() {
        this.isSaving = false;
        this.previousState();
    }

    protected onSaveError() {
        this.isSaving = false;
    }
}
