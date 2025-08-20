/* tslint:disable max-line-length */
import { TestBed, getTestBed } from '@angular/core/testing';
import { HttpClientTestingModule, HttpTestingController } from '@angular/common/http/testing';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { of } from 'rxjs';
import { take, map } from 'rxjs/operators';
import { DetailFactureIndivPrestaService } from 'app/entities/detail-facture-indiv-presta/detail-facture-indiv-presta.service';
import { IDetailFactureIndivPresta, DetailFactureIndivPresta } from 'app/shared/model/detail-facture-indiv-presta.model';

describe('Service Tests', () => {
    describe('DetailFactureIndivPresta Service', () => {
        let injector: TestBed;
        let service: DetailFactureIndivPrestaService;
        let httpMock: HttpTestingController;
        let elemDefault: IDetailFactureIndivPresta;
        beforeEach(() => {
            TestBed.configureTestingModule({
                imports: [HttpClientTestingModule]
            });
            injector = getTestBed();
            service = injector.get(DetailFactureIndivPrestaService);
            httpMock = injector.get(HttpTestingController);

            elemDefault = new DetailFactureIndivPresta(0, 0, 0, 'AAAAAAA', 0, 0);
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

            it('should create a DetailFactureIndivPresta', async () => {
                const returnedFromService = Object.assign(
                    {
                        id: 0
                    },
                    elemDefault
                );
                const expected = Object.assign({}, returnedFromService);
                service
                    .create(new DetailFactureIndivPresta(null))
                    .pipe(take(1))
                    .subscribe(resp => expect(resp).toMatchObject({ body: expected }));
                const req = httpMock.expectOne({ method: 'POST' });
                req.flush(JSON.stringify(returnedFromService));
            });

            it('should update a DetailFactureIndivPresta', async () => {
                const returnedFromService = Object.assign(
                    {
                        montant: 1,
                        quantite: 1,
                        mesure: 'BBBBBB',
                        tauxCouverture: 1,
                        prestationId: 1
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

            it('should return a list of DetailFactureIndivPresta', async () => {
                const returnedFromService = Object.assign(
                    {
                        montant: 1,
                        quantite: 1,
                        mesure: 'BBBBBB',
                        tauxCouverture: 1,
                        prestationId: 1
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

            it('should delete a DetailFactureIndivPresta', async () => {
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
