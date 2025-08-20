import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { DetailEntree } from 'app/shared/model/detail-entree.model';
import { DetailEntreeService } from './detail-entree.service';
import { DetailEntreeComponent } from './detail-entree.component';
import { DetailEntreeDetailComponent } from './detail-entree-detail.component';
import { DetailEntreeUpdateComponent } from './detail-entree-update.component';
import { DetailEntreeDeletePopupComponent } from './detail-entree-delete-dialog.component';
import { IDetailEntree } from 'app/shared/model/detail-entree.model';

@Injectable({ providedIn: 'root' })
export class DetailEntreeResolve implements Resolve<IDetailEntree> {
    constructor(private service: DetailEntreeService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<IDetailEntree> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<DetailEntree>) => response.ok),
                map((detailEntree: HttpResponse<DetailEntree>) => detailEntree.body)
            );
        }
        return of(new DetailEntree());
    }
}

export const detailEntreeRoute: Routes = [
    {
        path: '',
        component: DetailEntreeComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'DetailEntrees'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/view',
        component: DetailEntreeDetailComponent,
        resolve: {
            detailEntree: DetailEntreeResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'DetailEntrees'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'new',
        component: DetailEntreeUpdateComponent,
        resolve: {
            detailEntree: DetailEntreeResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'DetailEntrees'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/edit',
        component: DetailEntreeUpdateComponent,
        resolve: {
            detailEntree: DetailEntreeResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'DetailEntrees'
        },
        canActivate: [UserRouteAccessService]
    }
];

export const detailEntreePopupRoute: Routes = [
    {
        path: ':id/delete',
        component: DetailEntreeDeletePopupComponent,
        resolve: {
            detailEntree: DetailEntreeResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'DetailEntrees'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
];
