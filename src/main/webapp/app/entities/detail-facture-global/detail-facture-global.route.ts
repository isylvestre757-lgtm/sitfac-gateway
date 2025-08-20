import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { DetailFactureGlobal } from 'app/shared/model/detail-facture-global.model';
import { DetailFactureGlobalService } from './detail-facture-global.service';
import { DetailFactureGlobalComponent } from './detail-facture-global.component';
import { DetailFactureGlobalDetailComponent } from './detail-facture-global-detail.component';
import { DetailFactureGlobalUpdateComponent } from './detail-facture-global-update.component';
import { DetailFactureGlobalDeletePopupComponent } from './detail-facture-global-delete-dialog.component';
import { IDetailFactureGlobal } from 'app/shared/model/detail-facture-global.model';

@Injectable({ providedIn: 'root' })
export class DetailFactureGlobalResolve implements Resolve<IDetailFactureGlobal> {
    constructor(private service: DetailFactureGlobalService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<IDetailFactureGlobal> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<DetailFactureGlobal>) => response.ok),
                map((detailFactureGlobal: HttpResponse<DetailFactureGlobal>) => detailFactureGlobal.body)
            );
        }
        return of(new DetailFactureGlobal());
    }
}

export const detailFactureGlobalRoute: Routes = [
    {
        path: '',
        component: DetailFactureGlobalComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'DetailFactureGlobals'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/view',
        component: DetailFactureGlobalDetailComponent,
        resolve: {
            detailFactureGlobal: DetailFactureGlobalResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'DetailFactureGlobals'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'new',
        component: DetailFactureGlobalUpdateComponent,
        resolve: {
            detailFactureGlobal: DetailFactureGlobalResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'DetailFactureGlobals'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/edit',
        component: DetailFactureGlobalUpdateComponent,
        resolve: {
            detailFactureGlobal: DetailFactureGlobalResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'DetailFactureGlobals'
        },
        canActivate: [UserRouteAccessService]
    }
];

export const detailFactureGlobalPopupRoute: Routes = [
    {
        path: ':id/delete',
        component: DetailFactureGlobalDeletePopupComponent,
        resolve: {
            detailFactureGlobal: DetailFactureGlobalResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'DetailFactureGlobals'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
];
