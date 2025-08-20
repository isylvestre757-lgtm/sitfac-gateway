import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { Inventaire } from 'app/shared/model/inventaire.model';
import { InventaireService } from './inventaire.service';
import { InventaireComponent } from './inventaire.component';
import { InventaireDetailComponent } from './inventaire-detail.component';
import { InventaireUpdateComponent } from './inventaire-update.component';
import { InventaireDeletePopupComponent } from './inventaire-delete-dialog.component';
import { IInventaire } from 'app/shared/model/inventaire.model';

@Injectable({ providedIn: 'root' })
export class InventaireResolve implements Resolve<IInventaire> {
    constructor(private service: InventaireService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<IInventaire> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<Inventaire>) => response.ok),
                map((inventaire: HttpResponse<Inventaire>) => inventaire.body)
            );
        }
        return of(new Inventaire());
    }
}

export const inventaireRoute: Routes = [
    {
        path: '',
        component: InventaireComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'Inventaires'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/view',
        component: InventaireDetailComponent,
        resolve: {
            inventaire: InventaireResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Inventaires'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'new',
        component: InventaireUpdateComponent,
        resolve: {
            inventaire: InventaireResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Inventaires'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/edit',
        component: InventaireUpdateComponent,
        resolve: {
            inventaire: InventaireResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Inventaires'
        },
        canActivate: [UserRouteAccessService]
    }
];

export const inventairePopupRoute: Routes = [
    {
        path: ':id/delete',
        component: InventaireDeletePopupComponent,
        resolve: {
            inventaire: InventaireResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Inventaires'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
];
