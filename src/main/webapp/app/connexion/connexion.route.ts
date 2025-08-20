import { Route } from '@angular/router';
import { UserRouteAccessService } from 'app/core';
import { ConnexionComponent } from './connexion.component';

export const CONNEXION_ROUTE: Route = {
    path: 'login',
    component: ConnexionComponent,
    data: {
        authorities: [],
        pageTitle: 'Système de Facturation'
    },
    canActivate: [UserRouteAccessService]
};
