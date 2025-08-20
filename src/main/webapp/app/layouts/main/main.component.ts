import { Component, OnInit } from '@angular/core';
import {
    Router,
    ActivatedRouteSnapshot,
    NavigationEnd,
    NavigationCancel,
    ActivationStart,
    NavigationStart,
    RoutesRecognized,
    ActivatedRoute
} from '@angular/router';

import { Title } from '@angular/platform-browser';
import { SidebarService } from '../left-side-menu/sidebar.service';

import { IUserInfos, UserInfos } from 'app/shared/dto/userInfos';
import { ConnexionService } from 'app/connexion/connexion.service';
import { SERVICE_APPLICATION, VERSION } from 'app/app.constants';
import { AuthServerProvider, StateStorageService, AccountService } from 'app/core';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { EnrolUser, IEnrolUser } from 'app/shared/model/enrol-user.model';
import { EnrolUserService } from 'app/entities/enrol-user/enrol-user.service';

@Component({
    selector: 'jhi-main',
    templateUrl: './main.component.html',
    styleUrls: ['main.scss']
})
export class JhiMainComponent implements OnInit {
    leftMenuHidden = false;

    authenticationError: boolean;
    applicationAutorizationError: boolean;
    username: string;
    password: string;
    rememberMe: boolean;
    userInfos: UserInfos;
    isSibioURL: boolean;
    idToken: string;
    idEnrollement: number;

    isSaving: boolean;
    enrolUserToSave: EnrolUser;
    //username: string;
    numCardReader: string;
    numFingerPrintReader: string;
    modeRead: string;
    modeIdentification: string;
    docType: string;
    docNumber: string;
    docIdNumber: string;
    firstname: string;
    lastname: string;
    birthdate: string;
    birthplace: string;
    gender: string;
    address: string;
    deliveryDate: string;
    expirationDate: string;

    //version: any;

    constructor(
        private titleService: Title,
        private router: Router,
        public sidebarservice: SidebarService,
        private authServerProvider: AuthServerProvider,
        private stateStorageService: StateStorageService,
        private connexionService: ConnexionService,
        protected activatedRoute: ActivatedRoute,
        private enrolUserService: EnrolUserService,
        private accountService: AccountService
    ) {
        /* this.accountService.version().subscribe(
            (res: HttpResponse<any>) => {
                this.version = res.body.version;
                console.log(' #####', this.version);
            },
            (res: HttpErrorResponse) => {
                console.log(' !!!!!!!!!', res.message);
            }
        );*/
    }

    toggleBtnLeftMenuEvent(event) {
        this.leftMenuHidden = event;
    }

    private getPageTitle(routeSnapshot: ActivatedRouteSnapshot) {
        let title: string = routeSnapshot.data && routeSnapshot.data['pageTitle'] ? routeSnapshot.data['pageTitle'] : 'admingatewayApp';
        if (routeSnapshot.firstChild) {
            title = this.getPageTitle(routeSnapshot.firstChild) || title;
        }
        return title;
    }

    ngOnInit() {
        this.idEnrollement = 0;

        this.router.events.subscribe(event => {
            if (event instanceof NavigationStart) {
                if (event.url.indexOf('?') != -1) {
                    //url avec param
                    this.activatedRoute.queryParamMap.subscribe(params => {
                        if (params.has('id_token')) {
                            this.idToken = params.get('id_token');
                        }
                        if (params.has('num')) {
                            this.idEnrollement = Number.parseInt(params.get('num'));
                        }
                        if (params.has('username')) {
                            this.username = params.get('username');
                        }
                        //Ajout autre params
                        if (params.has('numCardReader')) {
                            this.numCardReader = params.get('numCardReader');
                        }
                        if (params.has('numFingerPrintReader')) {
                            this.numFingerPrintReader = params.get('numFingerPrintReader');
                        }
                        if (params.has('modeRead')) {
                            this.modeRead = params.get('modeRead');
                        }
                        if (params.has('modeIdentification')) {
                            this.modeIdentification = params.get('modeIdentification');
                        }
                        if (params.has('docType')) {
                            this.docType = params.get('docType');
                        }
                        if (params.has('docNumber')) {
                            this.docNumber = params.get('docNumber');
                        }
                        if (params.has('docIdNumber')) {
                            this.docIdNumber = params.get('docIdNumber');
                        }
                        if (params.has('firstname')) {
                            this.firstname = params.get('firstname');
                        }
                        if (params.has('lastname')) {
                            this.lastname = params.get('lastname');
                        }
                        if (params.has('birthdate')) {
                            this.birthdate = params.get('birthdate');
                        }
                        if (params.has('birthplace')) {
                            this.birthplace = params.get('birthplace');
                        }
                        if (params.has('gender')) {
                            this.gender = params.get('gender');
                        }
                        if (params.has('address')) {
                            this.address = params.get('address');
                        }
                        if (params.has('deliveryDate')) {
                            this.deliveryDate = params.get('deliveryDate');
                        }
                        if (params.has('expirationDate')) {
                            this.expirationDate = params.get('expirationDate');
                        }
                    });
                }
            }

            if (event instanceof NavigationEnd) {
                this.titleService.setTitle('SITFAC - Système de Facturation');
                if (event.url.substring(0, event.url.indexOf('?')) === '/enrol-user') {
                    if (this.idToken != undefined && this.username != undefined) {
                        this.stateStorageService.setAuthenticationMode('SIBIO');
                        console.log('----------------------------THIOUB------ ');
                        console.log('----------------------------this.username------ ', this.username);
                        console.log('----------------------------this.numCardReader------ ', this.numCardReader);
                        console.log('----------------------------this.modeRead------ ', this.modeRead);
                        console.log('----------------------------this.modeIdentification------ ', this.modeIdentification);
                        console.log('----------------------------this.docType------ ', this.docType);
                        console.log('----------------------------this.docNumber------ ', this.docNumber);
                        console.log('----------------------------this.docIdNumber------ ', this.docIdNumber);
                        console.log('----------------------------this.firstname------ ', this.firstname);
                        console.log('----------------------------this.lastname------ ', this.lastname);
                        console.log('----------------------------this.birthdate------ ', this.birthdate);
                        console.log('----------------------------this.birthplace------ ', this.birthplace);
                        console.log('----------------------------this.gender------ ', this.gender);
                        console.log('----------------------------this.address------ ', this.address);
                        console.log('----------------------------this.deliveryDate------ ', this.deliveryDate);
                        console.log('----------------------------this.expirationDate------ ', this.expirationDate);
                        console.log('----------------------------this.idToken------------- ', this.idToken);

                        this.isSibioURL = true;
                        this.login();
                    }
                }
            }
        });
    }
    getSideBarState() {
        return this.sidebarservice.getSidebarState();
    }

