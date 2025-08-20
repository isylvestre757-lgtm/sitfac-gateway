/* tslint:disable max-line-length */
import { ComponentFixture, TestBed, inject, fakeAsync, tick } from '@angular/core/testing';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Observable, of } from 'rxjs';
import { JhiEventManager } from 'ng-jhipster';

import { SitfacgatewayTestModule } from '../../../test.module';
import { DetailOrdonnancePrestaDeleteDialogComponent } from 'app/entities/detail-ordonnance-presta/detail-ordonnance-presta-delete-dialog.component';
import { DetailOrdonnancePrestaService } from 'app/entities/detail-ordonnance-presta/detail-ordonnance-presta.service';

describe('Component Tests', () => {
    describe('DetailOrdonnancePresta Management Delete Component', () => {
        let comp: DetailOrdonnancePrestaDeleteDialogComponent;
        let fixture: ComponentFixture<DetailOrdonnancePrestaDeleteDialogComponent>;
        let service: DetailOrdonnancePrestaService;
        let mockEventManager: any;
        let mockActiveModal: any;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [SitfacgatewayTestModule],
                declarations: [DetailOrdonnancePrestaDeleteDialogComponent]
            })
                .overrideTemplate(DetailOrdonnancePrestaDeleteDialogComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(DetailOrdonnancePrestaDeleteDialogComponent);
            comp = fixture.componentInstance;
            service = fixture.debugElement.injector.get(DetailOrdonnancePrestaService);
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
