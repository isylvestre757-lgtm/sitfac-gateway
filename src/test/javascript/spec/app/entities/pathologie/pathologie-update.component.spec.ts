/* tslint:disable max-line-length */
import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { Observable, of } from 'rxjs';

import { SitfacgatewayTestModule } from '../../../test.module';
import { PathologieUpdateComponent } from 'app/entities/pathologie/pathologie-update.component';
import { PathologieService } from 'app/entities/pathologie/pathologie.service';
import { Pathologie } from 'app/shared/model/pathologie.model';

describe('Component Tests', () => {
    describe('Pathologie Management Update Component', () => {
        let comp: PathologieUpdateComponent;
        let fixture: ComponentFixture<PathologieUpdateComponent>;
        let service: PathologieService;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [SitfacgatewayTestModule],
                declarations: [PathologieUpdateComponent]
            })
                .overrideTemplate(PathologieUpdateComponent, '')
                .compileComponents();

            fixture = TestBed.createComponent(PathologieUpdateComponent);
            comp = fixture.componentInstance;
            service = fixture.debugElement.injector.get(PathologieService);
        });

        describe('save', () => {
            it('Should call update service on save for existing entity', fakeAsync(() => {
                // GIVEN
                const entity = new Pathologie(123);
                spyOn(service, 'update').and.returnValue(of(new HttpResponse({ body: entity })));
                comp.pathologie = entity;
                // WHEN
                comp.save();
                tick(); // simulate async

                // THEN
                expect(service.update).toHaveBeenCalledWith(entity);
                expect(comp.isSaving).toEqual(false);
            }));

            it('Should call create service on save for new entity', fakeAsync(() => {
                // GIVEN
                const entity = new Pathologie();
                spyOn(service, 'create').and.returnValue(of(new HttpResponse({ body: entity })));
                comp.pathologie = entity;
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
