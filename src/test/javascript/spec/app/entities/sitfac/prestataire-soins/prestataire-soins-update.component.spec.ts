/* tslint:disable max-line-length */
import { ComponentFixture, TestBed, fakeAsync, tick } from '@angular/core/testing';
import { HttpResponse } from '@angular/common/http';
import { Observable, of } from 'rxjs';

import { SitfacgatewayTestModule } from '../../../../test.module';
import { PrestataireSoinsUpdateComponent } from 'app/entities/sitfac/prestataire-soins/prestataire-soins-update.component';
import { PrestataireSoinsService } from 'app/entities/sitfac/prestataire-soins/prestataire-soins.service';
import { PrestataireSoins } from 'app/shared/model/sitfac/prestataire-soins.model';

describe('Component Tests', () => {
    describe('PrestataireSoins Management Update Component', () => {
        let comp: PrestataireSoinsUpdateComponent;
        let fixture: ComponentFixture<PrestataireSoinsUpdateComponent>;
        let service: PrestataireSoinsService;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [SitfacgatewayTestModule],
                declarations: [PrestataireSoinsUpdateComponent]
            })
                .overrideTemplate(PrestataireSoinsUpdateComponent, '')
                .compileComponents();

            fixture = TestBed.createComponent(PrestataireSoinsUpdateComponent);
            comp = fixture.componentInstance;
            service = fixture.debugElement.injector.get(PrestataireSoinsService);
        });

        describe('save', () => {
            it('Should call update service on save for existing entity', fakeAsync(() => {
                // GIVEN
                const entity = new PrestataireSoins(123);
                spyOn(service, 'update').and.returnValue(of(new HttpResponse({ body: entity })));
                comp.prestataireSoins = entity;
                // WHEN
                comp.save();
                tick(); // simulate async

                // THEN
                expect(service.update).toHaveBeenCalledWith(entity);
                expect(comp.isSaving).toEqual(false);
            }));

            it('Should call create service on save for new entity', fakeAsync(() => {
                // GIVEN
                const entity = new PrestataireSoins();
                spyOn(service, 'create').and.returnValue(of(new HttpResponse({ body: entity })));
                comp.prestataireSoins = entity;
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
