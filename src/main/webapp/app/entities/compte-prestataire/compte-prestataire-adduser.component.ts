import { Component, OnInit, SystemJsNgModuleLoader, OnDestroy } from '@angular/core';
import { ActivatedRoute, Router } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { JhiAlertService, JhiEventManager } from 'ng-jhipster';

import { IPersonne } from 'app/shared/model/personne.model';
import { IStructure } from 'app/shared/model/structure.model';
import { ITypeStructure } from 'app/shared/model/type-structure.model';
import { ICategorie } from 'app/shared/model/categorie.model';
import { Observable, from, Subscription } from 'rxjs';
import { UserService, IUser } from 'app/core';
import { UserDTO } from 'app/shared/model/userDTO.model';

import { userInfo } from 'os';
import { IRole } from 'app/shared/model/role.model';
import { ComptePrestataireService } from './compte-prestataire.service';
import { StateStorageService } from 'app/core/auth/state-storage.service';
import { IUserInfos, UserInfos } from 'app/shared/dto/userInfos';
import { NgbModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { ComptePrestataireChangePasswordDialogComponent } from './compte-prestataire-change-password-dialog.component';
import { ComptePrestataireDeleteUserDialogComponent } from './compte-prestataire-delete-user-dialog.component';
import { PrestataireService } from '../prestataire';

@Component({
    selector: 'jhi-personne-adduser',
    templateUrl: './compte-prestataire-adduser.component.html'
})
export class ComptePrestataireAddUserComponent implements OnInit, OnDestroy {
    personne: IPersonne;
    isSaving: boolean;
    isUpdate: boolean;
    structures: IStructure[];
    structuresTypestructure: IStructure[];
    typestructures: ITypeStructure[];
    typestructuresCategorie: ITypeStructure[];
    categories: ICategorie[];
    authorities: any[];
    v_login: string;
    v_email: string;
    v_structure: string;
    v_structureId: number;
    v_typestructure: number;
    v_categorie: number;
    v_role: string;
    user: UserDTO;
    nb_comptes: number;

    role: IRole;
    roles: IRole[];
    rolesTypestructure: IRole[];
    comptes: IUser[];
    id_structure_connect: number;
    ngbModalRef: NgbModalRef;
    ngbModalRefDelete: NgbModalRef;

    userToChangePwd: IUser;

    eventSubscriber: Subscription;
    compteStructureId;
    structurePersonne: IStructure;

    constructor(
        protected jhiAlertService: JhiAlertService,
        protected comptePrestataireService: ComptePrestataireService,
        private userService: UserService,
        protected activatedRoute: ActivatedRoute,
        private router: Router,
        private stateStorageService: StateStorageService,
        private modalService: NgbModal,
        protected eventManager: JhiEventManager,
        private prestataireService: PrestataireService
    ) {}

    ngOnInit() {
        this.isSaving = false;
        this.id_structure_connect = this.stateStorageService.getUserInfos().idStructure; //ID Structure à afficher

        this.activatedRoute.data.subscribe(({ personne }) => {
            this.personne = personne;
        });
        this.loadAll();
        this.registerChangeInComptePrestataire();
    }

    loadAll() {
        this.comptePrestataireService.queryStructure({ structureId: this.id_structure_connect }).subscribe(
            (res: HttpResponse<IStructure[]>) => {
                this.structures = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );
        this.comptePrestataireService.queryTypeStructure({ structureId: this.id_structure_connect }).subscribe(
            (res: HttpResponse<ITypeStructure[]>) => {
                this.typestructures = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );
        this.comptePrestataireService.queryCategorie({ structureId: this.id_structure_connect }).subscribe(
            (res: HttpResponse<ICategorie[]>) => {
                this.categories = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );

        this.comptePrestataireService.queryRole().subscribe(
            (res: HttpResponse<IRole[]>) => {
                this.roles = res.body.sort((a, b) => (a.libelle < b.libelle ? -1 : 1));
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );

        this.comptePrestataireService.getNbreUserByPersonne(this.personne.id).subscribe(
            (res: HttpResponse<number>) => {
                this.nb_comptes = res.body;
                //console.log('nb_comptes: ' + res.body);
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );

        this.comptePrestataireService.getListAffectationsByPersonne(this.personne.id).subscribe(
            (res: HttpResponse<IUserInfos[]>) => {
                this.comptes = res.body;
                if (this.comptes.length === 0) this.comptes = null;
                //console.log('list_comptes: ' + res.body);
                res.body.forEach(element => {
                    this.compteStructureId = element.idStructure;
                    this.v_structure = element.codeStructure;
                    this.getStruct(this.v_structure);
                });
                console.log('****' + this.compteStructureId);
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
        this.user.codeRoleMetier = this.v_role;
        this.user.structureId = this.compteStructureId;
        this.user.categorieId = this.v_categorie;
        this.isSaving = true;
        if (this.personne.id !== undefined) {
            if (this.isUpdate) {
                // this.subscribeToSaveResponse(this.comptePrestataireService.updateUser(this.user));
                this.comptePrestataireService.updateUser(this.user).subscribe(
                    (res: HttpResponse<UserDTO>) => {
                        this.onSaveSuccessAndShow('Un compte a été modifié avec succès');
                    },
                    (res: HttpErrorResponse) => this.onSaveError()
                );
            } else {
                // this.subscribeToSaveResponse(this.comptePrestataireService.addUser(this.user));
                this.comptePrestataireService.addUser(this.user).subscribe(
                    (res: HttpResponse<UserDTO>) => {
                        this.onSaveSuccessAndShow('Un compte a été crée avec succès');
                    },
                    (res: HttpErrorResponse) => this.onSaveError()
                );
            }
        }
    }
    protected onSaveSuccessAndShow(successMessage: string) {
        this.isSaving = false;
        this.refreshState();
        this.onMessageSuccess(successMessage);
    }

    protected onMessageSuccess(succesMessage: string) {
        this.jhiAlertService.success(succesMessage, null, null);
    }
    editUser(compte: UserInfos) {
        this.isUpdate = true;
        this.v_login = compte.login;
        this.v_email = compte.email;
        this.v_categorie = compte.idCategorieStructure;
        this.v_typestructure = compte.idTypeStructure;
        this.v_structure = compte.codeStructure;
        this.v_role = compte.codeRoleMetier;
        this.getTypestructuresCategorie(this.v_categorie);
        this.getStructuresTypestructure(this.v_typestructure);
    }
    reinitForm() {
        this.isUpdate = false;
        this.v_login = '';
        this.v_email = '';
        this.v_categorie = null;
        this.v_typestructure = null;
        this.v_structure = null;
        this.v_role = null;
        this.typestructuresCategorie = [];
        this.structuresTypestructure = [];
        this.rolesTypestructure = [];
    }

    getTypestructuresCategorie(id: number) {
        this.structuresTypestructure = [];
        this.rolesTypestructure = [];
        this.typestructuresCategorie = this.typestructures.filter(typestructure => typestructure.categorie.id === id);
    }

    getStructuresTypestructure(id: number) {
        //Filtrer Structures
        this.structuresTypestructure = this.structures.filter(structure => structure.type.id === id);
        //Filtrer Roles
        this.comptePrestataireService.queryRoles({ idTypeStructure: id }).subscribe(
            (res: HttpResponse<IRole[]>) => {
                this.rolesTypestructure = res.body;
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );
    }

    getStruct(vstruct) {
        console.log(vstruct);
        if (vstruct != null) {
            this.prestataireService.findStructuresByCode(vstruct).subscribe((res: HttpResponse<IStructure>) => {
                this.structurePersonne = res.body;
                this.v_structureId = res.body.id;
                console.log('struId', this.v_structureId);
            });
        }
    }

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

    changePasseword(v_login: string) {
        this.userService.getUserByLogin(v_login).subscribe(
            (res: HttpResponse<IUser>) => {
                this.userToChangePwd = res.body;
                this.ngbModalRef = this.modalService.open(ComptePrestataireChangePasswordDialogComponent as Component, {
                    size: 'lg',
                    backdrop: 'static'
                });
                this.ngbModalRef.componentInstance.user = this.userToChangePwd;
                this.ngbModalRef.result.then(
                    result => {
                        this.ngbModalRef = null;
                    },
                    reason => {
                        this.ngbModalRef = null;
                    }
                );
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );
    }

    deleteUser(compte: IUserInfos) {
        console.log('compte= ', compte);
        this.ngbModalRefDelete = this.modalService.open(ComptePrestataireDeleteUserDialogComponent as Component, {
            size: 'lg',
            backdrop: 'static'
        });
        this.ngbModalRefDelete.componentInstance.compte = compte;
        this.ngbModalRefDelete.componentInstance.personne = this.personne;
        this.ngbModalRefDelete.result.then(
            result => {
                this.ngbModalRefDelete = null;
            },
            reason => {
                this.ngbModalRefDelete = null;
            }
        );

        this.ngbModalRefDelete;
    }

    registerChangeInComptePrestataire() {
        this.eventSubscriber = this.eventManager.subscribe('comptePrestataireListModification', response => {
            this.onError(response.content);
            this.loadAll();
        });
    }

    ngOnDestroy() {
        this.eventManager.destroy(this.eventSubscriber);
    }
}
