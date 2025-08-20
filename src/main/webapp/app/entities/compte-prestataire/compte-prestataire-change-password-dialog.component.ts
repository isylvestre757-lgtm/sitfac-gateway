import { Component, ElementRef, Renderer } from '@angular/core';
import { NgbActiveModal, NgbModalRef } from '@ng-bootstrap/ng-bootstrap';
import { JhiEventManager, JhiAlertService } from 'ng-jhipster';
import { User } from 'app/core';
import { ComptePrestataireService } from './compte-prestataire.service';

@Component({
    selector: 'jhi-compte-prestataire-change-password-dialog',
    templateUrl: './compte-prestataire-change-password-dialog.component.html'
})
export class ComptePrestataireChangePasswordDialogComponent {
    user: User;
    confirmPassword: string;
    doNotMatch: string;
    error: string;
    resetAccount: any;
    success: string;
    modalRef: NgbModalRef;

    constructor(
        protected jhiAlertService: JhiAlertService,
        protected comptePrestataireService: ComptePrestataireService,
        public activeModal: NgbActiveModal,
        private eventManager: JhiEventManager,
        private elementRef: ElementRef,
        private renderer: Renderer
    ) {}

    clear() {
        this.activeModal.dismiss('cancel');
    }

    ngOnInit() {
        console.log('   ######################### ', this.user);
        this.resetAccount = {};
    }

    ngAfterViewInit() {
        if (this.elementRef.nativeElement.querySelector('#password') != null) {
            this.renderer.invokeElementMethod(this.elementRef.nativeElement.querySelector('#password'), 'focus', []);
        }
    }

    finishReset() {
        this.doNotMatch = null;
        this.error = null;
        if (this.resetAccount.password !== this.confirmPassword) {
            this.doNotMatch = 'ERROR';
        } else {
            this.comptePrestataireService.changePassword(this.user.email, this.resetAccount.password).subscribe(
                () => {
                    this.success = 'OK';
                    this.jhiAlertService.info('Le mot de passe a été réinitialisé avec succès.', null, null);
                    this.eventManager.broadcast({
                        name: 'userChangePassword',
                        content: 'Change password user'
                    });
                    this.activeModal.dismiss(true);
                },
                () => {
                    this.success = null;
                    this.error = 'ERROR';
                }
            );
        }
    }
    onError(message: string) {}
}
/*
@Component({
    selector: 'jhi-personne-delete-user-popup',
    template: ''
})
export class PersonneChangePasswordPopupComponent implements OnInit, OnDestroy {
    protected ngbModalRef: NgbModalRef;

    constructor(protected activatedRoute: ActivatedRoute, protected router: Router, protected modalService: NgbModal) {}

    ngOnInit() {
        this.activatedRoute.data.subscribe(({ user }) => {
            setTimeout(() => {
                this.ngbModalRef = this.modalService.open(PersonneChangePasswordDialogComponent as Component, {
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
