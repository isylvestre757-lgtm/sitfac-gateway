/* tslint:disable max-line-length */
import { TestBed, getTestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { of } from 'rxjs';
import { take, map } from 'rxjs/operators';
import * as moment from 'moment';
import { DATE_FORMAT } from 'app/shared/constants/input.constants';
import { EnrolUserService } from 'app/entities/enrol-user/enrol-user.service';
import { IEnrolUser, EnrolUser } from 'app/shared/model/enrol-user.model';

describe('Service Tests', () => {
    describe('EnrolUser Service', () => {
        let injector: TestBed;
        let service: EnrolUserService;
        let httpMock: HttpTestingController;
        let elemDefault: IEnrolUser;
        let currentDate: moment.Moment;
        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [HttpClientTestingModule]
            });
            injector = getTestBed();
            service = injector.get(EnrolUserService);
            httpMock = injector.get(HttpTestingController);
            currentDate = moment();

            elemDefault = new EnrolUser(
                0,
                'AAAAAAA',
                currentDate,
                0,
                0,
                'AAAAAAA',
                'AAAAAAA',
                'AAAAAAA',
                'AAAAAAA',
                'AAAAAAA',
                'AAAAAAA',
                'AAAAAAA',
                'AAAAAAA'
            );
        });

        describe('Service methods', async () => {
            it('should find an element', async () => {
                const returnedFromService = Object.assign(
                    {
                        dateEnrolement: currentDate.format(DATE_FORMAT)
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

            it('should create a EnrolUser', async () => {
                const returnedFromService = Object.assign(
                    {
                        id: 0,
                        dateEnrolement: currentDate.format(DATE_FORMAT)
                    },
                    elemDefault
                );
                const expected = Object.assign(
                    {
                        dateEnrolement: currentDate
                    },
                    returnedFromService
                );
                service
                    .create(new EnrolUser(null))
                    .pipe(take(1))
                    .subscribe(resp => expect(resp).toMatchObject({ body: expected }));
                const req = httpMock.expectOne({ method: 'POST' });
                req.flush(JSON.stringify(returnedFromService));
            });

            it('should update a EnrolUser', async () => {
                const returnedFromService = Object.assign(
                    {
                        numeroEnrolement: 'BBBBBB',
                        dateEnrolement: currentDate.format(DATE_FORMAT),
                        userEnrolementId: 1,
                        structureId: 1,
                        numeroLecteurCarte: 'BBBBBB',
                        numeroLecteurEmpreinte: 'BBBBBB',
                        modeLecture: 'BBBBBB',
                        modeIdentification: 'BBBBBB',
                        typePiece: 'BBBBBB',
                        numeroPiece: 'BBBBBB',
                        dataObject: 'BBBBBB',
                        etat: 'BBBBBB'
                    },
                    elemDefault
                );

                const expected = Object.assign(
                    {
                        dateEnrolement: currentDate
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

            it('should return a list of EnrolUser', async () => {
                const returnedFromService = Object.assign(
                    {
                        numeroEnrolement: 'BBBBBB',
                        dateEnrolement: currentDate.format(DATE_FORMAT),
                        userEnrolementId: 1,
                        structureId: 1,
                        numeroLecteurCarte: 'BBBBBB',
                        numeroLecteurEmpreinte: 'BBBBBB',
                        modeLecture: 'BBBBBB',
                        modeIdentification: 'BBBBBB',
                        typePiece: 'BBBBBB',
                        numeroPiece: 'BBBBBB',
                        dataObject: 'BBBBBB',
                        etat: 'BBBBBB'
                    },
                    elemDefault
                );
                const expected = Object.assign(
                    {
                        dateEnrolement: currentDate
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

            it('should delete a EnrolUser', async () => {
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
