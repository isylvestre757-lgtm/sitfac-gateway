/* tslint:disable max-line-length */
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { Observable, of } from 'rxjs';
import { HttpHeaders, HttpResponse } from '@angular/common/http';

import { SitfacgatewayTestModule } from '../../../test.module';
import { TypeClientComponent } from 'app/entities/type-client/type-client.component';
import { TypeClientService } from 'app/entities/type-client/type-client.service';
import { TypeClient } from 'app/shared/model/type-client.model';

describe('Component Tests', () => {
    describe('TypeClient Management Component', () => {
        let comp: TypeClientComponent;
        let fixture: ComponentFixture<TypeClientComponent>;
        let service: TypeClientService;

        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [SitfacgatewayTestModule],
                declarations: [TypeClientComponent],
                providers: []
            })
                .overrideTemplate(TypeClientComponent, '')
                .compileComponents();

            fixture = TestBed.createComponent(TypeClientComponent);
            comp = fixture.componentInstance;
            service = fixture.debugElement.injector.get(TypeClientService);
        });

        it('Should call load all on init', () => {
            // GIVEN
            const headers = new HttpHeaders().append('link', 'link;link');
            spyOn(service, 'query').and.returnValue(
                of(
                    new HttpResponse({
                        body: [new TypeClient(123)],
                        headers
                    })
                )
            );

            // WHEN
            comp.ngOnInit();

            // THEN
            expect(service.query).toHaveBeenCalled();
            expect(comp.typeClients[0]).toEqual(jasmine.objectContaining({ id: 123 }));
        });
    });
});
