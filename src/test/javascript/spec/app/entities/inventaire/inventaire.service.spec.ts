/* tslint:disable max-line-length */
import { TestBed, getTestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { of } from 'rxjs';
import { take, map } from 'rxjs/operators';
import * as moment from 'moment';
import { DATE_TIME_FORMAT } from 'app/shared/constants/input.constants';
import { InventaireService } from 'app/entities/inventaire/inventaire.service';
import { IInventaire, Inventaire } from 'app/shared/model/inventaire.model';

describe('Service Tests', () => {
    describe('Inventaire Service', () => {
        let injector: TestBed;
        let service: InventaireService;
        let httpMock: HttpTestingController;
        let elemDefault: IInventaire;
        let currentDate: moment.Moment;
        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [HttpClientTestingModule]
            });
            injector = getTestBed();
            service = injector.get(InventaireService);
            httpMock = injector.get(HttpTestingController);
            currentDate = moment();

            elemDefault = new Inventaire(0, 0, currentDate, 'AAAAAAA', 0, 'AAAAAAA', 'AAAAAAA');
        });

        describe('Service methods', async () => {
            it('should find an element', async () => {
                const returnedFromService = Object.assign(
                    {
                        dateEnregistrement: currentDate.format(DATE_TIME_FORMAT)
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

            it('should create a Inventaire', async () => {
                const returnedFromService = Object.assign(
                    {
                        id: 0,
                        dateEnregistrement: currentDate.format(DATE_TIME_FORMAT)
                    },
                    elemDefault
                );
                const expected = Object.assign(
                    {
                        dateEnregistrement: currentDate
                    },
                    returnedFromService
                );
                service
                    .create(new Inventaire(null))
                    .pipe(take(1))
                    .subscribe(resp => expect(resp).toMatchObject({ body: expected }));
                const req = httpMock.expectOne({ method: 'POST' });
                req.flush(JSON.stringify(returnedFromService));
            });

            it('should update a Inventaire', async () => {
                const returnedFromService = Object.assign(
                    {
                        prestataireId: 1,
                        dateEnregistrement: currentDate.format(DATE_TIME_FORMAT),
                        description: 'BBBBBB',
                        nombre: 1,
                        referenceDebut: 'BBBBBB',
                        referenceFin: 'BBBBBB'
                    },
                    elemDefault
                );

                const expected = Object.assign(
                    {
                        dateEnregistrement: currentDate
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

            it('should return a list of Inventaire', async () => {
                const returnedFromService = Object.assign(
                    {
                        prestataireId: 1,
                        dateEnregistrement: currentDate.format(DATE_TIME_FORMAT),
                        description: 'BBBBBB',
                        nombre: 1,
                        referenceDebut: 'BBBBBB',
                        referenceFin: 'BBBBBB'
                    },
                    elemDefault
                );
                const expected = Object.assign(
                    {
                        dateEnregistrement: currentDate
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

            it('should delete a Inventaire', async () => {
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
