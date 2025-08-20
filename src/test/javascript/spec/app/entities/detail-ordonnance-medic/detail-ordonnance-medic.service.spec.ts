/* tslint:disable max-line-length */
import { TestBed, getTestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { of } from 'rxjs';
import { take, map } from 'rxjs/operators';
import { DetailOrdonnanceMedicService } from 'app/entities/detail-ordonnance-medic/detail-ordonnance-medic.service';
import { IDetailOrdonnanceMedic, DetailOrdonnanceMedic } from 'app/shared/model/detail-ordonnance-medic.model';

describe('Service Tests', () => {
    describe('DetailOrdonnanceMedic Service', () => {
        let injector: TestBed;
        let service: DetailOrdonnanceMedicService;
        let httpMock: HttpTestingController;
        let elemDefault: IDetailOrdonnanceMedic;
        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [HttpClientTestingModule]
            });
            injector = getTestBed();
            service = injector.get(DetailOrdonnanceMedicService);
            httpMock = injector.get(HttpTestingController);

            elemDefault = new DetailOrdonnanceMedic(0, 0, null, 0, 0);
        });

        describe('Service methods', async () => {
            it('should find an element', async () => {
                const returnedFromService = Object.assign({}, elemDefault);
                service
                    .find(123)
                    .pipe(take(1))
                    .subscribe(resp => expect(resp).toMatchObject({ body: elemDefault }));

                const req = httpMock.expectOne({ method: 'GET' });
                req.flush(JSON.stringify(returnedFromService));
            });

            it('should create a DetailOrdonnanceMedic', async () => {
                const returnedFromService = Object.assign(
                    {
                        id: 0
                    },
                    elemDefault
                );
                const expected = Object.assign({}, returnedFromService);
                service
                    .create(new DetailOrdonnanceMedic(null))
                    .pipe(take(1))
                    .subscribe(resp => expect(resp).toMatchObject({ body: expected }));
                const req = httpMock.expectOne({ method: 'POST' });
                req.flush(JSON.stringify(returnedFromService));
            });

            it('should update a DetailOrdonnanceMedic', async () => {
                const returnedFromService = Object.assign(
                    {
                        medicamentConventionId: 1,
                        montant: 1,
                        quantitePrescrite: 1,
                        quantiteFournie: 1
                    },
                    elemDefault
                );

                const expected = Object.assign({}, returnedFromService);
                service
                    .update(expected)
                    .pipe(take(1))
                    .subscribe(resp => expect(resp).toMatchObject({ body: expected }));
                const req = httpMock.expectOne({ method: 'PUT' });
                req.flush(JSON.stringify(returnedFromService));
            });

            it('should return a list of DetailOrdonnanceMedic', async () => {
                const returnedFromService = Object.assign(
                    {
                        medicamentConventionId: 1,
                        montant: 1,
                        quantitePrescrite: 1,
                        quantiteFournie: 1
                    },
                    elemDefault
                );
                const expected = Object.assign({}, returnedFromService);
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

            it('should delete a DetailOrdonnanceMedic', async () => {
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
