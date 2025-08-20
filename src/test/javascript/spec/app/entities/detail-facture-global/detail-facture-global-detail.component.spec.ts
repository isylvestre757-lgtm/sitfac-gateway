/* tslint:disable max-line-length */
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { SitfacgatewayTestModule } from '../../../test.module';
import { DetailFactureGlobalDetailComponent } from 'app/entities/detail-facture-global/detail-facture-global-detail.component';
import { DetailFactureGlobal } from 'app/shared/model/detail-facture-global.model';

describe('Component Tests', () => {
    describe('DetailFactureGlobal Management Detail Component', () => {
        let comp: DetailFactureGlobalDetailComponent;
        let fixture: ComponentFixture<DetailFactureGlobalDetailComponent>;
        const route = ({ data: of({ detailFactureGlobal: new DetailFactureGlobal(123) }) } as any) as ActivatedRoute;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [SitfacgatewayTestModule],
                declarations: [DetailFactureGlobalDetailComponent],
                providers: [{ provide: ActivatedRoute, useValue: route }]
            })
                .overrideTemplate(DetailFactureGlobalDetailComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(DetailFactureGlobalDetailComponent);
            comp = fixture.componentInstance;
        });

        describe('OnInit', () => {
            it('Should call load all on init', () => {
                // GIVEN

                // WHEN
                comp.ngOnInit();

                // THEN
                expect(comp.detailFactureGlobal).toEqual(jasmine.objectContaining({ id: 123 }));
            });
        });
    });
});
