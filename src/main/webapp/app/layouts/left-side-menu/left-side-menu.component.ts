import { Component, OnInit, Input } from '@angular/core';
import { SidebarService } from './sidebar.service';
import { trigger, state, style, transition, animate } from '@angular/animations';
import { HttpResponse } from '@angular/common/http';
import { IMenuDto } from 'app/shared/dto/menuDto';
import { AccountService, StateStorageService, UserService, IUser } from 'app/core';
import { timer } from 'rxjs';
import { ConnexionService } from 'app/connexion/connexion.service';
import { Router } from '@angular/router';

@Component({
    selector: 'jhi-left-side-menu',
    templateUrl: './left-side-menu.component.html',
    styles: [],
    styleUrls: ['left-side-menu.scss'],
    animations: [
        trigger('slide', [
            state('up', style({ height: 0 })),
            state('down', style({ height: '*' })),
            transition('up <=> down', animate(200))
        ])
    ]
})
export class LeftSideMenuComponent implements OnInit {
    @Input() leftMenuHidden: boolean;
    public isCollapsed = true;
    public isCollapsed2 = true;
    menus: any;
    prenom: any;
    nom: any;
    profil: any;
    role: String[];

    constructor(
        private connexionService: ConnexionService,
        public sidebarservice: SidebarService,
        private accountService: AccountService,
        private userService: UserService,
        private stateStorageService: StateStorageService,
        private router: Router
    ) {
        this.leftMenuHidden = false;
    }
    ngOnInit() {
        if (this.stateStorageService.getUserInfos() !== null) {
            this.getMenu(this.stateStorageService.getUserInfos().login);
        }
    }

    getState(currentMenu) {
        if (currentMenu.active) {
            return 'down';
        } else {
            return 'up';
        }
    }
    getSideBarState() {
        return this.sidebarservice.getSidebarState();
    }

    toggle(currentMenu) {
        if (currentMenu.type === 'dropdown') {
            this.menus.forEach(element => {
                if (element === currentMenu) {
                    currentMenu.active = !currentMenu.active;
                } else {
                    element.active = false;
                }
            });
        }
    }

    getMenu(username) {
        this.userService.find(username).subscribe((res: HttpResponse<IUser>) => {
            let user = res.body;
            this.sidebarservice.findByUser(user.id).subscribe((res: HttpResponse<IMenuDto[]>) => {
                this.menus = res.body;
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
                this.stateStorageService.storeMenuInfos(this.menus);
                console.log(
                    ' ------------------------------------------------AUTH MODE ------------------------------------',
                    this.stateStorageService.getAuthenticationMode()
                );
                /* if (this.stateStorageService.getMenuInfos() !== null && this.stateStorageService.getAuthenticationMode() !== 'SIBIO') {
                    console.log(' ------------------------------------------------AUTH CLASSIC ------------------------------------');
                    for (const menu of this.stateStorageService.getMenuInfos()) {
                        if (menu.title === 'Tableau de bord') {
                            if (menu.routerLink.split('/').length === 2) {
                                console.log(' ----------link---',menu.routerLink.split('/')[1]);
                   
                                this.router.navigate([menu.routerLink.split('/')[1]]);
                                break;
                            }
                        }
                    }
                    return;
                }*/
            });
        });
    }
}
