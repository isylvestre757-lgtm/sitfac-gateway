import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { EnrolUser } from 'app/shared/model/enrol-user.model';
import { EnrolUserService } from './enrol-user.service';
import { EnrolUserComponent } from './enrol-user.component';
import { EnrolUserDetailComponent } from './enrol-user-detail.component';
import { EnrolUserUpdateComponent } from './enrol-user-update.component';
import { EnrolUserDeletePopupComponent } from './enrol-user-delete-dialog.component';
import { IEnrolUser } from 'app/shared/model/enrol-user.model';

@Injectable({ providedIn: 'root' })
export class EnrolUserResolve implements Resolve<IEnrolUser> {
    constructor(private service: EnrolUserService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<IEnrolUser> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<EnrolUser>) => response.ok),
                map((enrolUser: HttpResponse<EnrolUser>) => enrolUser.body)
            );
        }
        return of(new EnrolUser());
    }
}

export const enrolUserRoute: Routes = [
    {
        path: '/enrol-user',
        component: EnrolUserComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'EnrolUsers'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/view',
        component: EnrolUserDetailComponent,
        resolve: {
            enrolUser: EnrolUserResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'EnrolUsers'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'new',
        component: EnrolUserUpdateComponent,
        resolve: {
            enrolUser: EnrolUserResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'EnrolUsers'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/edit',
        component: EnrolUserUpdateComponent,
        resolve: {
            enrolUser: EnrolUserResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'EnrolUsers'
        },
        canActivate: [UserRouteAccessService]
    }
];

export const enrolUserPopupRoute: Routes = [
    {
        path: ':id/delete',
        component: EnrolUserDeletePopupComponent,
        resolve: {
            enrolUser: EnrolUserResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'EnrolUsers'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
];
