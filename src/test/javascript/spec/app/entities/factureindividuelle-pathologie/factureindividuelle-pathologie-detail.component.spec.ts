/* tslint:disable max-line-length */
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { SitfacgatewayTestModule } from '../../../test.module';
import { FactureindividuellePathologieDetailComponent } from 'app/entities/factureindividuelle-pathologie/factureindividuelle-pathologie-detail.component';
import { FactureindividuellePathologie } from 'app/shared/model/factureindividuelle-pathologie.model';

describe('Component Tests', () => {
    describe('FactureindividuellePathologie Management Detail Component', () => {
        let comp: FactureindividuellePathologieDetailComponent;
        let fixture: ComponentFixture<FactureindividuellePathologieDetailComponent>;
        const route = ({ data: of({ factureindividuellePathologie: new FactureindividuellePathologie(123) }) } as any) as ActivatedRoute;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [SitfacgatewayTestModule],
                declarations: [FactureindividuellePathologieDetailComponent],
                providers: [{ provide: ActivatedRoute, useValue: route }]
            })
                .overrideTemplate(FactureindividuellePathologieDetailComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(FactureindividuellePathologieDetailComponent);
            comp = fixture.componentInstance;
        });

        describe('OnInit', () => {
            it('Should call load all on init', () => {
                // GIVEN

                // WHEN
                comp.ngOnInit();

                // THEN
                expect(comp.factureindividuellePathologie).toEqual(jasmine.objectContaining({ id: 123 }));
            });
        });
    });
});
