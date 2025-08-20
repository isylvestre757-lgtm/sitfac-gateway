import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { DetailOrdonnance } from 'app/shared/model/detail-ordonnance.model';
import { DetailOrdonnanceService } from './detail-ordonnance.service';
import { DetailOrdonnanceComponent } from './detail-ordonnance.component';
import { DetailOrdonnanceDetailComponent } from './detail-ordonnance-detail.component';
import { DetailOrdonnanceUpdateComponent } from './detail-ordonnance-update.component';
import { DetailOrdonnanceDeletePopupComponent } from './detail-ordonnance-delete-dialog.component';
import { IDetailOrdonnance } from 'app/shared/model/detail-ordonnance.model';

@Injectable({ providedIn: 'root' })
export class DetailOrdonnanceResolve implements Resolve<IDetailOrdonnance> {
    constructor(private service: DetailOrdonnanceService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<IDetailOrdonnance> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<DetailOrdonnance>) => response.ok),
                map((detailOrdonnance: HttpResponse<DetailOrdonnance>) => detailOrdonnance.body)
            );
        }
        return of(new DetailOrdonnance());
    }
}

export const detailOrdonnanceRoute: Routes = [
    {
        path: '',
        component: DetailOrdonnanceComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'DetailOrdonnances'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/view',
        component: DetailOrdonnanceDetailComponent,
        resolve: {
            detailOrdonnance: DetailOrdonnanceResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'DetailOrdonnances'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'new',
        component: DetailOrdonnanceUpdateComponent,
        resolve: {
            detailOrdonnance: DetailOrdonnanceResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'DetailOrdonnances'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/edit',
        component: DetailOrdonnanceUpdateComponent,
        resolve: {
            detailOrdonnance: DetailOrdonnanceResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'DetailOrdonnances'
        },
        canActivate: [UserRouteAccessService]
    }
];

export const detailOrdonnancePopupRoute: Routes = [
    {
        path: ':id/delete',
        component: DetailOrdonnanceDeletePopupComponent,
        resolve: {
            detailOrdonnance: DetailOrdonnanceResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'DetailOrdonnances'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
];
