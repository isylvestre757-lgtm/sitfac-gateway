import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { Services } from 'app/shared/model/sitfac/services.model';
import { ServicesService } from './services.service';
import { ServicesComponent } from './services.component';
import { ServicesDetailComponent } from './services-detail.component';
import { ServicesUpdateComponent } from './services-update.component';
import { ServicesDeletePopupComponent } from './services-delete-dialog.component';
import { IServices } from 'app/shared/model/sitfac/services.model';

@Injectable({ providedIn: 'root' })
export class ServicesResolve implements Resolve<IServices> {
    constructor(private service: ServicesService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<IServices> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<Services>) => response.ok),
                map((services: HttpResponse<Services>) => services.body)
            );
        }
        return of(new Services());
    }
}

export const servicesRoute: Routes = [
    {
        path: '',
        component: ServicesComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'Services'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/view',
        component: ServicesDetailComponent,
        resolve: {
            services: ServicesResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Services'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'new',
        component: ServicesUpdateComponent,
        resolve: {
            services: ServicesResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Services'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/edit',
        component: ServicesUpdateComponent,
        resolve: {
            services: ServicesResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Services'
        },
        canActivate: [UserRouteAccessService]
    }
];

export const servicesPopupRoute: Routes = [
    {
        path: ':id/delete',
        component: ServicesDeletePopupComponent,
        resolve: {
            services: ServicesResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Services'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
];
