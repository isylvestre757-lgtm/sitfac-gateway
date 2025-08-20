import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { PrestataireSoins } from 'app/shared/model/sitfac/prestataire-soins.model';
import { PrestataireSoinsService } from './prestataire-soins.service';
import { PrestataireSoinsComponent } from './prestataire-soins.component';
import { PrestataireSoinsDetailComponent } from './prestataire-soins-detail.component';
import { PrestataireSoinsUpdateComponent } from './prestataire-soins-update.component';
import { PrestataireSoinsDeletePopupComponent } from './prestataire-soins-delete-dialog.component';
import { IPrestataireSoins } from 'app/shared/model/sitfac/prestataire-soins.model';

@Injectable({ providedIn: 'root' })
export class PrestataireSoinsResolve implements Resolve<IPrestataireSoins> {
    constructor(private service: PrestataireSoinsService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<IPrestataireSoins> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<PrestataireSoins>) => response.ok),
                map((prestataireSoins: HttpResponse<PrestataireSoins>) => prestataireSoins.body)
            );
        }
        return of(new PrestataireSoins());
    }
}

export const prestataireSoinsRoute: Routes = [
    {
        path: '',
        component: PrestataireSoinsComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'PrestataireSoins'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/view',
        component: PrestataireSoinsDetailComponent,
        resolve: {
            prestataireSoins: PrestataireSoinsResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'PrestataireSoins'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'new',
        component: PrestataireSoinsUpdateComponent,
        resolve: {
            prestataireSoins: PrestataireSoinsResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'PrestataireSoins'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/edit',
        component: PrestataireSoinsUpdateComponent,
        resolve: {
            prestataireSoins: PrestataireSoinsResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'PrestataireSoins'
        },
        canActivate: [UserRouteAccessService]
    }
];

export const prestataireSoinsPopupRoute: Routes = [
    {
        path: ':id/delete',
        component: PrestataireSoinsDeletePopupComponent,
        resolve: {
            prestataireSoins: PrestataireSoinsResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'PrestataireSoins'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
];
