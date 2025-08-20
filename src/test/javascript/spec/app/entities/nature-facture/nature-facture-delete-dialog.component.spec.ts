/* tslint:disable max-line-length */
import { ComponentFixture, TestBed, inject, fakeAsync, tick } from '@angular/core/testing';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Observable, of } from 'rxjs';
import { JhiEventManager } from 'ng-jhipster';

import { SitfacgatewayTestModule } from '../../../test.module';
import { NatureFactureDeleteDialogComponent } from 'app/entities/nature-facture/nature-facture-delete-dialog.component';
import { NatureFactureService } from 'app/entities/nature-facture/nature-facture.service';

describe('Component Tests', () => {
    describe('NatureFacture Management Delete Component', () => {
        let comp: NatureFactureDeleteDialogComponent;
        let fixture: ComponentFixture<NatureFactureDeleteDialogComponent>;
        let service: NatureFactureService;
        let mockEventManager: any;
        let mockActiveModal: any;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [SitfacgatewayTestModule],
                declarations: [NatureFactureDeleteDialogComponent]
            })
                .overrideTemplate(NatureFactureDeleteDialogComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(NatureFactureDeleteDialogComponent);
            comp = fixture.componentInstance;
            service = fixture.debugElement.injector.get(NatureFactureService);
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
