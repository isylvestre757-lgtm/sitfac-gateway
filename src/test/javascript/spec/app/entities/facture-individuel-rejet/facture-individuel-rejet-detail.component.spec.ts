/* tslint:disable max-line-length */
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { SitfacgatewayTestModule } from '../../../test.module';
import { FactureIndividuelRejetDetailComponent } from 'app/entities/facture-individuel-rejet/facture-individuel-rejet-detail.component';
import { FactureIndividuelRejet } from 'app/shared/model/facture-individuel-rejet.model';

describe('Component Tests', () => {
    describe('FactureIndividuelRejet Management Detail Component', () => {
        let comp: FactureIndividuelRejetDetailComponent;
        let fixture: ComponentFixture<FactureIndividuelRejetDetailComponent>;
        const route = ({ data: of({ factureIndividuelRejet: new FactureIndividuelRejet(123) }) } as any) as ActivatedRoute;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [SitfacgatewayTestModule],
                declarations: [FactureIndividuelRejetDetailComponent],
                providers: [{ provide: ActivatedRoute, useValue: route }]
            })
                .overrideTemplate(FactureIndividuelRejetDetailComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(FactureIndividuelRejetDetailComponent);
            comp = fixture.componentInstance;
        });

        describe('OnInit', () => {
            it('Should call load all on init', () => {
                // GIVEN

                // WHEN
                comp.ngOnInit();

                // THEN
                expect(comp.factureIndividuelRejet).toEqual(jasmine.objectContaining({ id: 123 }));
            });
        });
    });
});
