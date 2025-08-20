import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { DetailOrdonnanceMedic } from 'app/shared/model/detail-ordonnance-medic.model';
import { DetailOrdonnanceMedicService } from './detail-ordonnance-medic.service';
import { DetailOrdonnanceMedicComponent } from './detail-ordonnance-medic.component';
import { DetailOrdonnanceMedicDetailComponent } from './detail-ordonnance-medic-detail.component';
import { DetailOrdonnanceMedicUpdateComponent } from './detail-ordonnance-medic-update.component';
import { DetailOrdonnanceMedicDeletePopupComponent } from './detail-ordonnance-medic-delete-dialog.component';
import { IDetailOrdonnanceMedic } from 'app/shared/model/detail-ordonnance-medic.model';

@Injectable({ providedIn: 'root' })
export class DetailOrdonnanceMedicResolve implements Resolve<IDetailOrdonnanceMedic> {
    constructor(private service: DetailOrdonnanceMedicService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<IDetailOrdonnanceMedic> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<DetailOrdonnanceMedic>) => response.ok),
                map((detailOrdonnanceMedic: HttpResponse<DetailOrdonnanceMedic>) => detailOrdonnanceMedic.body)
            );
        }
        return of(new DetailOrdonnanceMedic());
    }
}

export const detailOrdonnanceMedicRoute: Routes = [
    {
        path: '',
        component: DetailOrdonnanceMedicComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'DetailOrdonnanceMedics'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/view',
        component: DetailOrdonnanceMedicDetailComponent,
        resolve: {
            detailOrdonnanceMedic: DetailOrdonnanceMedicResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'DetailOrdonnanceMedics'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'new',
        component: DetailOrdonnanceMedicUpdateComponent,
        resolve: {
            detailOrdonnanceMedic: DetailOrdonnanceMedicResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'DetailOrdonnanceMedics'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/edit',
        component: DetailOrdonnanceMedicUpdateComponent,
        resolve: {
            detailOrdonnanceMedic: DetailOrdonnanceMedicResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'DetailOrdonnanceMedics'
        },
        canActivate: [UserRouteAccessService]
    }
];

export const detailOrdonnanceMedicPopupRoute: Routes = [
    {
        path: ':id/delete',
        component: DetailOrdonnanceMedicDeletePopupComponent,
        resolve: {
            detailOrdonnanceMedic: DetailOrdonnanceMedicResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'DetailOrdonnanceMedics'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
];
