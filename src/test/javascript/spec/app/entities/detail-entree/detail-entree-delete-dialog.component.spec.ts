/* tslint:disable max-line-length */
import { ComponentFixture, TestBed, inject, fakeAsync, tick } from '@angular/core/testing';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Observable, of } from 'rxjs';
import { JhiEventManager } from 'ng-jhipster';

import { SitfacgatewayTestModule } from '../../../test.module';
import { DetailEntreeDeleteDialogComponent } from 'app/entities/detail-entree/detail-entree-delete-dialog.component';
import { DetailEntreeService } from 'app/entities/detail-entree/detail-entree.service';

describe('Component Tests', () => {
    describe('DetailEntree Management Delete Component', () => {
        let comp: DetailEntreeDeleteDialogComponent;
        let fixture: ComponentFixture<DetailEntreeDeleteDialogComponent>;
        let service: DetailEntreeService;
        let mockEventManager: any;
        let mockActiveModal: any;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [SitfacgatewayTestModule],
                declarations: [DetailEntreeDeleteDialogComponent]
            })
                .overrideTemplate(DetailEntreeDeleteDialogComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(DetailEntreeDeleteDialogComponent);
            comp = fixture.componentInstance;
            service = fixture.debugElement.injector.get(DetailEntreeService);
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
