/* tslint:disable max-line-length */
import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { Observable, of } from 'rxjs';

import { SitfacgatewayTestModule } from '../../../test.module';
import { DetailOrdonnanceMedicUpdateComponent } from 'app/entities/detail-ordonnance-medic/detail-ordonnance-medic-update.component';
import { DetailOrdonnanceMedicService } from 'app/entities/detail-ordonnance-medic/detail-ordonnance-medic.service';
import { DetailOrdonnanceMedic } from 'app/shared/model/detail-ordonnance-medic.model';

describe('Component Tests', () => {
    describe('DetailOrdonnanceMedic Management Update Component', () => {
        let comp: DetailOrdonnanceMedicUpdateComponent;
        let fixture: ComponentFixture<DetailOrdonnanceMedicUpdateComponent>;
        let service: DetailOrdonnanceMedicService;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [SitfacgatewayTestModule],
                declarations: [DetailOrdonnanceMedicUpdateComponent]
            })
                .overrideTemplate(DetailOrdonnanceMedicUpdateComponent, '')
                .compileComponents();

            fixture = TestBed.createComponent(DetailOrdonnanceMedicUpdateComponent);
            comp = fixture.componentInstance;
            service = fixture.debugElement.injector.get(DetailOrdonnanceMedicService);
        });

        describe('save', () => {
            it('Should call update service on save for existing entity', fakeAsync(() => {
                // GIVEN
                const entity = new DetailOrdonnanceMedic(123);
                spyOn(service, 'update').and.returnValue(of(new HttpResponse({ body: entity })));
                comp.detailOrdonnanceMedic = entity;
                // WHEN
                comp.save();
                tick(); // simulate async

                // THEN
                expect(service.update).toHaveBeenCalledWith(entity);
                expect(comp.isSaving).toEqual(false);
            }));

            it('Should call create service on save for new entity', fakeAsync(() => {
                // GIVEN
                const entity = new DetailOrdonnanceMedic();
                spyOn(service, 'create').and.returnValue(of(new HttpResponse({ body: entity })));
                comp.detailOrdonnanceMedic = entity;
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
