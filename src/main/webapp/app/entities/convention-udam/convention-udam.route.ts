import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
//import { Convention } from 'app/shared/model/convention.model';
import { ConventionPretty } from 'app/shared/model/convention-pretty.model';
import { ConventionUdamService } from './convention-udam.service';
import { ConventionUdamComponent } from './convention-udam.component';
import { ConventionUdamDetailComponent } from './convention-udam-detail.component';
import { IConventionPretty } from 'app/shared/model/convention-pretty.model';

@Injectable({ providedIn: 'root' })
export class ConventionUdamResolve implements Resolve<IConventionPretty> {
    constructor(private service: ConventionUdamService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<IConventionPretty> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<IConventionPretty>) => response.ok),
                map((convention: HttpResponse<IConventionPretty>) => convention.body)
            );
        }
        return of(new ConventionPretty());
    }
}

export const conventionUdamRoute: Routes = [
    {
        path: '',
        component: ConventionUdamComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'Conventions'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/view',
        component: ConventionUdamDetailComponent,
        resolve: {
            convention: ConventionUdamResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Conventions'
        },
        canActivate: [UserRouteAccessService]
    }
];
