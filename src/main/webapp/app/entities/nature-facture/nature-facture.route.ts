import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { NatureFacture } from 'app/shared/model/nature-facture.model';
import { NatureFactureService } from './nature-facture.service';
import { NatureFactureComponent } from './nature-facture.component';
import { NatureFactureDetailComponent } from './nature-facture-detail.component';
import { NatureFactureUpdateComponent } from './nature-facture-update.component';
import { NatureFactureDeletePopupComponent } from './nature-facture-delete-dialog.component';
import { INatureFacture } from 'app/shared/model/nature-facture.model';

@Injectable({ providedIn: 'root' })
export class NatureFactureResolve implements Resolve<INatureFacture> {
    constructor(private service: NatureFactureService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<INatureFacture> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<NatureFacture>) => response.ok),
                map((natureFacture: HttpResponse<NatureFacture>) => natureFacture.body)
            );
        }
        return of(new NatureFacture());
    }
}

export const natureFactureRoute: Routes = [
    {
        path: '',
        component: NatureFactureComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'NatureFactures'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/view',
        component: NatureFactureDetailComponent,
        resolve: {
            natureFacture: NatureFactureResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'NatureFactures'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'new',
        component: NatureFactureUpdateComponent,
        resolve: {
            natureFacture: NatureFactureResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'NatureFactures'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/edit',
        component: NatureFactureUpdateComponent,
        resolve: {
            natureFacture: NatureFactureResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'NatureFactures'
        },
        canActivate: [UserRouteAccessService]
    }
];

export const natureFacturePopupRoute: Routes = [
    {
        path: ':id/delete',
        component: NatureFactureDeletePopupComponent,
        resolve: {
            natureFacture: NatureFactureResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'NatureFactures'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
];
