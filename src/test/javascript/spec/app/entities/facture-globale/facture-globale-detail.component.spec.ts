/* tslint:disable max-line-length */
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { SitfacgatewayTestModule } from '../../../test.module';
import { FactureGlobaleDetailComponent } from 'app/entities/facture-globale/facture-globale-detail.component';
import { FactureGlobale } from 'app/shared/model/facture-globale.model';

describe('Component Tests', () => {
    describe('FactureGlobale Management Detail Component', () => {
        let comp: FactureGlobaleDetailComponent;
        let fixture: ComponentFixture<FactureGlobaleDetailComponent>;
        const route = ({ data: of({ factureGlobale: new FactureGlobale(123) }) } as any) as ActivatedRoute;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [SitfacgatewayTestModule],
                declarations: [FactureGlobaleDetailComponent],
                providers: [{ provide: ActivatedRoute, useValue: route }]
            })
                .overrideTemplate(FactureGlobaleDetailComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(FactureGlobaleDetailComponent);
            comp = fixture.componentInstance;
        });

        describe('OnInit', () => {
            it('Should call load all on init', () => {
                // GIVEN

                // WHEN
                comp.ngOnInit();

                // THEN
                expect(comp.factureGlobale).toEqual(jasmine.objectContaining({ id: 123 }));
            });
        });
    });
});
