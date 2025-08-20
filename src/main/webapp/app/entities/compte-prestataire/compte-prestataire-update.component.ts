import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import * as moment from 'moment';

import { IPersonne } from 'app/shared/model/personne.model';

import { NgbDatepickerConfig, NgbDateParserFormatter, NgbCalendar } from '@ng-bootstrap/ng-bootstrap';
import { NgbDateFRParserFormatter } from 'app/shared/util/dateformat';
import { JhiAlertService } from 'ng-jhipster';
import { IRole } from 'app/shared/model/role.model';
import { ITypeStructure } from 'app/shared/model/type-structure.model';
import { ICategorie } from 'app/shared/model/categorie.model';
import { StateStorageService, IUser } from 'app/core';
import { IStructure } from 'app/shared/model/structure.model';
import { UserDTO } from 'app/shared/model/userDTO.model';
import { filter, map } from 'rxjs/operators';
import { IUserInfos } from 'app/shared/dto/userInfos';
import { ComptePrestataireService } from './compte-prestataire.service';

@Component({
    selector: 'jhi-prestataire-update',
    templateUrl: './compte-prestataire-update.component.html',
    providers: [{ provide: NgbDateParserFormatter, useClass: NgbDateFRParserFormatter }]
})
export class ComptePrestataireUpdateComponent implements OnInit {
    personne: IPersonne;
    isSaving: boolean;
    dateNaissanceDp: any;

    v_annee_DEB: number;
    v_annee_FIN: number;

    v_login: string;
    v_email: string;
    role: IRole;
    roles: IRole[];

    typeStructures: ITypeStructure[];
    typeStructureOptions: ITypeStructure[];

    typeStructure: ITypeStructure;
    id_structure_connect: number;
    nb_comptes: number;
    categories: ICategorie[];
    categorie: ICategorie;

    structure_connect: IStructure;
    user: UserDTO;
    usr: IUserInfos;

    structures: IStructure[];
    structureOptions: IStructure[];
    structure: IStructure;

