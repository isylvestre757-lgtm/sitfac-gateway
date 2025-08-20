import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { TarifPrestation } from 'app/shared/model/tarif-prestation.model';
import { TarifPrestationService } from './tarif-prestation.service';
import { TarifPrestationComponent } from './tarif-prestation.component';
import { TarifPrestationDetailComponent } from './tarif-prestation-detail.component';
import { TarifPrestationUpdateComponent } from './tarif-prestation-update.component';
import { TarifPrestationDeletePopupComponent } from './tarif-prestation-delete-dialog.component';
import { ITarifPrestation } from 'app/shared/model/tarif-prestation.model';

@Injectable({ providedIn: 'root' })
export class TarifPrestationResolve implements Resolve<ITarifPrestation> {
    constructor(private service: TarifPrestationService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<ITarifPrestation> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<TarifPrestation>) => response.ok),
                map((tarifPrestation: HttpResponse<TarifPrestation>) => tarifPrestation.body)
            );
        }
        return of(new TarifPrestation());
    }
}

export const tarifPrestationRoute: Routes = [
    {
        path: '',
        component: TarifPrestationComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'TarifPrestations'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/view',
        component: TarifPrestationDetailComponent,
        resolve: {
            tarifPrestation: TarifPrestationResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'TarifPrestations'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'new',
        component: TarifPrestationUpdateComponent,
        resolve: {
            tarifPrestation: TarifPrestationResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'TarifPrestations'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/edit',
        component: TarifPrestationUpdateComponent,
        resolve: {
            tarifPrestation: TarifPrestationResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'TarifPrestations'
        },
        canActivate: [UserRouteAccessService]
    }
];

export const tarifPrestationPopupRoute: Routes = [
    {
        path: ':id/delete',
        component: TarifPrestationDeletePopupComponent,
        resolve: {
            tarifPrestation: TarifPrestationResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'TarifPrestations'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
];
