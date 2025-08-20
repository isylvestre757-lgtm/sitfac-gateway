/* tslint:disable max-line-length */
import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { Observable, of } from 'rxjs';

import { SitfacgatewayTestModule } from '../../../test.module';
import { EnrolUserUpdateComponent } from 'app/entities/enrol-user/enrol-user-update.component';
import { EnrolUserService } from 'app/entities/enrol-user/enrol-user.service';
import { EnrolUser } from 'app/shared/model/enrol-user.model';

describe('Component Tests', () => {
    describe('EnrolUser Management Update Component', () => {
        let comp: EnrolUserUpdateComponent;
        let fixture: ComponentFixture<EnrolUserUpdateComponent>;
        let service: EnrolUserService;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [SitfacgatewayTestModule],
                declarations: [EnrolUserUpdateComponent]
            })
                .overrideTemplate(EnrolUserUpdateComponent, '')
                .compileComponents();

            fixture = TestBed.createComponent(EnrolUserUpdateComponent);
            comp = fixture.componentInstance;
            service = fixture.debugElement.injector.get(EnrolUserService);
        });

        describe('save', () => {
            it('Should call update service on save for existing entity', fakeAsync(() => {
                // GIVEN
                const entity = new EnrolUser(123);
                spyOn(service, 'update').and.returnValue(of(new HttpResponse({ body: entity })));
                comp.enrolUser = entity;
                // WHEN
                comp.save();
                tick(); // simulate async

                // THEN
                expect(service.update).toHaveBeenCalledWith(entity);
                expect(comp.isSaving).toEqual(false);
            }));

            it('Should call create service on save for new entity', fakeAsync(() => {
                // GIVEN
                const entity = new EnrolUser();
                spyOn(service, 'create').and.returnValue(of(new HttpResponse({ body: entity })));
                comp.enrolUser = entity;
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
