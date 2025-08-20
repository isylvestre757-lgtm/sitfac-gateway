/* tslint:disable max-line-length */
import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { Observable, of } from 'rxjs';

import { SitfacgatewayTestModule } from '../../../test.module';
import { FactureIndividuelUpdateComponent } from 'app/entities/facture-individuel/facture-individuel-update.component';
import { FactureIndividuelService } from 'app/entities/facture-individuel/facture-individuel.service';
import { FactureIndividuel } from 'app/shared/model/facture-individuel.model';

describe('Component Tests', () => {
    describe('FactureIndividuel Management Update Component', () => {
        let comp: FactureIndividuelUpdateComponent;
        let fixture: ComponentFixture<FactureIndividuelUpdateComponent>;
        let service: FactureIndividuelService;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [SitfacgatewayTestModule],
                declarations: [FactureIndividuelUpdateComponent]
            })
                .overrideTemplate(FactureIndividuelUpdateComponent, '')
                .compileComponents();

            fixture = TestBed.createComponent(FactureIndividuelUpdateComponent);
            comp = fixture.componentInstance;
            service = fixture.debugElement.injector.get(FactureIndividuelService);
        });

        describe('save', () => {
            it('Should call update service on save for existing entity', fakeAsync(() => {
                // GIVEN
                const entity = new FactureIndividuel(123);
                spyOn(service, 'update').and.returnValue(of(new HttpResponse({ body: entity })));
                comp.factureIndividuel = entity;
                // WHEN
                comp.save();
                tick(); // simulate async

                // THEN
                expect(service.update).toHaveBeenCalledWith(entity);
                expect(comp.isSaving).toEqual(false);
            }));

            it('Should call create service on save for new entity', fakeAsync(() => {
                // GIVEN
                const entity = new FactureIndividuel();
                spyOn(service, 'create').and.returnValue(of(new HttpResponse({ body: entity })));
                comp.factureIndividuel = entity;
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
