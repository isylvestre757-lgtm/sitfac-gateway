/* tslint:disable max-line-length */
import { TestBed, getTestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { of } from 'rxjs';
import { take, map } from 'rxjs/operators';
import * as moment from 'moment';
import { DATE_FORMAT, DATE_TIME_FORMAT } from 'app/shared/constants/input.constants';
import { PrestataireSoinsService } from 'app/entities/sitfac/prestataire-soins/prestataire-soins.service';
import {
    IPrestataireSoins,
    PrestataireSoins,
    Sexe,
    TypePiece,
    EtatPrestataireSoins
} from 'app/shared/model/sitfac/prestataire-soins.model';

describe('Service Tests', () => {
    describe('PrestataireSoins Service', () => {
        let injector: TestBed;
        let service: PrestataireSoinsService;
        let httpMock: HttpTestingController;
        let elemDefault: IPrestataireSoins;
        let currentDate: moment.Moment;
        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [HttpClientTestingModule]
            });
            injector = getTestBed();
            service = injector.get(PrestataireSoinsService);
            httpMock = injector.get(HttpTestingController);
            currentDate = moment();

            elemDefault = new PrestataireSoins(
                0,
                'AAAAAAA',
                'AAAAAAA',
                Sexe.MASCULIN,
                'AAAAAAA',
                'AAAAAAA',
                currentDate,
                'AAAAAAA',
                TypePiece.CNI,
                'AAAAAAA',
                EtatPrestataireSoins.ACTIF,
                currentDate,
                0,
                currentDate,
                0,
                0,
                'AAAAAAA'
            );
        });

        describe('Service methods', async () => {
            it('should find an element', async () => {
                const returnedFromService = Object.assign(
                    {
                        dateNaissance: currentDate.format(DATE_FORMAT),
                        dateCreation: currentDate.format(DATE_TIME_FORMAT),
                        dateLastUpdate: currentDate.format(DATE_TIME_FORMAT)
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

            it('should create a PrestataireSoins', async () => {
                const returnedFromService = Object.assign(
                    {
                        id: 0,
                        dateNaissance: currentDate.format(DATE_FORMAT),
                        dateCreation: currentDate.format(DATE_TIME_FORMAT),
                        dateLastUpdate: currentDate.format(DATE_TIME_FORMAT)
                    },
                    elemDefault
                );
                const expected = Object.assign(
                    {
                        dateNaissance: currentDate,
                        dateCreation: currentDate,
                        dateLastUpdate: currentDate
                    },
                    returnedFromService
                );
                service
                    .create(new PrestataireSoins(null))
                    .pipe(take(1))
                    .subscribe(resp => expect(resp).toMatchObject({ body: expected }));
                const req = httpMock.expectOne({ method: 'POST' });
                req.flush(JSON.stringify(returnedFromService));
            });

            it('should update a PrestataireSoins', async () => {
                const returnedFromService = Object.assign(
                    {
                        nom: 'BBBBBB',
                        prenom: 'BBBBBB',
                        sexe: 'BBBBBB',
                        adresse: 'BBBBBB',
                        telephone: 'BBBBBB',
                        dateNaissance: currentDate.format(DATE_FORMAT),
                        email: 'BBBBBB',
                        typePiece: 'BBBBBB',
                        piece: 'BBBBBB',
                        etat: 'BBBBBB',
                        dateCreation: currentDate.format(DATE_TIME_FORMAT),
                        idUserInsert: 1,
                        dateLastUpdate: currentDate.format(DATE_TIME_FORMAT),
                        idLastUserUpdate: 1,
                        specialiteId: 1,
                        specialite: 'BBBBBB'
                    },
                    elemDefault
                );

                const expected = Object.assign(
                    {
                        dateNaissance: currentDate,
                        dateCreation: currentDate,
                        dateLastUpdate: currentDate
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

            it('should return a list of PrestataireSoins', async () => {
                const returnedFromService = Object.assign(
                    {
                        nom: 'BBBBBB',
                        prenom: 'BBBBBB',
                        sexe: 'BBBBBB',
                        adresse: 'BBBBBB',
                        telephone: 'BBBBBB',
                        dateNaissance: currentDate.format(DATE_FORMAT),
                        email: 'BBBBBB',
                        typePiece: 'BBBBBB',
                        piece: 'BBBBBB',
                        etat: 'BBBBBB',
                        dateCreation: currentDate.format(DATE_TIME_FORMAT),
                        idUserInsert: 1,
                        dateLastUpdate: currentDate.format(DATE_TIME_FORMAT),
                        idLastUserUpdate: 1,
                        specialiteId: 1,
                        specialite: 'BBBBBB'
                    },
                    elemDefault
                );
                const expected = Object.assign(
                    {
                        dateNaissance: currentDate,
                        dateCreation: currentDate,
                        dateLastUpdate: currentDate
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

            it('should delete a PrestataireSoins', async () => {
                const rxPromise = service.delete(1, 123).subscribe(resp => expect(resp.ok));

                const req = httpMock.expectOne({ method: 'DELETE' });
                req.flush({ status: 200 });
            });
        });

        afterEach(() => {
            httpMock.verify();
        });
    });
});
