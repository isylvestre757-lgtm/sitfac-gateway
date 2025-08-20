/* tslint:disable max-line-length */
import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { Observable, of } from 'rxjs';

import { SitfacgatewayTestModule } from '../../../test.module';
import { DetailOrdonnanceUpdateComponent } from 'app/entities/detail-ordonnance/detail-ordonnance-update.component';
import { DetailOrdonnanceService } from 'app/entities/detail-ordonnance/detail-ordonnance.service';
import { DetailOrdonnance } from 'app/shared/model/detail-ordonnance.model';

describe('Component Tests', () => {
    describe('DetailOrdonnance Management Update Component', () => {
        let comp: DetailOrdonnanceUpdateComponent;
        let fixture: ComponentFixture<DetailOrdonnanceUpdateComponent>;
        let service: DetailOrdonnanceService;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [SitfacgatewayTestModule],
                declarations: [DetailOrdonnanceUpdateComponent]
            })
                .overrideTemplate(DetailOrdonnanceUpdateComponent, '')
                .compileComponents();

            fixture = TestBed.createComponent(DetailOrdonnanceUpdateComponent);
            comp = fixture.componentInstance;
            service = fixture.debugElement.injector.get(DetailOrdonnanceService);
        });

        describe('save', () => {
            it('Should call update service on save for existing entity', fakeAsync(() => {
                // GIVEN
                const entity = new DetailOrdonnance(123);
                spyOn(service, 'update').and.returnValue(of(new HttpResponse({ body: entity })));
                comp.detailOrdonnance = entity;
                // WHEN
                comp.save();
                tick(); // simulate async

                // THEN
                expect(service.update).toHaveBeenCalledWith(entity);
                expect(comp.isSaving).toEqual(false);
            }));

            it('Should call create service on save for new entity', fakeAsync(() => {
                // GIVEN
                const entity = new DetailOrdonnance();
                spyOn(service, 'create').and.returnValue(of(new HttpResponse({ body: entity })));
                comp.detailOrdonnance = entity;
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
