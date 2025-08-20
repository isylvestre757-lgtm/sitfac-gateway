import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { Pathologie } from 'app/shared/model/pathologie.model';
import { PathologieService } from './pathologie.service';
import { PathologieComponent } from './pathologie.component';
import { PathologieDetailComponent } from './pathologie-detail.component';
import { PathologieUpdateComponent } from './pathologie-update.component';
import { PathologieDeletePopupComponent } from './pathologie-delete-dialog.component';
import { IPathologie } from 'app/shared/model/pathologie.model';

@Injectable({ providedIn: 'root' })
export class PathologieResolve implements Resolve<IPathologie> {
    constructor(private service: PathologieService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<IPathologie> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<Pathologie>) => response.ok),
                map((pathologie: HttpResponse<Pathologie>) => pathologie.body)
            );
        }
        return of(new Pathologie());
    }
}

export const pathologieRoute: Routes = [
    {
        path: '',
        component: PathologieComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'Pathologies'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/view',
        component: PathologieDetailComponent,
        resolve: {
            pathologie: PathologieResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Pathologies'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'new',
        component: PathologieUpdateComponent,
        resolve: {
            pathologie: PathologieResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Pathologies'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/edit',
        component: PathologieUpdateComponent,
        resolve: {
            pathologie: PathologieResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Pathologies'
        },
        canActivate: [UserRouteAccessService]
    }
];

export const pathologiePopupRoute: Routes = [
    {
        path: ':id/delete',
        component: PathologieDeletePopupComponent,
        resolve: {
            pathologie: PathologieResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Pathologies'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
];
