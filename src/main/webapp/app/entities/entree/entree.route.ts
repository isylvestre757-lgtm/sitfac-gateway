import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { Entree } from 'app/shared/model/entree.model';
import { EntreeService } from './entree.service';
import { EntreeComponent } from './entree.component';
import { EntreeDetailComponent } from './entree-detail.component';
import { EntreeUpdateComponent } from './entree-update.component';
import { EntreeDeletePopupComponent } from './entree-delete-dialog.component';
import { IEntree } from 'app/shared/model/entree.model';

@Injectable({ providedIn: 'root' })
export class EntreeResolve implements Resolve<IEntree> {
    constructor(private service: EntreeService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<IEntree> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<Entree>) => response.ok),
                map((entree: HttpResponse<Entree>) => entree.body)
            );
        }
        return of(new Entree());
    }
}

export const entreeRoute: Routes = [
    {
        path: '',
        component: EntreeComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'Entrees'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/view',
        component: EntreeDetailComponent,
        resolve: {
            entree: EntreeResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Entrees'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'new',
        component: EntreeUpdateComponent,
        resolve: {
            entree: EntreeResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Entrees'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/edit',
        component: EntreeUpdateComponent,
        resolve: {
            entree: EntreeResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Entrees'
        },
        canActivate: [UserRouteAccessService]
    }
];

export const entreePopupRoute: Routes = [
    {
        path: ':id/delete',
        component: EntreeDeletePopupComponent,
        resolve: {
            entree: EntreeResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Entrees'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
];
