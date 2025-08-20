/* tslint:disable max-line-length */
import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { Observable, of } from 'rxjs';

import { SitfacgatewayTestModule } from '../../../test.module';
import { DetailOrdonnancePrestaUpdateComponent } from 'app/entities/detail-ordonnance-presta/detail-ordonnance-presta-update.component';
import { DetailOrdonnancePrestaService } from 'app/entities/detail-ordonnance-presta/detail-ordonnance-presta.service';
import { DetailOrdonnancePresta } from 'app/shared/model/detail-ordonnance-presta.model';

describe('Component Tests', () => {
    describe('DetailOrdonnancePresta Management Update Component', () => {
        let comp: DetailOrdonnancePrestaUpdateComponent;
        let fixture: ComponentFixture<DetailOrdonnancePrestaUpdateComponent>;
        let service: DetailOrdonnancePrestaService;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [SitfacgatewayTestModule],
                declarations: [DetailOrdonnancePrestaUpdateComponent]
            })
                .overrideTemplate(DetailOrdonnancePrestaUpdateComponent, '')
                .compileComponents();

            fixture = TestBed.createComponent(DetailOrdonnancePrestaUpdateComponent);
            comp = fixture.componentInstance;
            service = fixture.debugElement.injector.get(DetailOrdonnancePrestaService);
        });

        describe('save', () => {
            it('Should call update service on save for existing entity', fakeAsync(() => {
                // GIVEN
                const entity = new DetailOrdonnancePresta(123);
                spyOn(service, 'update').and.returnValue(of(new HttpResponse({ body: entity })));
                comp.detailOrdonnancePresta = entity;
                // WHEN
                comp.save();
                tick(); // simulate async

                // THEN
                expect(service.update).toHaveBeenCalledWith(entity);
                expect(comp.isSaving).toEqual(false);
            }));

            it('Should call create service on save for new entity', fakeAsync(() => {
                // GIVEN
                const entity = new DetailOrdonnancePresta();
                spyOn(service, 'create').and.returnValue(of(new HttpResponse({ body: entity })));
                comp.detailOrdonnancePresta = entity;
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
