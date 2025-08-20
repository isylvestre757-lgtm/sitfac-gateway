/* tslint:disable max-line-length */
import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { Observable, of } from 'rxjs';

import { SitfacgatewayTestModule } from '../../../test.module';
import { DetailFactureIndivPrestaUpdateComponent } from 'app/entities/detail-facture-indiv-presta/detail-facture-indiv-presta-update.component';
import { DetailFactureIndivPrestaService } from 'app/entities/detail-facture-indiv-presta/detail-facture-indiv-presta.service';
import { DetailFactureIndivPresta } from 'app/shared/model/detail-facture-indiv-presta.model';

describe('Component Tests', () => {
    describe('DetailFactureIndivPresta Management Update Component', () => {
        let comp: DetailFactureIndivPrestaUpdateComponent;
        let fixture: ComponentFixture<DetailFactureIndivPrestaUpdateComponent>;
        let service: DetailFactureIndivPrestaService;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [SitfacgatewayTestModule],
                declarations: [DetailFactureIndivPrestaUpdateComponent]
            })
                .overrideTemplate(DetailFactureIndivPrestaUpdateComponent, '')
                .compileComponents();

            fixture = TestBed.createComponent(DetailFactureIndivPrestaUpdateComponent);
            comp = fixture.componentInstance;
            service = fixture.debugElement.injector.get(DetailFactureIndivPrestaService);
        });

        describe('save', () => {
            it('Should call update service on save for existing entity', fakeAsync(() => {
                // GIVEN
                const entity = new DetailFactureIndivPresta(123);
                spyOn(service, 'update').and.returnValue(of(new HttpResponse({ body: entity })));
                comp.detailFactureIndivPresta = entity;
                // WHEN
                comp.save();
                tick(); // simulate async

                // THEN
                expect(service.update).toHaveBeenCalledWith(entity);
                expect(comp.isSaving).toEqual(false);
            }));

            it('Should call create service on save for new entity', fakeAsync(() => {
                // GIVEN
                const entity = new DetailFactureIndivPresta();
                spyOn(service, 'create').and.returnValue(of(new HttpResponse({ body: entity })));
                comp.detailFactureIndivPresta = entity;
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
