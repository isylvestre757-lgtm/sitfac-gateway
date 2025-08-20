import { Component } from '@angular/core';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { JhiEventManager } from 'ng-jhipster';

import { UserService } from 'app/core';
import { ComptePrestataireService } from './compte-prestataire.service';
import { IUserTab } from 'app/shared/model/userTab.model';
import { IUserInfos } from 'app/shared/dto/userInfos';
import { HttpResponse, HttpErrorResponse } from '@angular/common/http';
import { IPersonne } from 'app/shared/model/personne.model';

@Component({
    selector: 'jhi-compte-prestataire-delete-user-dialog',
    templateUrl: './compte-prestataire-delete-user-dialog.component.html'
})
export class ComptePrestataireDeleteUserDialogComponent {
    personne: IPersonne;
    compte: IUserInfos;
    constructor(
        protected comptePrestataireService: ComptePrestataireService,
        private userService: UserService,
        public activeModal: NgbActiveModal,
        private eventManager: JhiEventManager
    ) {}

    clear() {
        this.activeModal.dismiss('cancel');
    }

    confirmDelete(compte, personne) {
        // console.log(compte)
        if (compte != null) {
            console.log(compte.login);
            this.comptePrestataireService.deleteCompteUser(compte.login, personne.id).subscribe(
                (response: HttpResponse<any>) => {
                    this.eventManager.broadcast({
                        name: 'comptePrestataireListModification',
                        content: 'Compte supprimée avec succès'
                    });
                    this.activeModal.dismiss(true);
                },
                (res: HttpErrorResponse) => {
                    // this.eventManager.broadcast({
                    //     name: 'comptePrestataireListModification',
                    //     content: 'Impossible de supprimer ce compte'
                    // });
                    this.activeModal.dismiss(true);
                }
            );
        }
    }
}

/*@Component({
    selector: 'jhi-compte-prestataire-delete-user-popup',
    template: ''
})
export class ComptePrestataireDeleteUserPopupComponent implements OnInit, OnDestroy {
    protected ngbModalRef: NgbModalRef;

    constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ user }) => {
            setTimeout(() => {
                this.ngbModalRef = this.modalService.open(ComptePrestataireDeleteUserDialogComponent as Component, {
                    size: 'lg',
                    backdrop: 'static'
                });
                this.ngbModalRef.componentInstance.user = user;
                this.ngbModalRef.result.then(
                    result => {
                        this.router.navigate([{ outlets: { popup: null } }], { replaceUrl: true, queryParamsHandling: 'merge' });
                        this.ngbModalRef = null;
                    },
                    reason => {
                        this.router.navigate([{ outlets: { popup: null } }], { replaceUrl: true, queryParamsHandling: 'merge' });
                        this.ngbModalRef = null;
                    }
                );
            }, 0);
        });
    }

    ngOnDestroy() {
        this.ngbModalRef = null;
    }
}*/
