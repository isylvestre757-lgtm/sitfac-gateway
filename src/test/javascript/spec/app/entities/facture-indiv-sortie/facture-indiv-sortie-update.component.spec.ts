/* tslint:disable max-line-length */
import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { Observable, of } from 'rxjs';

import { SitfacgatewayTestModule } from '../../../test.module';
import { FactureIndivSortieUpdateComponent } from 'app/entities/facture-indiv-sortie/facture-indiv-sortie-update.component';
import { FactureIndivSortieService } from 'app/entities/facture-indiv-sortie/facture-indiv-sortie.service';
import { FactureIndivSortie } from 'app/shared/model/facture-indiv-sortie.model';

describe('Component Tests', () => {
    describe('FactureIndivSortie Management Update Component', () => {
        let comp: FactureIndivSortieUpdateComponent;
        let fixture: ComponentFixture<FactureIndivSortieUpdateComponent>;
        let service: FactureIndivSortieService;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [SitfacgatewayTestModule],
                declarations: [FactureIndivSortieUpdateComponent]
            })
                .overrideTemplate(FactureIndivSortieUpdateComponent, '')
                .compileComponents();

            fixture = TestBed.createComponent(FactureIndivSortieUpdateComponent);
            comp = fixture.componentInstance;
            service = fixture.debugElement.injector.get(FactureIndivSortieService);
        });

        describe('save', () => {
            it('Should call update service on save for existing entity', fakeAsync(() => {
                // GIVEN
                const entity = new FactureIndivSortie(123);
                spyOn(service, 'update').and.returnValue(of(new HttpResponse({ body: entity })));
                comp.factureIndivSortie = entity;
                // WHEN
                comp.save();
                tick(); // simulate async

                // THEN
                expect(service.update).toHaveBeenCalledWith(entity);
                expect(comp.isSaving).toEqual(false);
            }));

            it('Should call create service on save for new entity', fakeAsync(() => {
                // GIVEN
                const entity = new FactureIndivSortie();
                spyOn(service, 'create').and.returnValue(of(new HttpResponse({ body: entity })));
                comp.factureIndivSortie = entity;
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
