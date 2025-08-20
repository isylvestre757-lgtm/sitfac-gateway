/* tslint:disable max-line-length */
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { SitfacgatewayTestModule } from '../../../test.module';
import { EntreeDetailComponent } from 'app/entities/entree/entree-detail.component';
import { Entree } from 'app/shared/model/entree.model';

describe('Component Tests', () => {
    describe('Entree Management Detail Component', () => {
        let comp: EntreeDetailComponent;
        let fixture: ComponentFixture<EntreeDetailComponent>;
        const route = ({ data: of({ entree: new Entree(123) }) } as any) as ActivatedRoute;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [SitfacgatewayTestModule],
                declarations: [EntreeDetailComponent],
                providers: [{ provide: ActivatedRoute, useValue: route }]
            })
                .overrideTemplate(EntreeDetailComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(EntreeDetailComponent);
            comp = fixture.componentInstance;
        });

        describe('OnInit', () => {
            it('Should call load all on init', () => {
                // GIVEN

                // WHEN
                comp.ngOnInit();

                // THEN
                expect(comp.entree).toEqual(jasmine.objectContaining({ id: 123 }));
            });
        });
    });
});
