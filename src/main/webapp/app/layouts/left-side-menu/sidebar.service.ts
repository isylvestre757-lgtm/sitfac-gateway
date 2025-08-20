import { Injectable } from '@angular/core';
import { SERVER_API_ADMIN_URL } from 'app/app.constants';
import { HttpClient, HttpResponse, HttpErrorResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { MenuDto, IMenuDto } from 'app/shared/dto/menuDto';
import { AuthServerProvider } from 'app/core';

type EntityResponseType = HttpResponse<IMenuDto>;
type EntityArrayResponseType = HttpResponse<IMenuDto[]>;

@Injectable({
    providedIn: 'root'
})
export class SidebarService {
    toggled = false;
    _hasBackgroundImage = true;

    public resourceMenuUrl = SERVER_API_ADMIN_URL + 'api/menu/user';
    menus: MenuDto[];

    private header: HttpHeaders;
    /* menus = [
        {
            title: 'Accueil',
            icon: 'fa fa-home',
            active: false,
            routerLink: 'home'
        },
        {
            title: 'Tableau de bord',
            icon: 'fa fa-tachometer',
            active: false,
            routerLink: 'dashbord'
        },
        {
            title: 'Paramétrage',
            icon: 'fa fa-cogs',
            active: false,
            type: 'dropdown',
            submenus: [
                 
                {
                    title: 'Type de bénéficiaire',
                    routerLink: 'type-beneficiaire'
                },
                {
                    title: 'Type Structures',
                    routerLink: 'type-structure'
                },
                {
                    title: 'Catégorie',
                    routerLink: 'categorie'
                },
                {
                    title: 'Nomenclature',
                    routerLink: 'nomenclature'
                },
                {
                    title: 'Médicament',
                    routerLink: 'medicament'
                }
            ]
        },
        {
            title: 'Utilisateurs',
            icon: 'fa fa-users',
            active: false,
            routerLink: 'personne'
        },
        {
            title: 'Gestions Profils',
            icon: 'fa fa-user',
            active: false,
            type: 'dropdown',
            submenus: [
                {
                    title: 'Application',
                    routerLink: 'appli'
                },
                {
                    title: 'Module',
                    routerLink: 'module'
                },
                {
                    title: 'Fonctionnalité',
                    routerLink: 'fonctionnalite'
                },
                {
                    title: 'Action',
                    routerLink: 'action'
                },
                {
                    title: 'Role',
                    routerLink: 'role'
                },
                {
                    title: 'Permission',
                    routerLink: 'permission'
                }
            ]
        },
        {
            title: 'Gestion Structure',
            icon: 'fa fa-codepen',
            active: false,
            routerLink: 'structure'
        },
        {
            title: 'Moyens de paiement',
            icon: 'fa fa-asterisk',
            active: false,
            routerLink: 'mode-paiement'
        },
        {
            title: 'Partenaires du CTM',
            icon: 'fa fa-object-group',
            active: false,
            routerLink: 'partenaire-ctm'
        }
    ];*/
    constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {}

    findAllMenus(): Observable<EntityArrayResponseType> {
        this.header = new HttpHeaders()
            .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
            .set('Accept', 'application/json')
            .set('Content-Type', 'application/json');
        return this.http.get<IMenuDto[]>(this.resourceMenuUrl, { headers: this.header, observe: 'response' });
    }

    findByRole(codeRole: string): Observable<EntityArrayResponseType> {
        this.header = new HttpHeaders()
            .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
            .set('Accept', 'application/json')
            .set('Content-Type', 'application/json');
        return this.http.get<IMenuDto[]>(`${this.resourceMenuUrl}?codeRole=${codeRole}`, { headers: this.header, observe: 'response' });
    }

    findByUser(userId: number): Observable<EntityArrayResponseType> {
        this.header = new HttpHeaders()
            .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
            .set('Accept', 'application/json')
            .set('Content-Type', 'application/json');
        return this.http.get<IMenuDto[]>(`${this.resourceMenuUrl}?userId=${userId}`, { headers: this.header, observe: 'response' });
    }
    toggle() {
        this.toggled = !this.toggled;
    }

    getSidebarState() {
        return this.toggled;
    }

    setSidebarState(state: boolean) {
        this.toggled = state;
    }

    getMenuList() {
        this.findAllMenus().subscribe((res: HttpResponse<IMenuDto[]>) => {
            this.menus = res.body;
        });
        return this.menus;
    }

    get hasBackgroundImage() {
        return this._hasBackgroundImage;
    }

    set hasBackgroundImage(hasBackgroundImage) {
        this._hasBackgroundImage = hasBackgroundImage;
    }
}
