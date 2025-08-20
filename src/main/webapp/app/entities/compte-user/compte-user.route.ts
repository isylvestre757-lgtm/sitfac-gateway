import { Resolve, Routes, ActivatedRouteSnapshot, RouterStateSnapshot } from '@angular/router';
import { UserRouteAccessService, StateStorageService } from 'app/core';
import { JhiResolvePagingParams } from 'ng-jhipster';
import { CompteUserComponent } from './compte-user.component';
import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { CompteUserService } from './compte-user.service';
import { CompteUserUpdateComponent } from './compte-user-update.component';
import { CompteUserDetailComponent } from './compte-user-detail.component';
import { IPersonne, Personne } from 'app/shared/model/personne.model';
import { CompteUserAddUserComponent } from './compte-user-adduser.component';
import { CompteUserListUserComponent } from './compte-user-listuser.component';
import { IStructure, Structure } from 'app/shared/model/structure.model';
import { PrestataireService } from '../prestataire/prestataire.service';

@Injectable({ providedIn: 'root' })
export class PersonneResolve implements Resolve<IPersonne> {
    constructor(private service: CompteUserService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<IPersonne> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.findPersonne(id).pipe(
                filter((response: HttpResponse<IPersonne>) => response.ok),
                map((personne: HttpResponse<IPersonne>) => personne.body)
            );
        }
        return of(new Personne());
    }
}

@Injectable({ providedIn: 'root' })
export class PersonneUserResolve implements Resolve<IPersonne> {
    constructor(private service: CompteUserService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<IPersonne> {
        const id = route.params['id'] ? route.params['id'] : null;
        console.log(' IDUSER :::::::::::::::::::::', id);
        if (id) {
            return this.service.getPersonneByIdUser(id).pipe(
                filter((response: HttpResponse<IPersonne>) => response.ok),
                map((personne: HttpResponse<IPersonne>) => personne.body)
            );
        }
        return of(new Personne());
    }
}

@Injectable({ providedIn: 'root' })
export class PrestataireResolve implements Resolve<IStructure> {
    constructor(private service: PrestataireService, private stateStorageService: StateStorageService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<IStructure> {
        //const id = route.params['id'] ? route.params['id'] : null;
        const id = this.stateStorageService.getUserInfos().idStructure; //ID Structure connecté
        if (id) {
            return this.service.findStructure(id).pipe(
                filter((response: HttpResponse<IStructure>) => response.ok),
                map((structure: HttpResponse<IStructure>) => structure.body)
            );
        }
        return of(new Structure());
    }
}

export const compteuserRoute: Routes = [
    {
        path: '',
        component: CompteUserComponent,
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
        component: CompteUserDetailComponent,
        resolve: {
            personne: PersonneUserResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Gestion des comptes users'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/addUser',
        component: CompteUserAddUserComponent,
        resolve: {
            personne: PersonneResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Personnes'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'new',
        component: CompteUserUpdateComponent,
        resolve: {
            personne: PersonneResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Gestion des comptes users'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/edit',
        component: CompteUserUpdateComponent,
        resolve: {
            personne: PersonneUserResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Gestion des comptes users'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'listUsers',
        component: CompteUserListUserComponent,
        resolve: {
            structure: PrestataireResolve,
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Gestion des comptes users'
        },
        canActivate: [UserRouteAccessService]
    }
];
