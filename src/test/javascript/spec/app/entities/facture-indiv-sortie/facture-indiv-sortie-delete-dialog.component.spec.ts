/* tslint:disable max-line-length */
import { ComponentFixture, TestBed, inject, fakeAsync, tick } from '@angular/core/testing';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Observable, of } from 'rxjs';
import { JhiEventManager } from 'ng-jhipster';

import { SitfacgatewayTestModule } from '../../../test.module';
import { FactureIndivSortieDeleteDialogComponent } from 'app/entities/facture-indiv-sortie/facture-indiv-sortie-delete-dialog.component';
import { FactureIndivSortieService } from 'app/entities/facture-indiv-sortie/facture-indiv-sortie.service';

describe('Component Tests', () => {
    describe('FactureIndivSortie Management Delete Component', () => {
        let comp: FactureIndivSortieDeleteDialogComponent;
        let fixture: ComponentFixture<FactureIndivSortieDeleteDialogComponent>;
        let service: FactureIndivSortieService;
        let mockEventManager: any;
        let mockActiveModal: any;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [SitfacgatewayTestModule],
                declarations: [FactureIndivSortieDeleteDialogComponent]
            })
                .overrideTemplate(FactureIndivSortieDeleteDialogComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(FactureIndivSortieDeleteDialogComponent);
            comp = fixture.componentInstance;
            service = fixture.debugElement.injector.get(FactureIndivSortieService);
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
