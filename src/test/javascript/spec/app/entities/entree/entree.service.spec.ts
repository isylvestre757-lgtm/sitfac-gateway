/* tslint:disable max-line-length */
import { TestBed, getTestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { of } from 'rxjs';
import { take, map } from 'rxjs/operators';
import * as moment from 'moment';
import { DATE_FORMAT } from 'app/shared/constants/input.constants';
import { EntreeService } from 'app/entities/entree/entree.service';
import { IEntree, Entree } from 'app/shared/model/entree.model';

describe('Service Tests', () => {
    describe('Entree Service', () => {
        let injector: TestBed;
        let service: EntreeService;
        let httpMock: HttpTestingController;
        let elemDefault: IEntree;
        let currentDate: moment.Moment;
        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [HttpClientTestingModule]
            });
            injector = getTestBed();
            service = injector.get(EntreeService);
            httpMock = injector.get(HttpTestingController);
            currentDate = moment();

            elemDefault = new Entree(0, currentDate);
        });

        describe('Service methods', async () => {
            it('should find an element', async () => {
                const returnedFromService = Object.assign(
                    {
                        dateEntree: currentDate.format(DATE_FORMAT)
                    },
                    elemDefault
                );
                service
                    .find(123)
                    .pipe(take(1))
                    .subscribe(resp => expect(resp).toMatchObject({ body: elemDefault }));

                const req = httpMock.expectOne({ method: 'GET' });
                req.flush(JSON.stringify(returnedFromService));
            });

            it('should create a Entree', async () => {
                const returnedFromService = Object.assign(
                    {
                        id: 0,
                        dateEntree: currentDate.format(DATE_FORMAT)
                    },
                    elemDefault
                );
                const expected = Object.assign(
                    {
                        dateEntree: currentDate
                    },
                    returnedFromService
                );
                service
                    .create(new Entree(null))
                    .pipe(take(1))
                    .subscribe(resp => expect(resp).toMatchObject({ body: expected }));
                const req = httpMock.expectOne({ method: 'POST' });
                req.flush(JSON.stringify(returnedFromService));
            });

            it('should update a Entree', async () => {
                const returnedFromService = Object.assign(
                    {
                        dateEntree: currentDate.format(DATE_FORMAT),
                        quantite: 1,
                        referenceBLivraison: 'BBBBBB',
                        structureId: 1
                    },
                    elemDefault
                );

                const expected = Object.assign(
                    {
                        dateEntree: currentDate
                    },
                    returnedFromService
                );
                service
                    .update(expected)
                    .pipe(take(1))
                    .subscribe(resp => expect(resp).toMatchObject({ body: expected }));
                const req = httpMock.expectOne({ method: 'PUT' });
                req.flush(JSON.stringify(returnedFromService));
            });

            it('should return a list of Entree', async () => {
                const returnedFromService = Object.assign(
                    {
                        dateEntree: currentDate.format(DATE_FORMAT),
                        quantite: 1,
                        referenceBLivraison: 'BBBBBB',
                        structureId: 1
                    },
                    elemDefault
                );
                const expected = Object.assign(
                    {
                        dateEntree: currentDate
                    },
                    returnedFromService
                );
                service
                    .query(expected)
                    .pipe(
                        take(1),
                        map(resp => resp.body)
                    )
                    .subscribe(body => expect(body).toContainEqual(expected));
                const req = httpMock.expectOne({ method: 'GET' });
                req.flush(JSON.stringify([returnedFromService]));
                httpMock.verify();
            });

            it('should delete a Entree', async () => {
                const rxPromise = service.delete(123).subscribe(resp => expect(resp.ok));

                const req = httpMock.expectOne({ method: 'DELETE' });
                req.flush({ status: 200 });
            });
        });

        afterEach(() => {
            httpMock.verify();
        });
    });
});
