import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import * as moment from 'moment';
import { DATE_FORMAT } from 'app/shared/constants/input.constants';
import { map } from 'rxjs/operators';

import { SERVER_API_URL, SERVER_API_STOCK_URL } from 'app/app.constants';
import { createRequestOption } from 'app/shared';
import { IEntree } from 'app/shared/model/entree.model';
import { AuthServerProvider } from 'app/core';
import { IDetailEntree } from 'app/shared/model/detail-entree.model';

type EntityResponseType = HttpResponse<IEntree>;
type EntityArrayResponseType = HttpResponse<IEntree[]>;

@Injectable({ providedIn: 'root' })
export class EntreeService {
    // public resourceUrl = SERVER_API_URL + 'api/entrees';
    public resourceStockUrl = SERVER_API_STOCK_URL + 'api/entrees';
    public resourceStockUrlEntreeStructure = SERVER_API_STOCK_URL + 'api/entrees/structure';
    public resourceUrlDetailEntree = SERVER_API_STOCK_URL + 'api/detail-entrees/entree';
    private header: HttpHeaders;

    constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
        this.header = new HttpHeaders()
            .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
            .set('Accept', 'application/json')
            .set('Content-Type', 'application/json');
    }

    create(entree: IEntree): Observable<EntityResponseType> {
        const copy = this.convertDateFromClient(entree);
        return this.http
            .post<IEntree>(this.resourceStockUrl, copy, { headers: this.header, observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    update(entree: IEntree): Observable<EntityResponseType> {
        const copy = this.convertDateFromClient(entree);
        return this.http
            .put<IEntree>(this.resourceStockUrl, copy, { headers: this.header, observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    find(id: number): Observable<EntityResponseType> {
        return this.http
            .get<IEntree>(`${this.resourceStockUrl}/${id}`, { headers: this.header, observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    query(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http
            .get<IEntree[]>(this.resourceStockUrl, { params: options, headers: this.header, observe: 'response' })
            .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
    }

    queryEntreeByStructure(structureId: number, req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        let p = new HttpParams().set('structureId', '' + structureId);
        return this.http
            .get<IEntree[]>(this.resourceStockUrlEntreeStructure, { params: p, headers: this.header, observe: 'response' })
            .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
    }

    delete(id: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceStockUrl}/${id}`, { headers: this.header, observe: 'response' });
    }

    protected convertDateFromClient(entree: IEntree): IEntree {
        const copy: IEntree = Object.assign({}, entree, {
            dateEntree: entree.dateEntree != null && entree.dateEntree.isValid() ? entree.dateEntree.format(DATE_FORMAT) : null,
            dateBLivraison: entree.dateBLivraison != null && entree.dateBLivraison.isValid() ? entree.dateBLivraison.toJSON() : null
        });
        return copy;
    }

    protected convertDateFromServer(res: EntityResponseType): EntityResponseType {
        if (res.body) {
            res.body.dateEntree = res.body.dateEntree != null ? moment(res.body.dateEntree) : null;
        }
        return res;
    }

    protected convertDateArrayFromServer(res: EntityArrayResponseType): EntityArrayResponseType {
        if (res.body) {
            res.body.forEach((entree: IEntree) => {
                entree.dateEntree = entree.dateEntree != null ? moment(entree.dateEntree) : null;
            });
        }
        return res;
    }
}
