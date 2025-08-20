import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService, StateStorageService } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { Ordonnance } from 'app/shared/model/ordonnance.model';
import { OrdonnanceService } from './ordonnance.service';
import { OrdonnanceComponent } from './ordonnance.component';
import { OrdonnanceDetailComponent } from './ordonnance-detail.component';
import { OrdonnanceUpdateComponent } from './ordonnance-update.component';
import { OrdonnanceDeletePopupComponent } from './ordonnance-delete-dialog.component';
import { IOrdonnance } from 'app/shared/model/ordonnance.model';
import { OrdonnanceTraitementComponent } from './ordonnance-traitement.component';
import {
    IInfosOrdonnanceWithAssureAndDetails,
    InfosOrdonnanceWithAssureAndDetails
} from 'app/shared/model/infos-ordonnance-with-assure-and-details.model';
import { IInfosOrdonnanceTraitement, InfosOrdonnanceTraitement } from 'app/shared/model/infos-ordonnance-traitement';

@Injectable({ providedIn: 'root' })
export class OrdonnanceResolve implements Resolve<IOrdonnance> {
    constructor(private service: OrdonnanceService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<IOrdonnance> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<Ordonnance>) => response.ok),
                map((ordonnance: HttpResponse<Ordonnance>) => ordonnance.body)
            );
        }
        return of(new Ordonnance());
    }
}

@Injectable({ providedIn: 'root' })
export class OrdonnanceDeatilsResolve implements Resolve<IInfosOrdonnanceWithAssureAndDetails> {
    constructor(private service: OrdonnanceService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<IInfosOrdonnanceWithAssureAndDetails> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.findOrdonnanceWithDetails(id).pipe(
                filter((response: HttpResponse<InfosOrdonnanceWithAssureAndDetails>) => response.ok),
                map((ordonnanceDetails: HttpResponse<InfosOrdonnanceWithAssureAndDetails>) => ordonnanceDetails.body)
            );
        }
        return of(new InfosOrdonnanceWithAssureAndDetails());
    }
}

@Injectable({ providedIn: 'root' })
export class InfosOrdonnanceTraitementResolve implements Resolve<IInfosOrdonnanceTraitement> {
    constructor(private service: OrdonnanceService, protected stateStorageService: StateStorageService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<IInfosOrdonnanceTraitement> {
        const numeroOrdonnance = route.params['numeroOrdonnance'] ? route.params['numeroOrdonnance'] : null;
        if (numeroOrdonnance) {
            return this.service.findByNumeroOrdonnance(numeroOrdonnance, this.stateStorageService.getUserInfos().idStructure).pipe(
                filter((response: HttpResponse<InfosOrdonnanceTraitement>) => response.ok),
                map((infosOrdonnanceTraitement: HttpResponse<InfosOrdonnanceTraitement>) => infosOrdonnanceTraitement.body)
            );
        }
        return of(new InfosOrdonnanceTraitement());
    }
}

export const ordonnanceRoute: Routes = [
    {
        path: '',
        component: OrdonnanceComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'Ordonnances'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/view',
        component: OrdonnanceDetailComponent,
        resolve: {
            ordonnanceDetails: OrdonnanceDeatilsResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Ordonnances'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'new',
        component: OrdonnanceUpdateComponent,
        resolve: {
            ordonnance: OrdonnanceResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Ordonnances'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/edit',
        component: OrdonnanceUpdateComponent,
        resolve: {
            ordonnance: OrdonnanceResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Ordonnances'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':numeroOrdonnance/traitement',
        component: OrdonnanceTraitementComponent,
        resolve: {
            infosOrdonnance: InfosOrdonnanceTraitementResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Ordonnances'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'traitement',
        component: OrdonnanceTraitementComponent,
        resolve: {
            ordonnance: OrdonnanceResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Ordonnances'
        },
        canActivate: [UserRouteAccessService]
    }
];

export const ordonnancePopupRoute: Routes = [
    {
        path: ':id/delete',
        component: OrdonnanceDeletePopupComponent,
        resolve: {
            ordonnance: OrdonnanceResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Ordonnances'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
];
