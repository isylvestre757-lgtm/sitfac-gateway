/* tslint:disable max-line-length */
import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { Observable, of } from 'rxjs';

import { SitfacgatewayTestModule } from '../../../test.module';
import { DetailEntreeUpdateComponent } from 'app/entities/detail-entree/detail-entree-update.component';
import { DetailEntreeService } from 'app/entities/detail-entree/detail-entree.service';
import { DetailEntree } from 'app/shared/model/detail-entree.model';

describe('Component Tests', () => {
    describe('DetailEntree Management Update Component', () => {
        let comp: DetailEntreeUpdateComponent;
        let fixture: ComponentFixture<DetailEntreeUpdateComponent>;
        let service: DetailEntreeService;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [SitfacgatewayTestModule],
                declarations: [DetailEntreeUpdateComponent]
            })
                .overrideTemplate(DetailEntreeUpdateComponent, '')
                .compileComponents();

            fixture = TestBed.createComponent(DetailEntreeUpdateComponent);
            comp = fixture.componentInstance;
            service = fixture.debugElement.injector.get(DetailEntreeService);
        });

        describe('save', () => {
            it('Should call update service on save for existing entity', fakeAsync(() => {
                // GIVEN
                const entity = new DetailEntree(123);
                spyOn(service, 'update').and.returnValue(of(new HttpResponse({ body: entity })));
                comp.detailEntree = entity;
                // WHEN
                comp.save();
                tick(); // simulate async

                // THEN
                expect(service.update).toHaveBeenCalledWith(entity);
                expect(comp.isSaving).toEqual(false);
            }));

            it('Should call create service on save for new entity', fakeAsync(() => {
                // GIVEN
                const entity = new DetailEntree();
                spyOn(service, 'create').and.returnValue(of(new HttpResponse({ body: entity })));
                comp.detailEntree = entity;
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
