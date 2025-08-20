/* tslint:disable max-line-length */
import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { Observable, of } from 'rxjs';

import { SitfacgatewayTestModule } from '../../../test.module';
import { DetailFactureGlobalUpdateComponent } from 'app/entities/detail-facture-global/detail-facture-global-update.component';
import { DetailFactureGlobalService } from 'app/entities/detail-facture-global/detail-facture-global.service';
import { DetailFactureGlobal } from 'app/shared/model/detail-facture-global.model';

describe('Component Tests', () => {
    describe('DetailFactureGlobal Management Update Component', () => {
        let comp: DetailFactureGlobalUpdateComponent;
        let fixture: ComponentFixture<DetailFactureGlobalUpdateComponent>;
        let service: DetailFactureGlobalService;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [SitfacgatewayTestModule],
                declarations: [DetailFactureGlobalUpdateComponent]
            })
                .overrideTemplate(DetailFactureGlobalUpdateComponent, '')
                .compileComponents();

            fixture = TestBed.createComponent(DetailFactureGlobalUpdateComponent);
            comp = fixture.componentInstance;
            service = fixture.debugElement.injector.get(DetailFactureGlobalService);
        });

        describe('save', () => {
            it('Should call update service on save for existing entity', fakeAsync(() => {
                // GIVEN
                const entity = new DetailFactureGlobal(123);
                spyOn(service, 'update').and.returnValue(of(new HttpResponse({ body: entity })));
                comp.detailFactureGlobal = entity;
                // WHEN
                comp.save();
                tick(); // simulate async

                // THEN
                expect(service.update).toHaveBeenCalledWith(entity);
                expect(comp.isSaving).toEqual(false);
            }));

            it('Should call create service on save for new entity', fakeAsync(() => {
                // GIVEN
                const entity = new DetailFactureGlobal();
                spyOn(service, 'create').and.returnValue(of(new HttpResponse({ body: entity })));
                comp.detailFactureGlobal = entity;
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
