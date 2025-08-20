import { Component, OnInit, Renderer, ElementRef } from '@angular/core';
import { Router } from '@angular/router';
import { NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { JhiEventManager } from 'ng-jhipster';

import { AccountService, Account } from 'app/core';
import { HomeService } from './home.service';
import { StateStorageService } from 'app/core/auth/state-storage.service';
import { ConnexionService } from 'app/connexion/connexion.service';

@Component({
    selector: 'jhi-home',
    templateUrl: './home.component.html',
    styleUrls: ['home.scss']
})
export class HomeComponent implements OnInit {
    authenticationError: boolean;
    username: string;
    credentials: any;
    account: Account;
    modalRef: NgbModalRef;

    constructor(
        private accountService: AccountService,
        private elementRef: ElementRef,
        private renderer: Renderer,
        private eventManager: JhiEventManager,
        private connexionService: ConnexionService,
        private stateStorageService: StateStorageService
    ) {
        this.credentials = {};
    }

    ngOnInit() {
        this.accountService.identity().then(account => {
            this.account = account;
        });
        //   this.registerAuthenticationSuccess();
        this.connexionService.getMenu(this.stateStorageService.getUserInfos().login);
    }

    /*  registerAuthenticationSuccess() {
        this.eventManager.subscribe('authenticationSuccess', message => {
            this.accountService.identity().then(account => {
                this.account = account;
            });
        });
    }
    */

    isAuthenticated() {
        return this.accountService.isAuthenticated();
    }
}
