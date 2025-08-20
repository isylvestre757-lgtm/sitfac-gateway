/* tslint:disable max-line-length */
import { ComponentFixture, TestBed, inject, fakeAsync, tick } from '@angular/core/testing';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Observable, of } from 'rxjs';
import { JhiEventManager } from 'ng-jhipster';

import { SitfacgatewayTestModule } from '../../../test.module';
import { FactureIndividuelDeleteDialogComponent } from 'app/entities/facture-individuel/facture-individuel-delete-dialog.component';
import { FactureIndividuelService } from 'app/entities/facture-individuel/facture-individuel.service';

describe('Component Tests', () => {
    describe('FactureIndividuel Management Delete Component', () => {
        let comp: FactureIndividuelDeleteDialogComponent;
        let fixture: ComponentFixture<FactureIndividuelDeleteDialogComponent>;
        let service: FactureIndividuelService;
        let mockEventManager: any;
        let mockActiveModal: any;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [SitfacgatewayTestModule],
                declarations: [FactureIndividuelDeleteDialogComponent]
            })
                .overrideTemplate(FactureIndividuelDeleteDialogComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(FactureIndividuelDeleteDialogComponent);
            comp = fixture.componentInstance;
            service = fixture.debugElement.injector.get(FactureIndividuelService);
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
