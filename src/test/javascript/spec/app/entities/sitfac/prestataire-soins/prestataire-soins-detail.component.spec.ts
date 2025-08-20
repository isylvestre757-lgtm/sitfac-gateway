/* tslint:disable max-line-length */
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { SitfacgatewayTestModule } from '../../../../test.module';
import { PrestataireSoinsDetailComponent } from 'app/entities/sitfac/prestataire-soins/prestataire-soins-detail.component';
import { PrestataireSoins } from 'app/shared/model/sitfac/prestataire-soins.model';

describe('Component Tests', () => {
    describe('PrestataireSoins Management Detail Component', () => {
        let comp: PrestataireSoinsDetailComponent;
        let fixture: ComponentFixture<PrestataireSoinsDetailComponent>;
        const route = ({ data: of({ prestataireSoins: new PrestataireSoins(123) }) } as any) as ActivatedRoute;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [SitfacgatewayTestModule],
                declarations: [PrestataireSoinsDetailComponent],
                providers: [{ provide: ActivatedRoute, useValue: route }]
            })
                .overrideTemplate(PrestataireSoinsDetailComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(PrestataireSoinsDetailComponent);
            comp = fixture.componentInstance;
        });

        describe('OnInit', () => {
            it('Should call load all on init', () => {
                // GIVEN

                // WHEN
                comp.ngOnInit();

                // THEN
                expect(comp.prestataireSoins).toEqual(jasmine.objectContaining({ id: 123 }));
            });
        });
    });
});
