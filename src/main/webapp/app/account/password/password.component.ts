import { Component, OnInit } from '@angular/core';

import { AccountService } from 'app/core';
import { PasswordService } from './password.service';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { ITableValeur } from 'app/shared/model/table-valeur.model';
import { JhiAlertService } from 'ng-jhipster';

@Component({
    selector: 'jhi-password',
    templateUrl: './password.component.html'
})
export class PasswordComponent implements OnInit {
    doNotMatch: string;
    error: string;
    success: string;
    account: any;
    currentPassword: string;
    newPassword: string;
    confirmPassword: string;

    tableValeurs: ITableValeur[];
    lngMin: any;

    constructor(
        private passwordService: PasswordService,
        private accountService: AccountService,
        private jhiAlertService: JhiAlertService
    ) {}

    ngOnInit() {
        this.lngMin = 8;
        this.accountService.identity().then(account => {
            this.account = account;
        });

        this.passwordService.findLongueurMDP().subscribe(
            (res: HttpResponse<ITableValeur[]>) => {
                this.tableValeurs = res.body;
                this.tableValeurs.forEach(element => {
                    if ((element.code = 'MDP')) {
                        this.lngMin = element.libelle;
                        console.log('long Min ' + this.lngMin);
                    }
                });
            },
            (res: HttpErrorResponse) => this.onError(res.message)
        );
    }

    protected onError(errorMessage: string) {
        this.jhiAlertService.error(errorMessage, null, null);
    }

    changePassword() {
        if (this.newPassword !== this.confirmPassword) {
            this.error = null;
            this.success = null;
            this.doNotMatch = 'ERROR';
        } else {
            this.doNotMatch = null;
            this.passwordService.save(this.newPassword, this.currentPassword).subscribe(
                () => {
                    this.error = null;
                    this.success = 'OK';
                },
                () => {
                    this.success = null;
                    this.error = 'ERROR';
                }
            );
        }
    }
}
