/* tslint:disable max-line-length */
import { ComponentFixture, TestBed, inject, fakeAsync, tick } from '@angular/core/testing';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Observable, of } from 'rxjs';
import { JhiEventManager } from 'ng-jhipster';

import { SitfacgatewayTestModule } from '../../../test.module';
import { TarifPrestationDeleteDialogComponent } from 'app/entities/tarif-prestation/tarif-prestation-delete-dialog.component';
import { TarifPrestationService } from 'app/entities/tarif-prestation/tarif-prestation.service';

describe('Component Tests', () => {
    describe('TarifPrestation Management Delete Component', () => {
        let comp: TarifPrestationDeleteDialogComponent;
        let fixture: ComponentFixture<TarifPrestationDeleteDialogComponent>;
        let service: TarifPrestationService;
        let mockEventManager: any;
        let mockActiveModal: any;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [SitfacgatewayTestModule],
                declarations: [TarifPrestationDeleteDialogComponent]
            })
                .overrideTemplate(TarifPrestationDeleteDialogComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(TarifPrestationDeleteDialogComponent);
            comp = fixture.componentInstance;
            service = fixture.debugElement.injector.get(TarifPrestationService);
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
