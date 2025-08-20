import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { PrestationProduit } from 'app/shared/model/prestation-produit.model';
import { PrestationProduitService } from './prestation-produit.service';
import { PrestationProduitComponent } from './prestation-produit.component';
import { PrestationProduitDetailComponent } from './prestation-produit-detail.component';
import { PrestationProduitUpdateComponent } from './prestation-produit-update.component';
import { PrestationProduitDeletePopupComponent } from './prestation-produit-delete-dialog.component';
import { IPrestationProduit } from 'app/shared/model/prestation-produit.model';

@Injectable({ providedIn: 'root' })
export class PrestationProduitResolve implements Resolve<IPrestationProduit> {
    constructor(private service: PrestationProduitService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<IPrestationProduit> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<PrestationProduit>) => response.ok),
                map((prestationProduit: HttpResponse<PrestationProduit>) => prestationProduit.body)
            );
        }
        return of(new PrestationProduit());
    }
}

export const prestationProduitRoute: Routes = [
    {
        path: '',
        component: PrestationProduitComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'PrestationProduits'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/view',
        component: PrestationProduitDetailComponent,
        resolve: {
            prestationProduit: PrestationProduitResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'PrestationProduits'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'new',
        component: PrestationProduitUpdateComponent,
        resolve: {
            prestationProduit: PrestationProduitResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'PrestationProduits'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/edit',
        component: PrestationProduitUpdateComponent,
        resolve: {
            prestationProduit: PrestationProduitResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'PrestationProduits'
        },
        canActivate: [UserRouteAccessService]
    }
];

export const prestationProduitPopupRoute: Routes = [
    {
        path: ':id/delete',
        component: PrestationProduitDeletePopupComponent,
        resolve: {
            prestationProduit: PrestationProduitResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'PrestationProduits'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
];
