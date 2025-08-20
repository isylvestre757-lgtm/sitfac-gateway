import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { FactureindividuellePathologie } from 'app/shared/model/factureindividuelle-pathologie.model';
import { FactureindividuellePathologieService } from './factureindividuelle-pathologie.service';
import { FactureindividuellePathologieComponent } from './factureindividuelle-pathologie.component';
import { FactureindividuellePathologieDetailComponent } from './factureindividuelle-pathologie-detail.component';
import { FactureindividuellePathologieUpdateComponent } from './factureindividuelle-pathologie-update.component';
import { FactureindividuellePathologieDeletePopupComponent } from './factureindividuelle-pathologie-delete-dialog.component';
import { IFactureindividuellePathologie } from 'app/shared/model/factureindividuelle-pathologie.model';

@Injectable({ providedIn: 'root' })
export class FactureindividuellePathologieResolve implements Resolve<IFactureindividuellePathologie> {
    constructor(private service: FactureindividuellePathologieService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<IFactureindividuellePathologie> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<FactureindividuellePathologie>) => response.ok),
                map((factureindividuellePathologie: HttpResponse<FactureindividuellePathologie>) => factureindividuellePathologie.body)
            );
        }
        return of(new FactureindividuellePathologie());
    }
}

export const factureindividuellePathologieRoute: Routes = [
    {
        path: '',
        component: FactureindividuellePathologieComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'FactureindividuellePathologies'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/view',
        component: FactureindividuellePathologieDetailComponent,
        resolve: {
            factureindividuellePathologie: FactureindividuellePathologieResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'FactureindividuellePathologies'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'new',
        component: FactureindividuellePathologieUpdateComponent,
        resolve: {
            factureindividuellePathologie: FactureindividuellePathologieResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'FactureindividuellePathologies'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/edit',
        component: FactureindividuellePathologieUpdateComponent,
        resolve: {
            factureindividuellePathologie: FactureindividuellePathologieResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'FactureindividuellePathologies'
        },
        canActivate: [UserRouteAccessService]
    }
];

export const factureindividuellePathologiePopupRoute: Routes = [
    {
        path: ':id/delete',
        component: FactureindividuellePathologieDeletePopupComponent,
        resolve: {
            factureindividuellePathologie: FactureindividuellePathologieResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'FactureindividuellePathologies'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
];
