/* tslint:disable max-line-length */
import { ComponentFixture, TestBed, inject, fakeAsync, tick } from '@angular/core/testing';
import { NgbActiveModal } from '@ng-bootstrap/ng-bootstrap';
import { Observable, of } from 'rxjs';
import { JhiEventManager } from 'ng-jhipster';

import { SitfacgatewayTestModule } from '../../../test.module';
import { PrestationProduitDeleteDialogComponent } from 'app/entities/prestation-produit/prestation-produit-delete-dialog.component';
import { PrestationProduitService } from 'app/entities/prestation-produit/prestation-produit.service';

describe('Component Tests', () => {
    describe('PrestationProduit Management Delete Component', () => {
        let comp: PrestationProduitDeleteDialogComponent;
        let fixture: ComponentFixture<PrestationProduitDeleteDialogComponent>;
        let service: PrestationProduitService;
        let mockEventManager: any;
        let mockActiveModal: any;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [SitfacgatewayTestModule],
                declarations: [PrestationProduitDeleteDialogComponent]
            })
                .overrideTemplate(PrestationProduitDeleteDialogComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(PrestationProduitDeleteDialogComponent);
            comp = fixture.componentInstance;
            service = fixture.debugElement.injector.get(PrestationProduitService);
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
