import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { FactureIndivSortie } from 'app/shared/model/facture-indiv-sortie.model';
import { FactureIndivSortieService } from './facture-indiv-sortie.service';
import { FactureIndivSortieComponent } from './facture-indiv-sortie.component';
import { FactureIndivSortieDetailComponent } from './facture-indiv-sortie-detail.component';
import { FactureIndivSortieUpdateComponent } from './facture-indiv-sortie-update.component';
import { FactureIndivSortieDeletePopupComponent } from './facture-indiv-sortie-delete-dialog.component';
import { IFactureIndivSortie } from 'app/shared/model/facture-indiv-sortie.model';

@Injectable({ providedIn: 'root' })
export class FactureIndivSortieResolve implements Resolve<IFactureIndivSortie> {
    constructor(private service: FactureIndivSortieService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<IFactureIndivSortie> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<FactureIndivSortie>) => response.ok),
                map((factureIndivSortie: HttpResponse<FactureIndivSortie>) => factureIndivSortie.body)
            );
        }
        return of(new FactureIndivSortie());
    }
}

export const factureIndivSortieRoute: Routes = [
    {
        path: '',
        component: FactureIndivSortieComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'FactureIndivSorties'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/view',
        component: FactureIndivSortieDetailComponent,
        resolve: {
            factureIndivSortie: FactureIndivSortieResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'FactureIndivSorties'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'new',
        component: FactureIndivSortieUpdateComponent,
        resolve: {
            factureIndivSortie: FactureIndivSortieResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'FactureIndivSorties'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/edit',
        component: FactureIndivSortieUpdateComponent,
        resolve: {
            factureIndivSortie: FactureIndivSortieResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'FactureIndivSorties'
        },
        canActivate: [UserRouteAccessService]
    }
];

export const factureIndivSortiePopupRoute: Routes = [
    {
        path: ':id/delete',
        component: FactureIndivSortieDeletePopupComponent,
        resolve: {
            factureIndivSortie: FactureIndivSortieResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'FactureIndivSorties'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
];
