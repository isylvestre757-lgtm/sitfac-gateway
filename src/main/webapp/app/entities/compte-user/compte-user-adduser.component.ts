import { Component, OnInit, SystemJsNgModuleLoader } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { JhiAlertService } from 'ng-jhipster';

import { IPersonne } from 'app/shared/model/personne.model';
import { IStructure } from 'app/shared/model/structure.model';
import { ITypeStructure } from 'app/shared/model/type-structure.model';
import { ICategorie } from 'app/shared/model/categorie.model';
import { Observable, from } from 'rxjs';
import { UserService, IUser } from 'app/core';
import { UserDTO } from 'app/shared/model/userDTO.model';

import { userInfo } from 'os';
import { IRole } from 'app/shared/model/role.model';
import { CompteUserService } from './compte-user.service';
import { StateStorageService } from 'app/core/auth/state-storage.service';

@Component({
    selector: 'jhi-personne-adduser',
    templateUrl: './compte-user-adduser.component.html'
})
export class CompteUserAddUserComponent implements OnInit {
    personne: IPersonne;
    isSaving: boolean;
    structures: IStructure[];
    structuresTypestructure: IStructure[];
    typestructures: ITypeStructure[];
    typestructuresCategorie: ITypeStructure[];
    categories: ICategorie[];
    authorities: any[];
    v_login: string;
    v_email: string;
    v_structure: string;
    v_typestructure: number;
    v_categorie: number;
    v_roles: string;
    user: UserDTO;
    nb_comptes: number;

    role: IRole;
    roles: IRole[];
    rolesTypestructure: IRole[];
    comptes: IUser[];
    id_structure_connect: number;
    structure_connect: IStructure;

    constructor(
        protected jhiAlertService: JhiAlertService,
        protected compteUserService: CompteUserService,
        private userService: UserService,
        protected activatedRoute: ActivatedRoute,
        private router: Router,
        private stateStorageService: StateStorageService
    ) {}

    ngOnInit() {
        this.isSaving = false;
        this.v_structure = this.stateStorageService.getUserInfos().codeStructure; //CODE Structure à afficher
        this.id_structure_connect = this.stateStorageService.getUserInfos().idStructure; //ID Structure à afficher

        this.activatedRoute.data.subscribe(({ personne }) => {
            this.personne = personne;
        });
        this.compteUserService.queryStructure({ structureId: this.id_structure_connect }).subscribe(
            (res: HttpResponse<IStructure[]>) => {
                this.structures = res.body;
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );
        this.compteUserService.queryTypeStructure({ structureId: this.id_structure_connect }).subscribe(
            (res: HttpResponse<ITypeStructure[]>) => {
                this.typestructures = res.body;
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );
        this.compteUserService.queryCategorie({ structureId: this.id_structure_connect }).subscribe(
            (res: HttpResponse<ICategorie[]>) => {
                this.categories = res.body;
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );
        /* this.authorities = [];
        this.userService.authorities().subscribe(authorities => {
            this.authorities = authorities;
        }); */
        this.compteUserService.queryRole().subscribe(
            (res: HttpResponse<IRole[]>) => {
                this.roles = res.body;
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );

        this.compteUserService.getNbreUserByPersonne(this.personne.id).subscribe(
            (res: HttpResponse<number>) => {
                this.nb_comptes = res.body;
                //console.log('nb_comptes: ' + res.body);
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );

        this.compteUserService.getListCompteAffectationsByPersonne(this.personne.id).subscribe(
            (res: HttpResponse<IUser[]>) => {
                this.comptes = res.body;
                if (this.comptes.length === 0) this.comptes = null;
                //console.log('list_comptes: ' + res.body);
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );

        this.compteUserService.findStructure(this.stateStorageService.getUserInfos().idStructure).subscribe(
            (res: HttpResponse<IStructure>) => {
                this.structure_connect = res.body;
                //Filtrer Roles par TypeStructure
                /* this.compteUserService.queryRoles({ idTypeStructure: this.structure_connect.type.id }).subscribe(
                    (res: HttpResponse<IRole[]>) => {
                        this.rolesTypestructure = res.body;
                    },
                    (res: HttpErrorResponse) => this.onError(res.message)
                ); */
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );
    }

    previousState() {
        window.history.back();
    }

    refreshState() {
        this.router.routeReuseStrategy.shouldReuseRoute = function() {
            return false;
        };

        const currentUrl = this.router.url + '?';

        this.router.navigateByUrl(currentUrl).then(() => {
            this.router.navigated = false;
            this.router.navigate([this.router.url]);
        });
    }

    save() {
        /* console.log('PERSONNE : ' + this.personne.id);
        console.log('LOGIN : ' + this.v_login);
        console.log('CATEGORIE : ' + this.v_categorie);
        console.log('TYPE STRUCTURE : ' + this.v_typestructure);
        console.log('STRUCTURE : ' + this.v_structure);
        console.log('ROLES : ' + this.v_roles); */

        this.user = new UserDTO();
        this.user.personneId = this.personne.id;
        this.user.login = this.v_login;
        this.user.codeStructure = '' + this.v_structure;
        this.user.email = this.v_email;
        //  this.user.codeRole = this.v_roles;
        this.user.codeRole = 'ROLE_USER';
        this.user.firstName = this.personne.prenom;
        this.user.lastName = this.personne.nom;
        this.user.codeRoleMetier = this.role.code;
        this.user.structureId = this.id_structure_connect;
        this.user.categorieId = this.structure_connect.type.categorie.id;
        this.isSaving = true;
        if (this.personne.id !== undefined) {
            this.subscribeToSaveResponse(this.compteUserService.addUser(this.user));
        }
    }

    /* getTypestructuresCategorie(id: number) {
        this.structuresTypestructure = [];
        this.rolesTypestructure = [];
        this.typestructuresCategorie = this.typestructures.filter(typestructure => typestructure.categorie.id === id);
    } */

    /*  getStructuresTypestructure(id: number) {
        //Filtrer Structures
        this.structuresTypestructure = this.structures.filter(structure => structure.type.id === id);
        //Filtrer Roles
    } */

    protected subscribeToSaveResponse(result: Observable<HttpResponse<IPersonne>>) {
        result.subscribe((res: HttpResponse<IPersonne>) => this.onSaveSuccess(), (res: HttpErrorResponse) => this.onSaveError());
    }

    protected onSaveSuccess() {
        this.isSaving = false;
        this.refreshState();
    }

    protected onSaveError() {
        this.isSaving = false;
    }
    protected onError(errorMessage: string) {
        this.jhiAlertService.error(errorMessage, null, null);
    }
    trackCategorieById(index: number, item: ICategorie) {
        return item.id;
    }
    trackStructureById(index: number, item: IStructure) {
        return item.id;
    }
    trackTypeStructureById(index: number, item: ITypeStructure) {
        return item.id;
    }

    trackRoleById(index: number, item: IRole) {
        return item.id;
    }

    trackUserById(index: number, item: IUser) {
        return item.id;
    }
}
