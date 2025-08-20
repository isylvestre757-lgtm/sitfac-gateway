/* tslint:disable max-line-length */
import { ComponentFixture, TestBed, inject, fakeAsync, tick } from '@angular/core/testing';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Observable, of } from 'rxjs';
import { JhiEventManager } from 'ng-jhipster';

import { SitfacgatewayTestModule } from '../../../test.module';
import { DetailOrdonnanceMedicDeleteDialogComponent } from 'app/entities/detail-ordonnance-medic/detail-ordonnance-medic-delete-dialog.component';
import { DetailOrdonnanceMedicService } from 'app/entities/detail-ordonnance-medic/detail-ordonnance-medic.service';

describe('Component Tests', () => {
    describe('DetailOrdonnanceMedic Management Delete Component', () => {
        let comp: DetailOrdonnanceMedicDeleteDialogComponent;
        let fixture: ComponentFixture<DetailOrdonnanceMedicDeleteDialogComponent>;
        let service: DetailOrdonnanceMedicService;
        let mockEventManager: any;
        let mockActiveModal: any;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [SitfacgatewayTestModule],
                declarations: [DetailOrdonnanceMedicDeleteDialogComponent]
            })
                .overrideTemplate(DetailOrdonnanceMedicDeleteDialogComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(DetailOrdonnanceMedicDeleteDialogComponent);
            comp = fixture.componentInstance;
            service = fixture.debugElement.injector.get(DetailOrdonnanceMedicService);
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
