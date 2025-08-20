/* tslint:disable max-line-length */
import { ComponentFixture, TestBed, inject, fakeAsync, tick } from '@angular/core/testing';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Observable, of } from 'rxjs';
import { JhiEventManager } from 'ng-jhipster';

import { SitfacgatewayTestModule } from '../../../test.module';
import { MotifRejetFactureDeleteDialogComponent } from 'app/entities/motif-rejet-facture/motif-rejet-facture-delete-dialog.component';
import { MotifRejetFactureService } from 'app/entities/motif-rejet-facture/motif-rejet-facture.service';

describe('Component Tests', () => {
    describe('MotifRejetFacture Management Delete Component', () => {
        let comp: MotifRejetFactureDeleteDialogComponent;
        let fixture: ComponentFixture<MotifRejetFactureDeleteDialogComponent>;
        let service: MotifRejetFactureService;
        let mockEventManager: any;
        let mockActiveModal: any;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [SitfacgatewayTestModule],
                declarations: [MotifRejetFactureDeleteDialogComponent]
            })
                .overrideTemplate(MotifRejetFactureDeleteDialogComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(MotifRejetFactureDeleteDialogComponent);
            comp = fixture.componentInstance;
            service = fixture.debugElement.injector.get(MotifRejetFactureService);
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
