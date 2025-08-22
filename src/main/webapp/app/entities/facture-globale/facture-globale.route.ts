import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { FactureGlobale } from 'app/shared/model/facture-globale.model';
import { FactureGlobaleService } from './facture-globale.service';
import { FactureGlobaleComponent } from './facture-globale.component';
import { FactureGlobaleDetailComponent } from './facture-globale-detail.component';
import { FactureGlobaleUpdateComponent } from './facture-globale-update.component';
import { FactureGlobaleDeletePopupComponent } from './facture-globale-delete-dialog.component';
import { FactureGlobaleRejetComponent } from './facture-globale-rejet.component';
import { FactureGlobaleRejetDetailComponent } from './facture-globale-rejet-detail.component';
import { IFactureGlobale } from 'app/shared/model/facture-globale.model';
import { FactureGlobaleEditionComponent } from './facture-globale-edition.component';
import { FactureGlobaleGenerationPopupComponent } from './facture-globale-generation-dialog.component';
import { FactureGlobaleDistrictComponent } from './facture-globale-district.component';

@Injectable({ providedIn: 'root' })
export class FactureGlobaleResolve implements Resolve<IFactureGlobale> {
    constructor(private service: FactureGlobaleService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<IFactureGlobale> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<FactureGlobale>) => response.ok),
                map((factureGlobale: HttpResponse<FactureGlobale>) => factureGlobale.body)
            );
        }
        return of(new FactureGlobale());
    }
}

export const factureGlobaleRoute: Routes = [
    {
        path: '',
        component: FactureGlobaleComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'FactureGlobales'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'district',
        component: FactureGlobaleDistrictComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'FactureGlobales'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/view',
        component: FactureGlobaleDetailComponent,
        resolve: {
            factureGlobale: FactureGlobaleResolve,
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'FactureGlobales'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'new',
        component: FactureGlobaleUpdateComponent,
        resolve: {
            factureGlobale: FactureGlobaleResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'FactureGlobales'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/edit',
        component: FactureGlobaleUpdateComponent,
        resolve: {
            factureGlobale: FactureGlobaleResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'FactureGlobales'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'edition',
        component: FactureGlobaleEditionComponent,
        resolve: {
            factureGlobale: FactureGlobaleResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'FactureGlobales'
        },
        canActivate: [UserRouteAccessService]
    }
];

export const factureGlobalePopupRoute: Routes = [
    {
        path: ':id/delete',
        component: FactureGlobaleDeletePopupComponent,
        resolve: {
            factureGlobale: FactureGlobaleResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'FactureGlobales'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    },
    {
        path: 'edition/generation',
        component: FactureGlobaleGenerationPopupComponent,
        resolve: {
            factureGlobale: FactureGlobaleResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'FactureGlobales'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    },
    {
        path: 'rejetees',
        component: FactureGlobaleRejetComponent,
        resolve: {
            factureGlobale: FactureGlobaleResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'FactureGlobales'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'rejetees/detail/:id',
        component: FactureGlobaleRejetDetailComponent,
        resolve: {
            factureGlobale: FactureGlobaleResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Détail Facture rejetée'
        },
        canActivate: [UserRouteAccessService]
    }
];
