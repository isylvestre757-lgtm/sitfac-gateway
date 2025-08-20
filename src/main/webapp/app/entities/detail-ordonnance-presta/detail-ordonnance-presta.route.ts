import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { DetailOrdonnancePresta } from 'app/shared/model/detail-ordonnance-presta.model';
import { DetailOrdonnancePrestaService } from './detail-ordonnance-presta.service';
import { DetailOrdonnancePrestaComponent } from './detail-ordonnance-presta.component';
import { DetailOrdonnancePrestaDetailComponent } from './detail-ordonnance-presta-detail.component';
import { DetailOrdonnancePrestaUpdateComponent } from './detail-ordonnance-presta-update.component';
import { DetailOrdonnancePrestaDeletePopupComponent } from './detail-ordonnance-presta-delete-dialog.component';
import { IDetailOrdonnancePresta } from 'app/shared/model/detail-ordonnance-presta.model';

@Injectable({ providedIn: 'root' })
export class DetailOrdonnancePrestaResolve implements Resolve<IDetailOrdonnancePresta> {
    constructor(private service: DetailOrdonnancePrestaService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<IDetailOrdonnancePresta> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<DetailOrdonnancePresta>) => response.ok),
                map((detailOrdonnancePresta: HttpResponse<DetailOrdonnancePresta>) => detailOrdonnancePresta.body)
            );
        }
        return of(new DetailOrdonnancePresta());
    }
}

export const detailOrdonnancePrestaRoute: Routes = [
    {
        path: '',
        component: DetailOrdonnancePrestaComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'DetailOrdonnancePrestas'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/view',
        component: DetailOrdonnancePrestaDetailComponent,
        resolve: {
            detailOrdonnancePresta: DetailOrdonnancePrestaResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'DetailOrdonnancePrestas'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'new',
        component: DetailOrdonnancePrestaUpdateComponent,
        resolve: {
            detailOrdonnancePresta: DetailOrdonnancePrestaResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'DetailOrdonnancePrestas'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/edit',
        component: DetailOrdonnancePrestaUpdateComponent,
        resolve: {
            detailOrdonnancePresta: DetailOrdonnancePrestaResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'DetailOrdonnancePrestas'
        },
        canActivate: [UserRouteAccessService]
    }
];

export const detailOrdonnancePrestaPopupRoute: Routes = [
    {
        path: ':id/delete',
        component: DetailOrdonnancePrestaDeletePopupComponent,
        resolve: {
            detailOrdonnancePresta: DetailOrdonnancePrestaResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'DetailOrdonnancePrestas'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
];
