import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { FactureIndividuelRejet } from 'app/shared/model/facture-individuel-rejet.model';
import { FactureIndividuelRejetService } from './facture-individuel-rejet.service';
import { FactureIndividuelRejetComponent } from './facture-individuel-rejet.component';
import { FactureIndividuelRejetDetailComponent } from './facture-individuel-rejet-detail.component';
import { FactureIndividuelRejetUpdateComponent } from './facture-individuel-rejet-update.component';
import { FactureIndividuelRejetDeletePopupComponent } from './facture-individuel-rejet-delete-dialog.component';
import { IFactureIndividuelRejet } from 'app/shared/model/facture-individuel-rejet.model';

@Injectable({ providedIn: 'root' })
export class FactureIndividuelRejetResolve implements Resolve<IFactureIndividuelRejet> {
    constructor(private service: FactureIndividuelRejetService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<IFactureIndividuelRejet> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<FactureIndividuelRejet>) => response.ok),
                map((factureIndividuelRejet: HttpResponse<FactureIndividuelRejet>) => factureIndividuelRejet.body)
            );
        }
        return of(new FactureIndividuelRejet());
    }
}

export const factureIndividuelRejetRoute: Routes = [
    {
        path: '',
        component: FactureIndividuelRejetComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'FactureIndividuelRejets'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/view',
        component: FactureIndividuelRejetDetailComponent,
        resolve: {
            factureIndividuelRejet: FactureIndividuelRejetResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'FactureIndividuelRejets'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'new',
        component: FactureIndividuelRejetUpdateComponent,
        resolve: {
            factureIndividuelRejet: FactureIndividuelRejetResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'FactureIndividuelRejets'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/edit',
        component: FactureIndividuelRejetUpdateComponent,
        resolve: {
            factureIndividuelRejet: FactureIndividuelRejetResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'FactureIndividuelRejets'
        },
        canActivate: [UserRouteAccessService]
    }
];

export const factureIndividuelRejetPopupRoute: Routes = [
    {
        path: ':id/delete',
        component: FactureIndividuelRejetDeletePopupComponent,
        resolve: {
            factureIndividuelRejet: FactureIndividuelRejetResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'FactureIndividuelRejets'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
];
