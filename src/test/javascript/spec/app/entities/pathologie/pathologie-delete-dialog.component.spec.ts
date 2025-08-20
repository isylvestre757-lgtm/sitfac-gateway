/* tslint:disable max-line-length */
import { ComponentFixture, TestBed, inject, fakeAsync, tick } from '@angular/core/testing';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Observable, of } from 'rxjs';
import { JhiEventManager } from 'ng-jhipster';

import { SitfacgatewayTestModule } from '../../../test.module';
import { PathologieDeleteDialogComponent } from 'app/entities/pathologie/pathologie-delete-dialog.component';
import { PathologieService } from 'app/entities/pathologie/pathologie.service';

describe('Component Tests', () => {
    describe('Pathologie Management Delete Component', () => {
        let comp: PathologieDeleteDialogComponent;
        let fixture: ComponentFixture<PathologieDeleteDialogComponent>;
        let service: PathologieService;
        let mockEventManager: any;
        let mockActiveModal: any;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [SitfacgatewayTestModule],
                declarations: [PathologieDeleteDialogComponent]
            })
                .overrideTemplate(PathologieDeleteDialogComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(PathologieDeleteDialogComponent);
            comp = fixture.componentInstance;
            service = fixture.debugElement.injector.get(PathologieService);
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
