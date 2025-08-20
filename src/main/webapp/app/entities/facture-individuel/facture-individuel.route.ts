import { Injectable } from '@angular/core';
import { HttpResponse } from '@angular/common/http';
import { Resolve, ActivatedRouteSnapshot, RouterStateSnapshot, Routes } from '@angular/router';
import { JhiPaginationUtil, JhiResolvePagingParams } from 'ng-jhipster';
import { UserRouteAccessService } from 'app/core';
import { Observable, of } from 'rxjs';
import { filter, map } from 'rxjs/operators';
import { FactureIndividuel } from 'app/shared/model/facture-individuel.model';
import { FactureIndividuelService } from './facture-individuel.service';
import { FactureIndividuelComponent } from './facture-individuel.component';
import { FactureIndividuelDetailComponent } from './facture-individuel-detail.component';
import { FactureIndividuelUpdateComponent } from './facture-individuel-update.component';
import { FactureIndividuelDeletePopupComponent } from './facture-individuel-delete-dialog.component';
import { IFactureIndividuel } from 'app/shared/model/facture-individuel.model';
import { IInfosFactureIndividuelle, InfosFactureIndividuelle } from 'app/shared/model/infos-facture-individuelle.model';
import { FactureIndividuelViaSibioComponent } from './facture-individuel-via-sibio.component';
import { SituationGlobaleActiviteComponent } from './situation-globale-activite.component';
import { FactureIndividuelleCompleteComponent } from './facture-individuelle-complete.component';
import { FactureIndividuelleCompleteModifyComponent } from './facture-individuelle-complete-modify.component';

@Injectable({ providedIn: 'root' })
export class FactureIndividuelResolve implements Resolve<IFactureIndividuel> {
    constructor(private service: FactureIndividuelService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<IFactureIndividuel> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.find(id).pipe(
                filter((response: HttpResponse<FactureIndividuel>) => response.ok),
                map((factureIndividuel: HttpResponse<FactureIndividuel>) => factureIndividuel.body)
            );
        }
        return of(new FactureIndividuel());
    }
}

@Injectable({ providedIn: 'root' })
export class SibioResolve implements Resolve<IInfosFactureIndividuelle> {
    constructor(private service: FactureIndividuelService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<IInfosFactureIndividuelle> {
        const idEnrollement = route.params['idEnrollement'] ? route.params['idEnrollement'] : null;
        if (idEnrollement) {
            return this.service.findEnrollement(idEnrollement).pipe(
                filter((response: HttpResponse<InfosFactureIndividuelle>) => response.ok),
                map((infosFactureIndividuelle: HttpResponse<InfosFactureIndividuelle>) => infosFactureIndividuelle.body)
            );
        }
        return of(null);
    }
}

@Injectable({ providedIn: 'root' })
export class InfosFactureIndividuelResolve implements Resolve<InfosFactureIndividuelle> {
    constructor(private service: FactureIndividuelService) {}

    resolve(route: ActivatedRouteSnapshot, state: RouterStateSnapshot): Observable<InfosFactureIndividuelle> {
        const id = route.params['id'] ? route.params['id'] : null;
        if (id) {
            return this.service.findInfos(id).pipe(
                filter((response: HttpResponse<InfosFactureIndividuelle>) => response.ok),
                map((factureIndividuel: HttpResponse<InfosFactureIndividuelle>) => factureIndividuel.body)
            );
        }
        return of(new InfosFactureIndividuelle());
    }
}

export const factureIndividuelRoute: Routes = [
    {
        path: '',
        component: FactureIndividuelComponent,
        resolve: {
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            defaultSort: 'id,asc',
            pageTitle: 'FactureIndividuels'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/view',
        component: FactureIndividuelDetailComponent,
        resolve: {
            factureIndividuel: FactureIndividuelResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'FactureIndividuels'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'new',
        component: FactureIndividuelleCompleteComponent,
        resolve: {
            infosFactureIndividuelle: SibioResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'FactureIndividuels'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/modify',
        component: FactureIndividuelleCompleteModifyComponent,
        resolve: {
            infosFactureIndividuelle: InfosFactureIndividuelResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'FactureIndividuels'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':id/edit',
        component: FactureIndividuelUpdateComponent,
        resolve: {
            factureIndividuel: FactureIndividuelResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'FactureIndividuels'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: ':idEnrollement/enrollement',
        component: FactureIndividuelleCompleteComponent,
        resolve: {
            infosFactureIndividuelle: SibioResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'FactureIndividuels'
        },
        canActivate: [UserRouteAccessService]
    },
    {
        path: 'situation-activite-globale',
        component: SituationGlobaleActiviteComponent,
        resolve: {
            factureIndividuel: FactureIndividuelResolve,
            pagingParams: JhiResolvePagingParams
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Rapport Activité'
        },
        canActivate: [UserRouteAccessService]
    }
];

export const factureIndividuelPopupRoute: Routes = [
    {
        path: ':id/delete',
        component: FactureIndividuelDeletePopupComponent,
        resolve: {
            factureIndividuel: FactureIndividuelResolve
        },
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'FactureIndividuels'
        },
        canActivate: [UserRouteAccessService],
        outlet: 'popup'
    }
];
