import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { TarifPrestaStructureService } from './tarif-presta-structure.service';
import { TarifPrestaStructureComponent } from './tarif-presta-structure.component';
import { TarifPrestaStructureDetailComponent } from './tarif-presta-structure-detail.component';
import { TarifPrestaStructureUpdateComponent } from './tarif-presta-structure-update.component';
import { TarifPrestaStructureDeletePopupComponent } from './tarif-presta-structure-delete-dialog.component';
import { ITarifPrestaStructure, TarifPrestaStructure } from 'app/shared/model/tarif-presta-structure.model';

@Injectable({ providedIn: 'root' })
export class TarifPrestaStructureResolve implements Resolve<ITarifPrestaStructure> {
    constructor(private service: TarifPrestaStructureService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<ITarifPrestaStructure> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<TarifPrestaStructure>) => response.ok),
                map((tarifPrestaStructure: HttpResponse<TarifPrestaStructure>) => tarifPrestaStructure.body)
            );
        }
        return of(new TarifPrestaStructure());
    }
}

export const tarifPrestaStructureRoute: Routes = [
    {
        path: '',
        component: TarifPrestaStructureComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'TarifPrestaStructures'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/view',
        component: TarifPrestaStructureDetailComponent,
        resolve: {
            tarifPrestaStructure: TarifPrestaStructureResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'TarifPrestaStructures'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'new',
        component: TarifPrestaStructureUpdateComponent,
        resolve: {
            tarifPrestaStructure: TarifPrestaStructureResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'TarifPrestaStructures'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/edit',
        component: TarifPrestaStructureUpdateComponent,
        resolve: {
            tarifPrestaStructure: TarifPrestaStructureResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'TarifPrestaStructures'
        },
        canActivate: [UserRouteAccessService]
    }
];

export const tarifPrestaStructurePopupRoute: Routes = [
    {
        path: ':id/delete',
        component: TarifPrestaStructureDeletePopupComponent,
        resolve: {
            tarifPrestaStructure: TarifPrestaStructureResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'TarifPrestaStructures'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
];
