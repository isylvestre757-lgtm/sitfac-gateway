/* tslint:disable max-line-length */
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { SitfacgatewayTestModule } from '../../../test.module';
import { DetailFactureIndivPrestaDetailComponent } from 'app/entities/detail-facture-indiv-presta/detail-facture-indiv-presta-detail.component';
import { DetailFactureIndivPresta } from 'app/shared/model/detail-facture-indiv-presta.model';

describe('Component Tests', () => {
    describe('DetailFactureIndivPresta Management Detail Component', () => {
        let comp: DetailFactureIndivPrestaDetailComponent;
        let fixture: ComponentFixture<DetailFactureIndivPrestaDetailComponent>;
        const route = ({ data: of({ detailFactureIndivPresta: new DetailFactureIndivPresta(123) }) } as any) as ActivatedRoute;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [SitfacgatewayTestModule],
                declarations: [DetailFactureIndivPrestaDetailComponent],
                providers: [{ provide: ActivatedRoute, useValue: route }]
            })
                .overrideTemplate(DetailFactureIndivPrestaDetailComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(DetailFactureIndivPrestaDetailComponent);
            comp = fixture.componentInstance;
        });

        describe('OnInit', () => {
            it('Should call load all on init', () => {
                // GIVEN

                // WHEN
                comp.ngOnInit();

                // THEN
                expect(comp.detailFactureIndivPresta).toEqual(jasmine.objectContaining({ id: 123 }));
            });
        });
    });
});
