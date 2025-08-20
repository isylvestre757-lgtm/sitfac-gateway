import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { IPersonne } from 'app/shared/model/personne.model';
import { IUserInfos } from 'app/shared/dto/userInfos';
import { CompteUserService } from './compte-user.service';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { JhiAlertService } from 'ng-jhipster';
import { StateStorageService } from 'app/core';

@Component({
    selector: 'jhi-personne-detail',
    templateUrl: './compte-user-detail.component.html'
})
export class CompteUserDetailComponent implements OnInit {
    personne: IPersonne;
    usr: IUserInfos;
    constructor(
        protected activatedRoute: ActivatedRoute,
        protected compteUserService: CompteUserService,
        protected jhiAlertService: JhiAlertService,
        private stateStorageService: StateStorageService
    ) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ personne }) => {
            this.personne = personne;
        });

        console.log(' PARAMS 1 :::::::::::::::::::::', this.personne);
        console.log(' PARAMS 2 :::::::::::::::::::::', this.activatedRoute.snapshot.paramMap.get('id'));

        var idUser: number = Number(this.activatedRoute.snapshot.paramMap.get('id'));
        if (idUser) {
            this.compteUserService.getUserById(idUser).subscribe(
                (res: HttpResponse<IUserInfos>) => {
                    this.usr = res.body;

                    console.log(' PARAMS 3 :::::::::::::::::::::', this.usr);
                },
                (res: HttpErrorResponse) => this.onError(res.message)
            );
        }
    }

    protected onError(errorMessage: string) {
        this.jhiAlertService.error(errorMessage, null, null);
    }

    previousState() {
        window.history.back();
    }
}
