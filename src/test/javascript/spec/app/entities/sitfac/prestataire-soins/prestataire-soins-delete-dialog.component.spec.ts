/* tslint:disable max-line-length */
import { ComponentFixture, TestBed, inject, fakeAsync, tick } from '@angular/core/testing';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Observable, of } from 'rxjs';
import { JhiEventManager } from 'ng-jhipster';

import { SitfacgatewayTestModule } from '../../../../test.module';
import { PrestataireSoinsDeleteDialogComponent } from 'app/entities/sitfac/prestataire-soins/prestataire-soins-delete-dialog.component';
import { PrestataireSoinsService } from 'app/entities/sitfac/prestataire-soins/prestataire-soins.service';

describe('Component Tests', () => {
    describe('PrestataireSoins Management Delete Component', () => {
        let comp: PrestataireSoinsDeleteDialogComponent;
        let fixture: ComponentFixture<PrestataireSoinsDeleteDialogComponent>;
        let service: PrestataireSoinsService;
        let mockEventManager: any;
        let mockActiveModal: any;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [SitfacgatewayTestModule],
                declarations: [PrestataireSoinsDeleteDialogComponent]
            })
                .overrideTemplate(PrestataireSoinsDeleteDialogComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(PrestataireSoinsDeleteDialogComponent);
            comp = fixture.componentInstance;
            service = fixture.debugElement.injector.get(PrestataireSoinsService);
            mockEventManager = fixture.debugElement.injector.get(JhiEventManager);
            mockActiveModal = fixture.debugElement.injector.get(NgbActiveModal);
        });

        describe('confirmDelete', () => {
            it('Should call delete service on confirmDelete', inject(
                [],
                fakeAsync(() => {
                    // GIVEN
                    spyOn(service, 'delete').and.returnValue(of({}));

                    // WHEN
                    comp.confirmDelete(123);
                    tick();

                    // THEN
                    expect(service.delete).toHaveBeenCalledWith(123);
                    expect(mockActiveModal.dismissSpy).toHaveBeenCalled();
                    expect(mockEventManager.broadcastSpy).toHaveBeenCalled();
                })
            ));
        });
    });
});
