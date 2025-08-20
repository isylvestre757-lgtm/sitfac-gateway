/* tslint:disable max-line-length */
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { SitfacgatewayTestModule } from '../../../test.module';
import { FactureIndividuelDetailComponent } from 'app/entities/facture-individuel/facture-individuel-detail.component';
import { FactureIndividuel } from 'app/shared/model/facture-individuel.model';

describe('Component Tests', () => {
    describe('FactureIndividuel Management Detail Component', () => {
        let comp: FactureIndividuelDetailComponent;
        let fixture: ComponentFixture<FactureIndividuelDetailComponent>;
        const route = ({ data: of({ factureIndividuel: new FactureIndividuel(123) }) } as any) as ActivatedRoute;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [SitfacgatewayTestModule],
                declarations: [FactureIndividuelDetailComponent],
                providers: [{ provide: ActivatedRoute, useValue: route }]
            })
                .overrideTemplate(FactureIndividuelDetailComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(FactureIndividuelDetailComponent);
            comp = fixture.componentInstance;
        });

        describe('OnInit', () => {
            it('Should call load all on init', () => {
                // GIVEN

                // WHEN
                comp.ngOnInit();

                // THEN
                expect(comp.factureIndividuel).toEqual(jasmine.objectContaining({ id: 123 }));
            });
        });
    });
});
