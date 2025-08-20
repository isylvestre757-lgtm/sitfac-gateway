/* tslint:disable max-line-length */
import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { Observable, of } from 'rxjs';

import { SitfacgatewayTestModule } from '../../../test.module';
import { FactureIndividuelRejetUpdateComponent } from 'app/entities/facture-individuel-rejet/facture-individuel-rejet-update.component';
import { FactureIndividuelRejetService } from 'app/entities/facture-individuel-rejet/facture-individuel-rejet.service';
import { FactureIndividuelRejet } from 'app/shared/model/facture-individuel-rejet.model';

describe('Component Tests', () => {
    describe('FactureIndividuelRejet Management Update Component', () => {
        let comp: FactureIndividuelRejetUpdateComponent;
        let fixture: ComponentFixture<FactureIndividuelRejetUpdateComponent>;
        let service: FactureIndividuelRejetService;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [SitfacgatewayTestModule],
                declarations: [FactureIndividuelRejetUpdateComponent]
            })
                .overrideTemplate(FactureIndividuelRejetUpdateComponent, '')
                .compileComponents();

            fixture = TestBed.createComponent(FactureIndividuelRejetUpdateComponent);
            comp = fixture.componentInstance;
            service = fixture.debugElement.injector.get(FactureIndividuelRejetService);
        });

        describe('save', () => {
            it('Should call update service on save for existing entity', fakeAsync(() => {
                // GIVEN
                const entity = new FactureIndividuelRejet(123);
                spyOn(service, 'update').and.returnValue(of(new HttpResponse({ body: entity })));
                comp.factureIndividuelRejet = entity;
                // WHEN
                comp.save();
                tick(); // simulate async

                // THEN
                expect(service.update).toHaveBeenCalledWith(entity);
                expect(comp.isSaving).toEqual(false);
            }));

            it('Should call create service on save for new entity', fakeAsync(() => {
                // GIVEN
                const entity = new FactureIndividuelRejet();
                spyOn(service, 'create').and.returnValue(of(new HttpResponse({ body: entity })));
                comp.factureIndividuelRejet = entity;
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
