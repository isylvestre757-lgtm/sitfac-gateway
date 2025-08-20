/* tslint:disable max-line-length */
import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { Observable, of } from 'rxjs';

import { SitfacgatewayTestModule } from '../../../test.module';
import { EntreeUpdateComponent } from 'app/entities/entree/entree-update.component';
import { EntreeService } from 'app/entities/entree/entree.service';
import { Entree } from 'app/shared/model/entree.model';

describe('Component Tests', () => {
    describe('Entree Management Update Component', () => {
        let comp: EntreeUpdateComponent;
        let fixture: ComponentFixture<EntreeUpdateComponent>;
        let service: EntreeService;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [SitfacgatewayTestModule],
                declarations: [EntreeUpdateComponent]
            })
                .overrideTemplate(EntreeUpdateComponent, '')
                .compileComponents();

            fixture = TestBed.createComponent(EntreeUpdateComponent);
            comp = fixture.componentInstance;
            service = fixture.debugElement.injector.get(EntreeService);
        });

        describe('save', () => {
            it('Should call update service on save for existing entity', fakeAsync(() => {
                // GIVEN
                const entity = new Entree(123);
                spyOn(service, 'update').and.returnValue(of(new HttpResponse({ body: entity })));
                comp.entree = entity;
                // WHEN
                comp.save();
                tick(); // simulate async

                // THEN
                expect(service.update).toHaveBeenCalledWith(entity);
                expect(comp.isSaving).toEqual(false);
            }));

            it('Should call create service on save for new entity', fakeAsync(() => {
                // GIVEN
                const entity = new Entree();
                spyOn(service, 'create').and.returnValue(of(new HttpResponse({ body: entity })));
                comp.entree = entity;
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
