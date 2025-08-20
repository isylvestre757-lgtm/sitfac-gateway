/* tslint:disable max-line-length */
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { SitfacgatewayTestModule } from '../../../../test.module';
import { ServicesDetailComponent } from 'app/entities/sitfac/services/services-detail.component';
import { Services } from 'app/shared/model/sitfac/services.model';

describe('Component Tests', () => {
    describe('Services Management Detail Component', () => {
        let comp: ServicesDetailComponent;
        let fixture: ComponentFixture<ServicesDetailComponent>;
        const route = ({ data: of({ services: new Services(123) }) } as any) as ActivatedRoute;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [SitfacgatewayTestModule],
                declarations: [ServicesDetailComponent],
                providers: [{ provide: ActivatedRoute, useValue: route }]
            })
                .overrideTemplate(ServicesDetailComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(ServicesDetailComponent);
            comp = fixture.componentInstance;
        });

        describe('OnInit', () => {
            it('Should call load all on init', () => {
                // GIVEN

                // WHEN
                comp.ngOnInit();

                // THEN
                expect(comp.services).toEqual(jasmine.objectContaining({ id: 123 }));
            });
        });
    });
});
