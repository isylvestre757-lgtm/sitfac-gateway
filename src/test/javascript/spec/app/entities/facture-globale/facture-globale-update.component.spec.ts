/* tslint:disable max-line-length */
import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { Observable, of } from 'rxjs';

import { SitfacgatewayTestModule } from '../../../test.module';
import { FactureGlobaleUpdateComponent } from 'app/entities/facture-globale/facture-globale-update.component';
import { FactureGlobaleService } from 'app/entities/facture-globale/facture-globale.service';
import { FactureGlobale } from 'app/shared/model/facture-globale.model';

describe('Component Tests', () => {
    describe('FactureGlobale Management Update Component', () => {
        let comp: FactureGlobaleUpdateComponent;
        let fixture: ComponentFixture<FactureGlobaleUpdateComponent>;
        let service: FactureGlobaleService;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [SitfacgatewayTestModule],
                declarations: [FactureGlobaleUpdateComponent]
            })
                .overrideTemplate(FactureGlobaleUpdateComponent, '')
                .compileComponents();

            fixture = TestBed.createComponent(FactureGlobaleUpdateComponent);
            comp = fixture.componentInstance;
            service = fixture.debugElement.injector.get(FactureGlobaleService);
        });

        describe('save', () => {
            it('Should call update service on save for existing entity', fakeAsync(() => {
                // GIVEN
                const entity = new FactureGlobale(123);
                spyOn(service, 'update').and.returnValue(of(new HttpResponse({ body: entity })));
                comp.factureGlobale = entity;
                // WHEN
                comp.save();
                tick(); // simulate async

                // THEN
                expect(service.update).toHaveBeenCalledWith(entity);
                expect(comp.isSaving).toEqual(false);
            }));

            it('Should call create service on save for new entity', fakeAsync(() => {
                // GIVEN
                const entity = new FactureGlobale();
                spyOn(service, 'create').and.returnValue(of(new HttpResponse({ body: entity })));
                comp.factureGlobale = entity;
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
