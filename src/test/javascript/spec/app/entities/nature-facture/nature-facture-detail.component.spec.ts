/* tslint:disable max-line-length */
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { SitfacgatewayTestModule } from '../../../test.module';
import { NatureFactureDetailComponent } from 'app/entities/nature-facture/nature-facture-detail.component';
import { NatureFacture } from 'app/shared/model/nature-facture.model';

describe('Component Tests', () => {
    describe('NatureFacture Management Detail Component', () => {
        let comp: NatureFactureDetailComponent;
        let fixture: ComponentFixture<NatureFactureDetailComponent>;
        const route = ({ data: of({ natureFacture: new NatureFacture(123) }) } as any) as ActivatedRoute;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [SitfacgatewayTestModule],
                declarations: [NatureFactureDetailComponent],
                providers: [{ provide: ActivatedRoute, useValue: route }]
            })
                .overrideTemplate(NatureFactureDetailComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(NatureFactureDetailComponent);
            comp = fixture.componentInstance;
        });

        describe('OnInit', () => {
            it('Should call load all on init', () => {
                // GIVEN

                // WHEN
                comp.ngOnInit();

                // THEN
                expect(comp.natureFacture).toEqual(jasmine.objectContaining({ id: 123 }));
            });
        });
    });
});
