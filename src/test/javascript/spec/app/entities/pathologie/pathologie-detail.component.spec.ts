/* tslint:disable max-line-length */
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { SitfacgatewayTestModule } from '../../../test.module';
import { PathologieDetailComponent } from 'app/entities/pathologie/pathologie-detail.component';
import { Pathologie } from 'app/shared/model/pathologie.model';

describe('Component Tests', () => {
    describe('Pathologie Management Detail Component', () => {
        let comp: PathologieDetailComponent;
        let fixture: ComponentFixture<PathologieDetailComponent>;
        const route = ({ data: of({ pathologie: new Pathologie(123) }) } as any) as ActivatedRoute;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [SitfacgatewayTestModule],
                declarations: [PathologieDetailComponent],
                providers: [{ provide: ActivatedRoute, useValue: route }]
            })
                .overrideTemplate(PathologieDetailComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(PathologieDetailComponent);
            comp = fixture.componentInstance;
        });

        describe('OnInit', () => {
            it('Should call load all on init', () => {
                // GIVEN

                // WHEN
                comp.ngOnInit();

                // THEN
                expect(comp.pathologie).toEqual(jasmine.objectContaining({ id: 123 }));
            });
        });
    });
});
