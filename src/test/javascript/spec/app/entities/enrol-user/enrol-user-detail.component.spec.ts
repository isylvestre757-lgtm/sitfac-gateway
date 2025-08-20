/* tslint:disable max-line-length */
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { SitfacgatewayTestModule } from '../../../test.module';
import { EnrolUserDetailComponent } from 'app/entities/enrol-user/enrol-user-detail.component';
import { EnrolUser } from 'app/shared/model/enrol-user.model';

describe('Component Tests', () => {
    describe('EnrolUser Management Detail Component', () => {
        let comp: EnrolUserDetailComponent;
        let fixture: ComponentFixture<EnrolUserDetailComponent>;
        const route = ({ data: of({ enrolUser: new EnrolUser(123) }) } as any) as ActivatedRoute;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [SitfacgatewayTestModule],
                declarations: [EnrolUserDetailComponent],
                providers: [{ provide: ActivatedRoute, useValue: route }]
            })
                .overrideTemplate(EnrolUserDetailComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(EnrolUserDetailComponent);
            comp = fixture.componentInstance;
        });

        describe('OnInit', () => {
            it('Should call load all on init', () => {
                // GIVEN

                // WHEN
                comp.ngOnInit();

                // THEN
                expect(comp.enrolUser).toEqual(jasmine.objectContaining({ id: 123 }));
            });
        });
    });
});
