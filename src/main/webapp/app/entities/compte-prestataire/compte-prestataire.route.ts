import { Resolve, Routes, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { UserRouteAccessService, UserService, User } from 'app/core';
import { JhiResolvePagingParams } from 'ng-jhipster';
import { ComptePrestataireComponent } from './compte-prestataire.component';
//import { ComptePrestataireUpdateComponent } from './compte-prestataire-update.component';
import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { ComptePrestataireService } from './compte-prestataire.service';
import { ComptePrestataireUpdateComponent } from './compte-prestataire-update.component';
import { ComptePrestataireDetailComponent } from './compte-prestataire-detail.component';
import { IPersonne, Personne } from 'app/shared/model/personne.model';
import { ComptePrestataireAddUserComponent } from './compte-prestataire-adduser.component';
import { ComptePrestataireListComponent } from './compte-prestataire-list.component';

@Injectable({ providedIn: 'root' })
export class ComptePrestataireResolve implements Resolve<IPersonne> {
    constructor(private service: ComptePrestataireService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<IPersonne> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.findPersonneByUserId(id).pipe(
                filter((response: HttpResponse<IPersonne>) => response.ok),
                map((personne: HttpResponse<IPersonne>) => personne.body)
            );
        }
        return of(new Personne());
    }
}

@Injectable({ providedIn: 'root' })
export class UserMgmtResolve implements Resolve<any> {
    constructor(private service: UserService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot) {
        const id = route.params['login'] ? route.params['login'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<User>) => response.ok),
                map((user: HttpResponse<User>) => user.body)
            );
        }
        return of(new User());
    }
}

export const compteprestataireRoute: Routes = [
    {
        path: '',
        component: ComptePrestataireComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'Gestion des comptes prestataires'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'list',
        component: ComptePrestataireListComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'Gestion des comptes users'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/view',
        component: ComptePrestataireDetailComponent,
        resolve: {
            personne: ComptePrestataireResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Gestion des comptes prestataires'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/addUser',
        component: ComptePrestataireAddUserComponent,
        resolve: {
            personne: ComptePrestataireResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Personnes'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'new',
        component: ComptePrestataireUpdateComponent,
        resolve: {
            personne: ComptePrestataireResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Gestion des comptes prestataires'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/edit',
        component: ComptePrestataireUpdateComponent,
        resolve: {
            personne: ComptePrestataireResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Gestion des comptes prestataires'
        },
        canActivate: [UserRouteAccessService]
    }
];