    hideSidebar() {
        this.sidebarservice.setSidebarState(true);
    }

    login() {
        this.rememberMe = true;
        console.log('-----------------------------LOGIN idToken------------------------------ ', this.idToken);
        //console.log('username ', this.username);
        this.authServerProvider.loginWithToken(this.idToken, this.rememberMe).then(
            data => {
                this.afficheMenu(this.username);
                this.authenticationError = false;
            },
            err => {
                this.authenticationError = true;
                this.router.navigate(['login']);
            }
        );
    }

    afficheMenu(username: string) {
        this.authServerProvider.getAffectationByUsername(username).subscribe(
            (res: HttpResponse<IUserInfos>) => {
                this.userInfos = res.body;
                this.storeUserInfos(this.userInfos);

                if (this.userInfos.application === undefined) {
                    this.applicationAutorizationError = true;
                } else {
                    if (this.userInfos.application === SERVICE_APPLICATION) {
                        this.applicationAutorizationError = false;
                        //BIG - INSERTION DANS ENROL USER PUIS REDIRECTION
                        this.enrolUserToSave = new EnrolUser();
                        this.enrolUserToSave.userEnrolementId = this.userInfos.id;
                        this.enrolUserToSave.structureId = this.userInfos.idStructure;
                        this.enrolUserToSave.numeroLecteurCarte = this.numCardReader;
                        this.enrolUserToSave.numeroLecteurEmpreinte = this.numFingerPrintReader;
                        this.enrolUserToSave.modeLecture = this.modeRead;
                        this.enrolUserToSave.modeIdentification = this.modeIdentification;
                        this.enrolUserToSave.typePiece = this.docType;
                        this.enrolUserToSave.numeroPiece = this.docIdNumber;
                        this.enrolUserToSave.etat = '';
                        this.enrolUserToSave.login = this.username;

                        this.enrolUserToSave.prenom = this.lastname;

                        this.enrolUserToSave.nom = this.firstname;

                        this.enrolUserToSave.genre = this.gender;

                        this.enrolUserToSave.dateNaissance = this.birthdate;

                        this.enrolUserToSave.adresse = this.address;

                        this.enrolUserToSave.dateExpiration = this.deliveryDate;

                        this.enrolUserToSave.dateDelivrance = this.expirationDate;

                        this.enrolUserService.create(this.enrolUserToSave).subscribe(
                            (res: HttpResponse<IEnrolUser>) => {
                                this.idEnrollement = res.body.id;
                                this.isSaving = false;
                                this.router.navigate(['/facture-individuel', this.idEnrollement, 'enrollement']);
                                this.connexionService.getMenu(this.username);
                            },
                            (res: HttpErrorResponse) => {
                                console.log('ERROR :::::::', res);
                                this.onSaveError();
                            }
                        );
                    } else {
                        this.applicationAutorizationError = true;
                    }
                }
            },
            (res: HttpErrorResponse) => {
                this.applicationAutorizationError = true;
                this.router.navigate(['login']);
            }
        );
    }

    storeUserInfos(userInfos: UserInfos) {
        let userConnect = JSON.stringify(userInfos);
        this.stateStorageService.storeUserInfos(userConnect);
    }

    protected onSaveError() {
        this.isSaving = false;
    }

    isAuthenticated() {
        return this.accountService.isAuthenticated();
    }
}
