/* tslint:disable max-line-length */
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { SitfacgatewayTestModule } from '../../../test.module';
import { FactureIndivSortieDetailComponent } from 'app/entities/facture-indiv-sortie/facture-indiv-sortie-detail.component';
import { FactureIndivSortie } from 'app/shared/model/facture-indiv-sortie.model';

describe('Component Tests', () => {
    describe('FactureIndivSortie Management Detail Component', () => {
        let comp: FactureIndivSortieDetailComponent;
        let fixture: ComponentFixture<FactureIndivSortieDetailComponent>;
        const route = ({ data: of({ factureIndivSortie: new FactureIndivSortie(123) }) } as any) as ActivatedRoute;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [SitfacgatewayTestModule],
                declarations: [FactureIndivSortieDetailComponent],
                providers: [{ provide: ActivatedRoute, useValue: route }]
            })
                .overrideTemplate(FactureIndivSortieDetailComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(FactureIndivSortieDetailComponent);
            comp = fixture.componentInstance;
        });

        describe('OnInit', () => {
            it('Should call load all on init', () => {
                // GIVEN

                // WHEN
                comp.ngOnInit();

                // THEN
                expect(comp.factureIndivSortie).toEqual(jasmine.objectContaining({ id: 123 }));
            });
        });
    });
});
