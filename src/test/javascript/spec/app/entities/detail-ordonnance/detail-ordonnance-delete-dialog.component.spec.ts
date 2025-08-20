/* tslint:disable max-line-length */
import { ComponentFixture, TestBed, inject, fakeAsync, tick } from '@angular/core/testing';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Observable, of } from 'rxjs';
import { JhiEventManager } from 'ng-jhipster';

import { SitfacgatewayTestModule } from '../../../test.module';
import { DetailOrdonnanceDeleteDialogComponent } from 'app/entities/detail-ordonnance/detail-ordonnance-delete-dialog.component';
import { DetailOrdonnanceService } from 'app/entities/detail-ordonnance/detail-ordonnance.service';

describe('Component Tests', () => {
    describe('DetailOrdonnance Management Delete Component', () => {
        let comp: DetailOrdonnanceDeleteDialogComponent;
        let fixture: ComponentFixture<DetailOrdonnanceDeleteDialogComponent>;
        let service: DetailOrdonnanceService;
        let mockEventManager: any;
        let mockActiveModal: any;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [SitfacgatewayTestModule],
                declarations: [DetailOrdonnanceDeleteDialogComponent]
            })
                .overrideTemplate(DetailOrdonnanceDeleteDialogComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(DetailOrdonnanceDeleteDialogComponent);
            comp = fixture.componentInstance;
            service = fixture.debugElement.injector.get(DetailOrdonnanceService);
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
