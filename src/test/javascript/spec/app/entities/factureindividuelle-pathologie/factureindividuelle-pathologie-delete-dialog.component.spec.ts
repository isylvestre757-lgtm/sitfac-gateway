/* tslint:disable max-line-length */
import { ComponentFixture, TestBed, inject, fakeAsync, tick } from '@angular/core/testing';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Observable, of } from 'rxjs';
import { JhiEventManager } from 'ng-jhipster';

import { SitfacgatewayTestModule } from '../../../test.module';
import { FactureindividuellePathologieDeleteDialogComponent } from 'app/entities/factureindividuelle-pathologie/factureindividuelle-pathologie-delete-dialog.component';
import { FactureindividuellePathologieService } from 'app/entities/factureindividuelle-pathologie/factureindividuelle-pathologie.service';

describe('Component Tests', () => {
    describe('FactureindividuellePathologie Management Delete Component', () => {
        let comp: FactureindividuellePathologieDeleteDialogComponent;
        let fixture: ComponentFixture<FactureindividuellePathologieDeleteDialogComponent>;
        let service: FactureindividuellePathologieService;
        let mockEventManager: any;
        let mockActiveModal: any;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [SitfacgatewayTestModule],
                declarations: [FactureindividuellePathologieDeleteDialogComponent]
            })
                .overrideTemplate(FactureindividuellePathologieDeleteDialogComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(FactureindividuellePathologieDeleteDialogComponent);
            comp = fixture.componentInstance;
            service = fixture.debugElement.injector.get(FactureindividuellePathologieService);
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
