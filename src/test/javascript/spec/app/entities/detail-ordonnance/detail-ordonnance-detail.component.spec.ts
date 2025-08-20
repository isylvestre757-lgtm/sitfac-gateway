/* tslint:disable max-line-length */
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { SitfacgatewayTestModule } from '../../../test.module';
import { DetailOrdonnanceDetailComponent } from 'app/entities/detail-ordonnance/detail-ordonnance-detail.component';
import { DetailOrdonnance } from 'app/shared/model/detail-ordonnance.model';

describe('Component Tests', () => {
    describe('DetailOrdonnance Management Detail Component', () => {
        let comp: DetailOrdonnanceDetailComponent;
        let fixture: ComponentFixture<DetailOrdonnanceDetailComponent>;
        const route = ({ data: of({ detailOrdonnance: new DetailOrdonnance(123) }) } as any) as ActivatedRoute;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [SitfacgatewayTestModule],
                declarations: [DetailOrdonnanceDetailComponent],
                providers: [{ provide: ActivatedRoute, useValue: route }]
            })
                .overrideTemplate(DetailOrdonnanceDetailComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(DetailOrdonnanceDetailComponent);
            comp = fixture.componentInstance;
        });

        describe('OnInit', () => {
            it('Should call load all on init', () => {
                // GIVEN

                // WHEN
                comp.ngOnInit();

                // THEN
                expect(comp.detailOrdonnance).toEqual(jasmine.objectContaining({ id: 123 }));
            });
        });
    });
});