    constructor(
        protected comptePrestataireService: ComptePrestataireService,
        protected activatedRoute: ActivatedRoute,
        configDate: NgbDatepickerConfig,
        calendar: NgbCalendar,
        protected jhiAlertService: JhiAlertService,
        private stateStorageService: StateStorageService
    ) {
        this.v_annee_DEB = calendar.getToday().year - 65; //retraite
        this.v_annee_FIN = calendar.getToday().year - 18; //majeur

        // customize default values of datepickers used by this component tree
        configDate.minDate = { year: this.v_annee_DEB, month: 1, day: 1 }; //1900
        configDate.maxDate = { year: this.v_annee_FIN, month: 12, day: 31 }; //2099

        // days that don't belong to current month are not visible
        configDate.outsideDays = 'hidden';

        // weekends are disabled
        //config.markDisabled = (date: NgbDate) => calendar.getWeekday(date) >= 6;
    }

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ personne }) => {
            this.personne = personne;
        });

        this.id_structure_connect = this.stateStorageService.getUserInfos().idStructure; //ID Structure à afficher

        var idUser: number = Number(this.activatedRoute.snapshot.paramMap.get('id'));

        this.comptePrestataireService.queryStructure({ structureId: this.id_structure_connect }).subscribe(
            (res: HttpResponse<IStructure[]>) => {
                this.structures = res.body;
                this.structureOptions = this.structures;
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );

        this.comptePrestataireService.queryTypeStructure({ structureId: this.id_structure_connect }).subscribe(
            (res: HttpResponse<ITypeStructure[]>) => {
                this.typeStructures = res.body;
                this.typeStructureOptions = this.typeStructures;
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );
        this.comptePrestataireService.queryCategorie({ structureId: this.id_structure_connect }).subscribe(
            (res: HttpResponse<ICategorie[]>) => {
                this.categories = res.body;
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );

        this.comptePrestataireService.queryRole().subscribe(
            (res: HttpResponse<IRole[]>) => {
                this.roles = res.body;
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );

        if (idUser) {
            this.comptePrestataireService.getUserById(idUser).subscribe(
                (res: HttpResponse<IUserInfos>) => {
                    this.usr = res.body;

                    this.v_login = this.usr.login;
                    this.v_email = this.usr.email;

                    this.comptePrestataireService.findStructure(this.usr.idStructure).subscribe(
                        (res: HttpResponse<IStructure>) => {
                            this.structure = res.body;
                        },
                        (res: HttpErrorResponse) => this.onError(res.message)
                    );

                    if (this.categories) {
                        this.categories = this.categories.filter(cat => cat.id === this.usr.idCategorieStructure);
                        this.categorie = this.categories[0];
                    }

                    if (this.typeStructures) {
                        this.typeStructureOptions = this.typeStructures.filter(typeStr => typeStr.id === this.usr.idTypeStructure);
                        this.typeStructure = this.typeStructureOptions[0];
                    }

                    if (this.roles) {
                        this.roles = this.roles.filter(rol => rol.id === this.usr.idRoleMetier);
                        this.role = this.roles[0];
                    }
                },
                (res: HttpErrorResponse) => this.onError(res.message)
            );
        }
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        this.user = new UserDTO();
        this.user.login = this.v_login;
        this.user.codeStructure = this.stateStorageService.getUserInfos().codeStructure;
        this.user.email = this.v_email;
        this.user.codeRole = 'ROLE_USER';
        this.user.firstName = this.personne.prenom;
        this.user.lastName = this.personne.nom;
        this.user.codeRoleMetier = this.role.code;
        this.user.structureId = this.stateStorageService.getUserInfos().idStructure;
        this.isSaving = true;

        let personneUser = {
            user: this.user,
            personne: this.personne,
            applicationCode: 'SITFAC'
        };

        if (personneUser.personne.id === undefined) {
            this.comptePrestataireService.createPersonneUser(personneUser).subscribe(
                (res: HttpResponse<IPersonne>) => {
                    this.onSaveSuccess('création personne réussie!');
                },
                (res: HttpErrorResponse) => {
                    this.onSaveError();
                }
            );
        } else {
            this.subscribeToSaveResponse(this.comptePrestataireService.updatePersonne(this.personne));
        }
    }

    getTypestructuresCategorie(categorieId: number) {
        this.typeStructureOptions = [];
        this.typeStructure = null;
        this.structureOptions = [];
        this.structure = null;
        this.roles = [];
        this.role = null;
        this.typeStructureOptions = this.typeStructures.filter(typestructure => typestructure.categorie.id === categorieId);
    }

    getStructuresTypestructure(typeStructureId: number) {
        //Filtrer Structures
        this.structure = null;
        this.roles = [];
        this.role = null;
        this.structureOptions = this.structures.filter(structure => structure.type.id === typeStructureId);
        //Filtrer Roles
        /* this.comptePrestataireService.queryRoles({ idTypeStructure: typeStructureId }).subscribe(
            (res: HttpResponse<IRole[]>) => {
                this.roles = res.body;
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        ); */
    }

    protected subscribeToSaveResponse(result: Observable<HttpResponse<IPersonne>>) {
        result.subscribe(
            (res: HttpResponse<IPersonne>) => this.onSaveSuccess('Modification personne réussie!'),
            (res: HttpErrorResponse) => {
                this.onSaveError();
            }
        );
    }

    protected onSaveSuccess(successMessage: string) {
        this.isSaving = false;
        this.previousState();
        this.onSuccess(successMessage);
    }

    protected onError(errorMessage: string) {
        this.jhiAlertService.error(errorMessage, null, null);
    }
    protected onSaveError() {
        this.isSaving = false;
        this.onError('Echec création de la personne');
    }

    protected onSuccess(successMessage: string) {
        this.jhiAlertService.info(successMessage, null, null);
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
