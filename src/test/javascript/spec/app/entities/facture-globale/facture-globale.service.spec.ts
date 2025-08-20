/* tslint:disable max-line-length */
import { TestBed, getTestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { of } from 'rxjs';
import { take, map } from 'rxjs/operators';
import * as moment from 'moment';
import { DATE_FORMAT } from 'app/shared/constants/input.constants';
import { FactureGlobaleService } from 'app/entities/facture-globale/facture-globale.service';
import { IFactureGlobale, FactureGlobale } from 'app/shared/model/facture-globale.model';

describe('Service Tests', () => {
    describe('FactureGlobale Service', () => {
        let injector: TestBed;
        let service: FactureGlobaleService;
        let httpMock: HttpTestingController;
        let elemDefault: IFactureGlobale;
        let currentDate: moment.Moment;
        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [HttpClientTestingModule]
            });
            injector = getTestBed();
            service = injector.get(FactureGlobaleService);
            httpMock = injector.get(HttpTestingController);
            currentDate = moment();

            elemDefault = new FactureGlobale(
                0,
                'AAAAAAA',
                'AAAAAAA',
                currentDate,
                currentDate,
                0,
                0,
                0,
                'AAAAAAA',
                currentDate,
                currentDate,
                0,
                currentDate,
                currentDate,
                0,
                null
            );
        });

        describe('Service methods', async () => {
            it('should find an element', async () => {
                const returnedFromService = Object.assign(
                    {
                        insertDate: currentDate.format(DATE_FORMAT),
                        updateDate: currentDate.format(DATE_FORMAT),
                        dateEmission: currentDate.format(DATE_FORMAT),
                        dateReception: currentDate.format(DATE_FORMAT),
                        dateDebut: currentDate.format(DATE_FORMAT),
                        dateFin: currentDate.format(DATE_FORMAT)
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

            it('should create a FactureGlobale', async () => {
                const returnedFromService = Object.assign(
                    {
                        id: 0,
                        insertDate: currentDate.format(DATE_FORMAT),
                        updateDate: currentDate.format(DATE_FORMAT),
                        dateEmission: currentDate.format(DATE_FORMAT),
                        dateReception: currentDate.format(DATE_FORMAT),
                        dateDebut: currentDate.format(DATE_FORMAT),
                        dateFin: currentDate.format(DATE_FORMAT)
                    },
                    elemDefault
                );
                const expected = Object.assign(
                    {
                        insertDate: currentDate,
                        updateDate: currentDate,
                        dateEmission: currentDate,
                        dateReception: currentDate,
                        dateDebut: currentDate,
                        dateFin: currentDate
                    },
                    returnedFromService
                );
                service
                    .create(new FactureGlobale(null))
                    .pipe(take(1))
                    .subscribe(resp => expect(resp).toMatchObject({ body: expected }));
                const req = httpMock.expectOne({ method: 'POST' });
                req.flush(JSON.stringify(returnedFromService));
            });

            it('should update a FactureGlobale', async () => {
                const returnedFromService = Object.assign(
                    {
                        code: 'BBBBBB',
                        numero: 'BBBBBB',
                        insertDate: currentDate.format(DATE_FORMAT),
                        updateDate: currentDate.format(DATE_FORMAT),
                        insertUserId: 1,
                        updateUserId: 1,
                        version: 1,
                        etat: 'BBBBBB',
                        dateEmission: currentDate.format(DATE_FORMAT),
                        dateReception: currentDate.format(DATE_FORMAT),
                        montant: 1,
                        dateDebut: currentDate.format(DATE_FORMAT),
                        dateFin: currentDate.format(DATE_FORMAT),
                        prestataireId: 1,
                        assureurId: 1
                    },
                    elemDefault
                );

                const expected = Object.assign(
                    {
                        insertDate: currentDate,
                        updateDate: currentDate,
                        dateEmission: currentDate,
                        dateReception: currentDate,
                        dateDebut: currentDate,
                        dateFin: currentDate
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

            it('should return a list of FactureGlobale', async () => {
                const returnedFromService = Object.assign(
                    {
                        code: 'BBBBBB',
                        numero: 'BBBBBB',
                        insertDate: currentDate.format(DATE_FORMAT),
                        updateDate: currentDate.format(DATE_FORMAT),
                        insertUserId: 1,
                        updateUserId: 1,
                        version: 1,
                        etat: 'BBBBBB',
                        dateEmission: currentDate.format(DATE_FORMAT),
                        dateReception: currentDate.format(DATE_FORMAT),
                        montant: 1,
                        dateDebut: currentDate.format(DATE_FORMAT),
                        dateFin: currentDate.format(DATE_FORMAT),
                        prestataireId: 1,
                        assureurId: 1
                    },
                    elemDefault
                );
                const expected = Object.assign(
                    {
                        insertDate: currentDate,
                        updateDate: currentDate,
                        dateEmission: currentDate,
                        dateReception: currentDate,
                        dateDebut: currentDate,
                        dateFin: currentDate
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

            it('should delete a FactureGlobale', async () => {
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
