import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import * as moment from 'moment';
import { DATE_FORMAT } from 'app/shared/constants/input.constants';
import { map } from 'rxjs/operators';

import { SERVER_API_STOCK_URL } from 'app/app.constants';
import { createRequestOption } from 'app/shared';
import { ISortie } from 'app/shared/model/sortie.model';
import { AuthServerProvider } from 'app/core';
import { IDetailEntree } from 'app/shared/model/detail-entree.model';
import { ISortieDetailEntree } from 'app/shared/model/sortie-detail-entree.model';
import { Moment } from 'moment';

type EntityResponseType = HttpResponse<ISortie>;
type EntityArrayResponseType = HttpResponse<ISortie[]>;

@Injectable({ providedIn: 'root' })
export class SortieService {
    public resourceUrl = SERVER_API_STOCK_URL + 'api/sorties';
    public resourceSortieUrlByStructure = SERVER_API_STOCK_URL + 'api/sorties/structure';
    public resourceUrlDetailEntree = SERVER_API_STOCK_URL + 'api/entrees/detailentrees';
    public resourceUrlSortieDetailEntree = SERVER_API_STOCK_URL + 'api/sorties/produitIdentifiable';
    public resourceSearchSortieUrlByStructure = SERVER_API_STOCK_URL + 'api/sorties/structure/search';

    private header: HttpHeaders;

    constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
        this.header = new HttpHeaders()
            .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
            .set('Accept', 'application/json')
            .set('Content-Type', 'application/json');
    }

    create(sortie: ISortie): Observable<EntityResponseType> {
        const copy = this.convertDateFromClient(sortie);
        return this.http
            .post<ISortie>(this.resourceUrl, copy, { headers: this.header, observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    createSortieDetailEntree(sortieDetailEntree: ISortieDetailEntree): Observable<EntityResponseType> {
        // const copy = this.convertDateFromClient(sortie);
        return this.http
            .post<ISortie>(this.resourceUrlSortieDetailEntree, sortieDetailEntree, { headers: this.header, observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    update(sortie: ISortie): Observable<EntityResponseType> {
        const copy = this.convertDateFromClient(sortie);
        return this.http
            .put<ISortie>(this.resourceUrl, copy, { headers: this.header, observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    find(id: number): Observable<EntityResponseType> {
        return this.http
            .get<ISortie>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    query(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http
            .get<ISortie[]>(this.resourceUrl, { params: options, headers: this.header, observe: 'response' })
            .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
    }

    querySortieByStructure(structureId: number, req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        let p = new HttpParams().set('structureId', '' + structureId);
        return this.http
            .get<ISortie[]>(this.resourceSortieUrlByStructure, { params: p, headers: this.header, observe: 'response' })
            .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
    }

    querySearchSortieByStructure(
        structureId: number,
        motCle: any,
        dateDebut: Moment,
        dateFin: Moment,
        req?: any
    ): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        let p = new HttpParams()
            .set('structureId', '' + structureId)
            .set('motCle', '' + motCle)
            .set('dateDebut', '' + dateDebut)
            .set('dateFin', '' + dateFin);
        return this.http
            .get<ISortie[]>(this.resourceSearchSortieUrlByStructure, { params: p, headers: this.header, observe: 'response' })
            .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
    }

    delete(id: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
    }

    protected convertDateFromClient(sortie: ISortie): ISortie {
        const copy: ISortie = Object.assign({}, sortie, {
            dateSortie: sortie.dateSortie != null && sortie.dateSortie.isValid() ? sortie.dateSortie.format(DATE_FORMAT) : null
        });
        return copy;
    }

    queryDetailEntreeByProduit(produitId: number, structureId: number, quantite: number, req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        let p = new HttpParams()
            .set('produitId', '' + produitId)
            .set('structureId', '' + structureId)
            .set('quantite', '' + quantite)
            .set('req', options.toString());

        return this.http.get<IDetailEntree[]>(this.resourceUrlDetailEntree, { params: p, headers: this.header, observe: 'response' });
    }

    protected convertDateFromServer(res: EntityResponseType): EntityResponseType {
        if (res.body) {
            res.body.dateSortie = res.body.dateSortie != null ? moment(res.body.dateSortie) : null;
        }
        return res;
    }

    protected convertDateArrayFromServer(res: EntityArrayResponseType): EntityArrayResponseType {
        if (res.body) {
            res.body.forEach((sortie: ISortie) => {
                sortie.dateSortie = sortie.dateSortie != null ? moment(sortie.dateSortie) : null;
            });
        }
        return res;
    }
}
