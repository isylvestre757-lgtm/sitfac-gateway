/* tslint:disable max-line-length */
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { SitfacgatewayTestModule } from '../../../test.module';
import { DetailOrdonnanceMedicDetailComponent } from 'app/entities/detail-ordonnance-medic/detail-ordonnance-medic-detail.component';
import { DetailOrdonnanceMedic } from 'app/shared/model/detail-ordonnance-medic.model';

describe('Component Tests', () => {
    describe('DetailOrdonnanceMedic Management Detail Component', () => {
        let comp: DetailOrdonnanceMedicDetailComponent;
        let fixture: ComponentFixture<DetailOrdonnanceMedicDetailComponent>;
        const route = ({ data: of({ detailOrdonnanceMedic: new DetailOrdonnanceMedic(123) }) } as any) as ActivatedRoute;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [SitfacgatewayTestModule],
                declarations: [DetailOrdonnanceMedicDetailComponent],
                providers: [{ provide: ActivatedRoute, useValue: route }]
            })
                .overrideTemplate(DetailOrdonnanceMedicDetailComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(DetailOrdonnanceMedicDetailComponent);
            comp = fixture.componentInstance;
        });

        describe('OnInit', () => {
            it('Should call load all on init', () => {
                // GIVEN

                // WHEN
                comp.ngOnInit();

                // THEN
                expect(comp.detailOrdonnanceMedic).toEqual(jasmine.objectContaining({ id: 123 }));
            });
        });
    });
});
