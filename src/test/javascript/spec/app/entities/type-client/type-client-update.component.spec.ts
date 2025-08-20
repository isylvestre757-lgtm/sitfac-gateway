/* tslint:disable max-line-length */
import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { Observable, of } from 'rxjs';

import { SitfacgatewayTestModule } from '../../../test.module';
import { TypeClientUpdateComponent } from 'app/entities/type-client/type-client-update.component';
import { TypeClientService } from 'app/entities/type-client/type-client.service';
import { TypeClient } from 'app/shared/model/type-client.model';

describe('Component Tests', () => {
    describe('TypeClient Management Update Component', () => {
        let comp: TypeClientUpdateComponent;
        let fixture: ComponentFixture<TypeClientUpdateComponent>;
        let service: TypeClientService;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [SitfacgatewayTestModule],
                declarations: [TypeClientUpdateComponent]
            })
                .overrideTemplate(TypeClientUpdateComponent, '')
                .compileComponents();

            fixture = TestBed.createComponent(TypeClientUpdateComponent);
            comp = fixture.componentInstance;
            service = fixture.debugElement.injector.get(TypeClientService);
        });

        describe('save', () => {
            it('Should call update service on save for existing entity', fakeAsync(() => {
                // GIVEN
                const entity = new TypeClient(123);
                spyOn(service, 'update').and.returnValue(of(new HttpResponse({ body: entity })));
                comp.typeClient = entity;
                // WHEN
                comp.save();
                tick(); // simulate async

                // THEN
                expect(service.update).toHaveBeenCalledWith(entity);
                expect(comp.isSaving).toEqual(false);
            }));

            it('Should call create service on save for new entity', fakeAsync(() => {
                // GIVEN
                const entity = new TypeClient();
                spyOn(service, 'create').and.returnValue(of(new HttpResponse({ body: entity })));
                comp.typeClient = entity;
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
