/* tslint:disable max-line-length */
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { SitfacgatewayTestModule } from '../../../test.module';
import { DetailEntreeDetailComponent } from 'app/entities/detail-entree/detail-entree-detail.component';
import { DetailEntree } from 'app/shared/model/detail-entree.model';

describe('Component Tests', () => {
    describe('DetailEntree Management Detail Component', () => {
        let comp: DetailEntreeDetailComponent;
        let fixture: ComponentFixture<DetailEntreeDetailComponent>;
        const route = ({ data: of({ detailEntree: new DetailEntree(123) }) } as any) as ActivatedRoute;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [SitfacgatewayTestModule],
                declarations: [DetailEntreeDetailComponent],
                providers: [{ provide: ActivatedRoute, useValue: route }]
            })
                .overrideTemplate(DetailEntreeDetailComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(DetailEntreeDetailComponent);
            comp = fixture.componentInstance;
        });

        describe('OnInit', () => {
            it('Should call load all on init', () => {
                // GIVEN

                // WHEN
                comp.ngOnInit();

                // THEN
                expect(comp.detailEntree).toEqual(jasmine.objectContaining({ id: 123 }));
            });
        });
    });
});
