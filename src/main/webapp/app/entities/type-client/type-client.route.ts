import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { UserRouteAccessService } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { TypeClient } from 'app/shared/model/type-client.model';
import { TypeClientService } from './type-client.service';
import { TypeClientComponent } from './type-client.component';
import { TypeClientDetailComponent } from './type-client-detail.component';
import { TypeClientUpdateComponent } from './type-client-update.component';
import { TypeClientDeletePopupComponent } from './type-client-delete-dialog.component';
import { ITypeClient } from 'app/shared/model/type-client.model';

@Injectable({ providedIn: 'root' })
export class TypeClientResolve implements Resolve<ITypeClient> {
    constructor(private service: TypeClientService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<ITypeClient> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<TypeClient>) => response.ok),
                map((typeClient: HttpResponse<TypeClient>) => typeClient.body)
            );
        }
        return of(new TypeClient());
    }
}

export const typeClientRoute: Routes = [
    {
        path: '',
        component: TypeClientComponent,
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'TypeClients'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/view',
        component: TypeClientDetailComponent,
        resolve: {
            typeClient: TypeClientResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'TypeClients'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'new',
        component: TypeClientUpdateComponent,
        resolve: {
            typeClient: TypeClientResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'TypeClients'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/edit',
        component: TypeClientUpdateComponent,
        resolve: {
            typeClient: TypeClientResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'TypeClients'
        },
        canActivate: [UserRouteAccessService]
    }
];

export const typeClientPopupRoute: Routes = [
    {
        path: ':id/delete',
        component: TypeClientDeletePopupComponent,
        resolve: {
            typeClient: TypeClientResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'TypeClients'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
];
