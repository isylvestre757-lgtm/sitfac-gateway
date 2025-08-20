import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';

import { IConvention } from 'app/shared/model/convention.model';
import { IServiceConvention } from 'app/shared/model/service-convention.model';
import { IServiceOffert } from 'app/shared/model/service-offert.model';
import { JhiAlertService } from 'ng-jhipster';
import { ConventionUdamService } from '.';
import { HttpErrorResponse, HttpResponse } from '@angular/common/http';

@Component({
    selector: 'jhi-convention-detail',
    templateUrl: './convention-udam-detail.component.html',
    styleUrls: ['./convention-udam.scss']
})
export class ConventionUdamDetailComponent implements OnInit {
    convention: IConvention;
    serviceConventions: IServiceConvention[];
    serviceOfferts: IServiceOffert[];

    constructor(
        protected activatedRoute: ActivatedRoute,
        protected jhiAlertService: JhiAlertService,
        protected conventionService: ConventionUdamService
    ) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ convention }) => {
            this.convention = convention;

            this.getServiceOffertsByConvention();
        });
    }

    getServiceOffertsByConvention() {
        this.conventionService.queryServiceOffertsByConvention({ conventionId: this.convention.id }).subscribe(
            (res: HttpResponse<IServiceOffert[]>) => {
                this.serviceOfferts = res.body;
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );
    }

    protected onError(errorMessage: string) {
        this.jhiAlertService.error(errorMessage, null, null);
    }

    previousState() {
        window.history.back();
    }
}
