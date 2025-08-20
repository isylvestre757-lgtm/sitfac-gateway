import { Component, OnInit } from '@angular/core';
import { ActivatedRoute, ActivatedRouteSnapshot } from '@angular/router';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import * as moment from 'moment';

import { IPersonne } from 'app/shared/model/personne.model';
import { CompteUserService } from './compte-user.service';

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

@Component({
    selector: 'jhi-personne-update',
    templateUrl: './compte-user-update.component.html',
    providers: [{ provide: NgbDateParserFormatter, useClass: NgbDateFRParserFormatter }]
})
export class CompteUserUpdateComponent implements OnInit {
    personne: IPersonne;
    isSaving: boolean;
    dateNaissanceDp: any;

    v_annee_DEB: number;
    v_annee_FIN: number;

    v_login: string;
    v_email: string;
    role: IRole;
    roles: IRole[];
    rolesTypestructure: IRole[];
    typestructures: ITypeStructure[];
    v_structure: string;
    id_structure_connect: number;
    nb_comptes: number;
    categories: ICategorie[];
    structure_connect: IStructure;
    user: UserDTO;
    usr: IUserInfos;

    constructor(
        protected compteUserService: CompteUserService,
        protected activatedRoute: ActivatedRoute,
        config: NgbDatepickerConfig,
        calendar: NgbCalendar,
        protected jhiAlertService: JhiAlertService,
        private stateStorageService: StateStorageService
    ) {
        this.v_annee_DEB = calendar.getToday().year - 65; //retraite
        this.v_annee_FIN = calendar.getToday().year - 18; //majeur

        // customize default values of datepickers used by this component tree
        config.minDate = { year: this.v_annee_DEB, month: 1, day: 1 }; //1900
        config.maxDate = { year: this.v_annee_FIN, month: 12, day: 31 }; //2099

        // days that don't belong to current month are not visible
        config.outsideDays = 'hidden';

        // weekends are disabled
        //config.markDisabled = (date: NgbDate) => calendar.getWeekday(date) >= 6;
    }

    ngOnInit() {
        this.isSaving = false;
        this.activatedRoute.data.subscribe(({ personne }) => {
            this.personne = personne;
        });

        console.log(' PARAMS 1 :::::::::::::::::::::', this.personne);
        console.log(' PARAMS 2 :::::::::::::::::::::', this.activatedRoute.snapshot.paramMap.get('id'));

        var idUser: number = Number(this.activatedRoute.snapshot.paramMap.get('id'));

        this.v_structure = this.stateStorageService.getUserInfos().codeStructure; //CODE Structure à afficher
        this.id_structure_connect = this.stateStorageService.getUserInfos().idStructure; //ID Structure à afficher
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

        this.compteUserService.queryRole().subscribe(
            (res: HttpResponse<IRole[]>) => {
                this.roles = res.body;

                if (idUser) {
                    this.compteUserService.getUserById(idUser).subscribe(
                        (res: HttpResponse<IUserInfos>) => {
                            this.usr = res.body;

                            console.log(' PARAMS 1 :::::::::::::::::::::', this.usr);
                            this.v_login = this.usr.login;
                            this.v_email = this.usr.email;
                            /* if (this.roles) {
                                this.roles = this.roles.filter(rol => rol.id === this.usr.idRoleMetier);
                                this.role = this.roles[0];
                            } */
                        },
                        (res: HttpErrorResponse) => this.onError(res.message)
                    );
                }
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );

        this.compteUserService.findStructure(this.stateStorageService.getUserInfos().idStructure).subscribe(
            (res: HttpResponse<IStructure>) => {
                this.structure_connect = res.body;
                //Filtrer Roles par TypeStructure
                this.compteUserService.queryRoles({ idTypeStructure: this.structure_connect.type.id }).subscribe(
                    (res: HttpResponse<IRole[]>) => {
                        this.rolesTypestructure = res.body;
                    },
                    (res: HttpErrorResponse) => this.onError(res.message)
                );
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );
    }

    previousState() {
        window.history.back();
    }

    save() {
        this.isSaving = true;
        console.log('PERSONNE : ' + this.personne.id);
        console.log('personne.cin : ' + this.personne.cin);
        console.log('personne.prenom : ' + this.personne.prenom);

        this.user = new UserDTO();
        this.user.login = this.v_login;
        this.user.codeStructure = '' + this.v_structure;
        this.user.email = this.v_email;
        //  this.user.codeRole = this.v_roles;
        this.user.codeRole = 'ROLE_USER';
        this.user.firstName = this.personne.prenom;
        this.user.lastName = this.personne.nom;
        this.user.codeRoleMetier = this.role.code;
        this.user.structureId = this.id_structure_connect;

        this.isSaving = true;

        let personneUser = {
            user: this.user,
            personne: this.personne,
            applicationCode: 'GESTAM'
        };

        if (personneUser.personne.id === undefined) {
            this.compteUserService.createPersonneUser(personneUser).subscribe(
                (res: HttpResponse<IPersonne>) => {
                    this.onSaveSuccess('création personne réussie!');
                },
                (res: HttpErrorResponse) => {
                    this.onSaveError();
                }
            );
        } else {
            this.subscribeToSaveResponse(this.compteUserService.updatePersonne(this.personne));
        }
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
}
