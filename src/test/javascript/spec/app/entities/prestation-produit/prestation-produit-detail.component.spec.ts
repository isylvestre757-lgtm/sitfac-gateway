/* tslint:disable max-line-length */
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { SitfacgatewayTestModule } from '../../../test.module';
import { PrestationProduitDetailComponent } from 'app/entities/prestation-produit/prestation-produit-detail.component';
import { PrestationProduit } from 'app/shared/model/prestation-produit.model';

describe('Component Tests', () => {
    describe('PrestationProduit Management Detail Component', () => {
        let comp: PrestationProduitDetailComponent;
        let fixture: ComponentFixture<PrestationProduitDetailComponent>;
        const route = ({ data: of({ prestationProduit: new PrestationProduit(123) }) } as any) as ActivatedRoute;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [SitfacgatewayTestModule],
                declarations: [PrestationProduitDetailComponent],
                providers: [{ provide: ActivatedRoute, useValue: route }]
            })
                .overrideTemplate(PrestationProduitDetailComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(PrestationProduitDetailComponent);
            comp = fixture.componentInstance;
        });

        describe('OnInit', () => {
            it('Should call load all on init', () => {
                // GIVEN

                // WHEN
                comp.ngOnInit();

                // THEN
                expect(comp.prestationProduit).toEqual(jasmine.objectContaining({ id: 123 }));
            });
        });
    });
});
