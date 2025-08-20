/* tslint:disable max-line-length */
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { SitfacgatewayTestModule } from '../../../test.module';
import { DetailOrdonnancePrestaDetailComponent } from 'app/entities/detail-ordonnance-presta/detail-ordonnance-presta-detail.component';
import { DetailOrdonnancePresta } from 'app/shared/model/detail-ordonnance-presta.model';

describe('Component Tests', () => {
    describe('DetailOrdonnancePresta Management Detail Component', () => {
        let comp: DetailOrdonnancePrestaDetailComponent;
        let fixture: ComponentFixture<DetailOrdonnancePrestaDetailComponent>;
        const route = ({ data: of({ detailOrdonnancePresta: new DetailOrdonnancePresta(123) }) } as any) as ActivatedRoute;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [SitfacgatewayTestModule],
                declarations: [DetailOrdonnancePrestaDetailComponent],
                providers: [{ provide: ActivatedRoute, useValue: route }]
            })
                .overrideTemplate(DetailOrdonnancePrestaDetailComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(DetailOrdonnancePrestaDetailComponent);
            comp = fixture.componentInstance;
        });

        describe('OnInit', () => {
            it('Should call load all on init', () => {
                // GIVEN

                // WHEN
                comp.ngOnInit();

                // THEN
                expect(comp.detailOrdonnancePresta).toEqual(jasmine.objectContaining({ id: 123 }));
            });
        });
    });
});
