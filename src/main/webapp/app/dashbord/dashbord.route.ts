import { Route, Routes } from '@angular/router';
import { UserRouteAccessService } from 'app/core';
import { DashbordComponent } from './dashbord.component';
import { DashbordMCDComponent } from './dashbordmcd.component';

export const DASHBORD_ROUTE: Routes = [
    {
        path: 'dashbord-prestataire',
        component: DashbordComponent,
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Tableau de bord'
        },
        canActivate: [UserRouteAccessService]
    },

    {
        path: 'dashbord-prestataire/mcd',
        component: DashbordMCDComponent,
        data: {
            authorities: ['ROLE_USER'],
            pageTitle: 'Tableau de bord'
        },
        canActivate: [UserRouteAccessService]
    }
];
