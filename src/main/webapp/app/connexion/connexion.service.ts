import { Injectable } from '@angular/core';
import { AccountService } from '../core/auth/account.service';
import { AuthServerProvider } from '../core/auth/auth-jwt.service';
import { IMenuDto } from 'app/shared/dto/menuDto';
import { SidebarService } from 'app/layouts/left-side-menu/sidebar.service';
import { HttpResponse } from '@angular/common/http';
import { UserService, IUser, StateStorageService } from 'app/core';
import { Router } from '@angular/router';

@Injectable({
    providedIn: 'root'
})
export class ConnexionService {
    menus: IMenuDto[];
    prenom: any;
    nom: any;
    role: String[];
    profil: any;
    pageRedirect: any;
    constructor(
        private sidebarservice: SidebarService,
        private accountService: AccountService,
        private authServerProvider: AuthServerProvider,
        private stateStorageService: StateStorageService,
        private userService: UserService,
        private router: Router
    ) {}
    login(credentials, callback?) {
        const cb = callback || function() {};

        return new Promise((resolve, reject) => {
            this.authServerProvider.login(credentials).subscribe(
                data => {
                    this.accountService.identity(true).then(account => {
                        resolve(data);
                    });
                    return cb();
                },
                err => {
                    this.logout();
                    reject(err);
                    return cb(err);
                }
            );
        });
    }
    loginWithToken(jwt, rememberMe) {
        return this.authServerProvider.loginWithToken(jwt, rememberMe);
    }
    logout() {
        this.menus = null;
        this.accountService.authenticate(null);
        this.stateStorageService.storeMenuInfos(null);
        this.stateStorageService.storeUserInfos(null);
        this.authServerProvider.logout().subscribe();
    }
    getToken() {
        return this.authServerProvider.getToken();
    }
    getMenu(username) {
        this.userService.find(username).subscribe((res: HttpResponse<IUser>) => {
            let user = res.body;
            this.sidebarservice.findByUser(user.id).subscribe((res: HttpResponse<IMenuDto[]>) => {
                this.menus = res.body;
                this.stateStorageService.storeMenuInfos(this.menus);
                // this.menus.forEach(menu => {
                //     if (menu.ordre == 1) {
                //         this.pageRedirect = menu.routerLink;
                //         this.router.navigate([this.pageRedirect]);
                //         console.log('page redirect ', this.pageRedirect);
                //     }
                // });
            });
            this.prenom = user.firstName.charAt(0).toUpperCase();
            this.nom = user.lastName.toUpperCase();
            this.role = user.authorities;
            this.role.forEach(data => {
                // console.log(data);
                if (data === 'ROLE_USER') {
                    this.profil = 'Support Technique';
                }
                if (data === 'ROLE_ADMIN') {
                    this.profil = 'Administrateur';
                }
            });
        });
    }
}
