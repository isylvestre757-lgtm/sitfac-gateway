/* tslint:disable max-line-length */
import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { Observable, of } from 'rxjs';

import { SitfacgatewayTestModule } from '../../../test.module';
import { FactureindividuellePathologieUpdateComponent } from 'app/entities/factureindividuelle-pathologie/factureindividuelle-pathologie-update.component';
import { FactureindividuellePathologieService } from 'app/entities/factureindividuelle-pathologie/factureindividuelle-pathologie.service';
import { FactureindividuellePathologie } from 'app/shared/model/factureindividuelle-pathologie.model';

describe('Component Tests', () => {
    describe('FactureindividuellePathologie Management Update Component', () => {
        let comp: FactureindividuellePathologieUpdateComponent;
        let fixture: ComponentFixture<FactureindividuellePathologieUpdateComponent>;
        let service: FactureindividuellePathologieService;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [SitfacgatewayTestModule],
                declarations: [FactureindividuellePathologieUpdateComponent]
            })
                .overrideTemplate(FactureindividuellePathologieUpdateComponent, '')
                .compileComponents();

            fixture = TestBed.createComponent(FactureindividuellePathologieUpdateComponent);
            comp = fixture.componentInstance;
            service = fixture.debugElement.injector.get(FactureindividuellePathologieService);
        });

        describe('save', () => {
            it('Should call update service on save for existing entity', fakeAsync(() => {
                // GIVEN
                const entity = new FactureindividuellePathologie(123);
                spyOn(service, 'update').and.returnValue(of(new HttpResponse({ body: entity })));
                comp.factureindividuellePathologie = entity;
                // WHEN
                comp.save();
                tick(); // simulate async

                // THEN
                expect(service.update).toHaveBeenCalledWith(entity);
                expect(comp.isSaving).toEqual(false);
            }));

            it('Should call create service on save for new entity', fakeAsync(() => {
                // GIVEN
                const entity = new FactureindividuellePathologie();
                spyOn(service, 'create').and.returnValue(of(new HttpResponse({ body: entity })));
                comp.factureindividuellePathologie = entity;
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
