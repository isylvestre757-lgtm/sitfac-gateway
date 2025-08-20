import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { EpisodeMaladie } from 'app/shared/model/episode-maladie.model';
import { EpisodeMaladieService } from './episode-maladie.service';
import { EpisodeMaladieComponent } from './episode-maladie.component';
import { EpisodeMaladieDetailComponent } from './episode-maladie-detail.component';
import { EpisodeMaladieUpdateComponent } from './episode-maladie-update.component';
import { EpisodeMaladieDeletePopupComponent } from './episode-maladie-delete-dialog.component';
import { IEpisodeMaladie } from 'app/shared/model/episode-maladie.model';

@Injectable({ providedIn: 'root' })
export class EpisodeMaladieResolve implements Resolve<IEpisodeMaladie> {
    constructor(private service: EpisodeMaladieService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<IEpisodeMaladie> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<EpisodeMaladie>) => response.ok),
                map((episodeMaladie: HttpResponse<EpisodeMaladie>) => episodeMaladie.body)
            );
        }
        return of(new EpisodeMaladie());
    }
}

export const episodeMaladieRoute: Routes = [
    {
        path: '',
        component: EpisodeMaladieComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'EpisodeMaladies'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/view',
        component: EpisodeMaladieDetailComponent,
        resolve: {
            episodeMaladie: EpisodeMaladieResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'EpisodeMaladies'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'new',
        component: EpisodeMaladieUpdateComponent,
        resolve: {
            episodeMaladie: EpisodeMaladieResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'EpisodeMaladies'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/edit',
        component: EpisodeMaladieUpdateComponent,
        resolve: {
            episodeMaladie: EpisodeMaladieResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'EpisodeMaladies'
        },
        canActivate: [UserRouteAccessService]
    }
];

export const episodeMaladiePopupRoute: Routes = [
    {
        path: ':id/delete',
        component: EpisodeMaladieDeletePopupComponent,
        resolve: {
            episodeMaladie: EpisodeMaladieResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'EpisodeMaladies'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
];
