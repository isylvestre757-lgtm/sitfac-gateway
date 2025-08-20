/* tslint:disable max-line-length */
import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { Observable, of } from 'rxjs';

import { SitfacgatewayTestModule } from '../../../test.module';
import { PrestationProduitUpdateComponent } from 'app/entities/prestation-produit/prestation-produit-update.component';
import { PrestationProduitService } from 'app/entities/prestation-produit/prestation-produit.service';
import { PrestationProduit } from 'app/shared/model/prestation-produit.model';

describe('Component Tests', () => {
    describe('PrestationProduit Management Update Component', () => {
        let comp: PrestationProduitUpdateComponent;
        let fixture: ComponentFixture<PrestationProduitUpdateComponent>;
        let service: PrestationProduitService;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [SitfacgatewayTestModule],
                declarations: [PrestationProduitUpdateComponent]
            })
                .overrideTemplate(PrestationProduitUpdateComponent, '')
                .compileComponents();

            fixture = TestBed.createComponent(PrestationProduitUpdateComponent);
            comp = fixture.componentInstance;
            service = fixture.debugElement.injector.get(PrestationProduitService);
        });

        describe('save', () => {
            it('Should call update service on save for existing entity', fakeAsync(() => {
                // GIVEN
                const entity = new PrestationProduit(123);
                spyOn(service, 'update').and.returnValue(of(new HttpResponse({ body: entity })));
                comp.prestationProduit = entity;
                // WHEN
                comp.save();
                tick(); // simulate async

                // THEN
                expect(service.update).toHaveBeenCalledWith(entity);
                expect(comp.isSaving).toEqual(false);
            }));

            it('Should call create service on save for new entity', fakeAsync(() => {
                // GIVEN
                const entity = new PrestationProduit();
                spyOn(service, 'create').and.returnValue(of(new HttpResponse({ body: entity })));
                comp.prestationProduit = entity;
                // WHEN
                comp.save();
                tick(); // simulate async

                // THEN
                expect(service.create).toHaveBeenCalledWith(entity);
                expect(comp.isSaving).toEqual(false);
            }));
        });
    });
});
