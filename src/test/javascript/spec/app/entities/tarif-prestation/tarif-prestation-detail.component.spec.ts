/* tslint:disable max-line-length */
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { SitfacgatewayTestModule } from '../../../test.module';
import { TarifPrestationDetailComponent } from 'app/entities/tarif-prestation/tarif-prestation-detail.component';
import { TarifPrestation } from 'app/shared/model/tarif-prestation.model';

describe('Component Tests', () => {
    describe('TarifPrestation Management Detail Component', () => {
        let comp: TarifPrestationDetailComponent;
        let fixture: ComponentFixture<TarifPrestationDetailComponent>;
        const route = ({ data: of({ tarifPrestation: new TarifPrestation(123) }) } as any) as ActivatedRoute;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [SitfacgatewayTestModule],
                declarations: [TarifPrestationDetailComponent],
                providers: [{ provide: ActivatedRoute, useValue: route }]
            })
                .overrideTemplate(TarifPrestationDetailComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(TarifPrestationDetailComponent);
            comp = fixture.componentInstance;
        });

        describe('OnInit', () => {
            it('Should call load all on init', () => {
                // GIVEN

                // WHEN
                comp.ngOnInit();

                // THEN
                expect(comp.tarifPrestation).toEqual(jasmine.objectContaining({ id: 123 }));
            });
        });
    });
});
