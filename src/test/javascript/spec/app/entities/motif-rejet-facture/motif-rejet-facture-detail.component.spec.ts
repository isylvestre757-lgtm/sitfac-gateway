/* tslint:disable max-line-length */
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { SitfacgatewayTestModule } from '../../../test.module';
import { MotifRejetFactureDetailComponent } from 'app/entities/motif-rejet-facture/motif-rejet-facture-detail.component';
import { MotifRejetFacture } from 'app/shared/model/motif-rejet-facture.model';

describe('Component Tests', () => {
    describe('MotifRejetFacture Management Detail Component', () => {
        let comp: MotifRejetFactureDetailComponent;
        let fixture: ComponentFixture<MotifRejetFactureDetailComponent>;
        const route = ({ data: of({ motifRejetFacture: new MotifRejetFacture(123) }) } as any) as ActivatedRoute;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [SitfacgatewayTestModule],
                declarations: [MotifRejetFactureDetailComponent],
                providers: [{ provide: ActivatedRoute, useValue: route }]
            })
                .overrideTemplate(MotifRejetFactureDetailComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(MotifRejetFactureDetailComponent);
            comp = fixture.componentInstance;
        });

        describe('OnInit', () => {
            it('Should call load all on init', () => {
                // GIVEN

                // WHEN
                comp.ngOnInit();

                // THEN
                expect(comp.motifRejetFacture).toEqual(jasmine.objectContaining({ id: 123 }));
            });
        });
    });
});
