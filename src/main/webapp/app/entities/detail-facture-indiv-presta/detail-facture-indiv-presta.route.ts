import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { DetailFactureIndivPresta } from 'app/shared/model/detail-facture-indiv-presta.model';
import { DetailFactureIndivPrestaService } from './detail-facture-indiv-presta.service';
import { DetailFactureIndivPrestaComponent } from './detail-facture-indiv-presta.component';
import { DetailFactureIndivPrestaDetailComponent } from './detail-facture-indiv-presta-detail.component';
import { DetailFactureIndivPrestaUpdateComponent } from './detail-facture-indiv-presta-update.component';
import { DetailFactureIndivPrestaDeletePopupComponent } from './detail-facture-indiv-presta-delete-dialog.component';
import { IDetailFactureIndivPresta } from 'app/shared/model/detail-facture-indiv-presta.model';

@Injectable({ providedIn: 'root' })
export class DetailFactureIndivPrestaResolve implements Resolve<IDetailFactureIndivPresta> {
    constructor(private service: DetailFactureIndivPrestaService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<IDetailFactureIndivPresta> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<DetailFactureIndivPresta>) => response.ok),
                map((detailFactureIndivPresta: HttpResponse<DetailFactureIndivPresta>) => detailFactureIndivPresta.body)
            );
        }
        return of(new DetailFactureIndivPresta());
    }
}

export const detailFactureIndivPrestaRoute: Routes = [
    {
        path: '',
        component: DetailFactureIndivPrestaComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'DetailFactureIndivPrestas'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/view',
        component: DetailFactureIndivPrestaDetailComponent,
        resolve: {
            detailFactureIndivPresta: DetailFactureIndivPrestaResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'DetailFactureIndivPrestas'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'new',
        component: DetailFactureIndivPrestaUpdateComponent,
        resolve: {
            detailFactureIndivPresta: DetailFactureIndivPrestaResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'DetailFactureIndivPrestas'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/edit',
        component: DetailFactureIndivPrestaUpdateComponent,
        resolve: {
            detailFactureIndivPresta: DetailFactureIndivPrestaResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'DetailFactureIndivPrestas'
        },
        canActivate: [UserRouteAccessService]
    }
];

export const detailFactureIndivPrestaPopupRoute: Routes = [
    {
        path: ':id/delete',
        component: DetailFactureIndivPrestaDeletePopupComponent,
        resolve: {
            detailFactureIndivPresta: DetailFactureIndivPrestaResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'DetailFactureIndivPrestas'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
];
