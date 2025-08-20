/* tslint:disable max-line-length */
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ActivatedRoute } from '@angular/router';
import { of } from 'rxjs';

import { SitfacgatewayTestModule } from '../../../test.module';
import { TypeClientDetailComponent } from 'app/entities/type-client/type-client-detail.component';
import { TypeClient } from 'app/shared/model/type-client.model';

describe('Component Tests', () => {
    describe('TypeClient Management Detail Component', () => {
        let comp: TypeClientDetailComponent;
        let fixture: ComponentFixture<TypeClientDetailComponent>;
        const route = ({ data: of({ typeClient: new TypeClient(123) }) } as any) as ActivatedRoute;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [SitfacgatewayTestModule],
                declarations: [TypeClientDetailComponent],
                providers: [{ provide: ActivatedRoute, useValue: route }]
            })
                .overrideTemplate(TypeClientDetailComponent, '')
                .compileComponents();
            fixture = TestBed.createComponent(TypeClientDetailComponent);
            comp = fixture.componentInstance;
        });

        describe('OnInit', () => {
            it('Should call load all on init', () => {
                // GIVEN

                // WHEN
                comp.ngOnInit();

                // THEN
                expect(comp.typeClient).toEqual(jasmine.objectContaining({ id: 123 }));
            });
        });
    });
});
