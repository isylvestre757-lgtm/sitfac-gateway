import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import * as moment from 'moment';
import { DATE_FORMAT } from 'app/shared/constants/input.constants';
import { map } from 'rxjs/operators';

import { SERVER_API_URL, SERVER_API_STOCK_URL } from 'app/app.constants';
import { createRequestOption } from 'app/shared';
import { IStock } from 'app/shared/model/stock.model';
import { AuthServerProvider } from 'app/core';

type EntityResponseType = HttpResponse<IStock>;
type EntityArrayResponseType = HttpResponse<IStock[]>;

@Injectable({ providedIn: 'root' })
export class StockService {
    // public resourceUrl = SERVER_API_URL + 'api/stocks';
    public resourceStockUrl = SERVER_API_STOCK_URL + 'api/stocks';
    public resourceStockByProduitByStructureUrl = SERVER_API_STOCK_URL + 'api/stocks/stockProduit';
    public resourceStockUrlByStructure = SERVER_API_STOCK_URL + 'api/stocks/structure';

    private header: HttpHeaders;

    constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
        this.header = new HttpHeaders()
            .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
            .set('Accept', 'application/json')
            .set('Content-Type', 'application/json');
    }

    create(stock: IStock): Observable<EntityResponseType> {
        const copy = this.convertDateFromClient(stock);
        return this.http
            .post<IStock>(this.resourceStockUrl, copy, { headers: this.header, observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    update(stock: IStock): Observable<EntityResponseType> {
        const copy = this.convertDateFromClient(stock);
        return this.http
            .put<IStock>(this.resourceStockUrl, copy, { headers: this.header, observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    find(id: number): Observable<EntityResponseType> {
        return this.http
            .get<IStock>(`${this.resourceStockUrl}/${id}`, { headers: this.header, observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    query(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http
            .get<IStock[]>(this.resourceStockUrl, { params: options, headers: this.header, observe: 'response' })
            .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
    }

    queryStockByStructure(structureId: number, req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        let p = new HttpParams().set('structureId', '' + structureId);
        return this.http
            .get<IStock[]>(this.resourceStockUrlByStructure, { params: p, headers: this.header, observe: 'response' })
            .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
    }

    delete(id: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceStockUrl}/${id}`, { headers: this.header, observe: 'response' });
    }

    findStockByStructureByProduit(structureId: number, produitId: number): Observable<EntityResponseType> {
        let p = new HttpParams().set('structureId', '' + structureId).set('produitId', '' + produitId);

        return this.http
            .get<IStock>(this.resourceStockByProduitByStructureUrl, { params: p, headers: this.header, observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    protected convertDateFromClient(stock: IStock): IStock {
        const copy: IStock = Object.assign({}, stock, {
            dateDerniereModif:
                stock.dateDerniereModif != null && stock.dateDerniereModif.isValid() ? stock.dateDerniereModif.format(DATE_FORMAT) : null,
            dateEnregistrement:
                stock.dateEnregistrement != null && stock.dateEnregistrement.isValid() ? stock.dateEnregistrement.format(DATE_FORMAT) : null
        });
        return copy;
    }

    protected convertDateFromServer(res: EntityResponseType): EntityResponseType {
        if (res.body) {
            res.body.dateDerniereModif = res.body.dateDerniereModif != null ? moment(res.body.dateDerniereModif) : null;
            res.body.dateEnregistrement = res.body.dateEnregistrement != null ? moment(res.body.dateEnregistrement) : null;
        }
        return res;
    }

    protected convertDateArrayFromServer(res: EntityArrayResponseType): EntityArrayResponseType {
        if (res.body) {
            res.body.forEach((stock: IStock) => {
                stock.dateDerniereModif = stock.dateDerniereModif != null ? moment(stock.dateDerniereModif) : null;
                stock.dateEnregistrement = stock.dateEnregistrement != null ? moment(stock.dateEnregistrement) : null;
            });
        }
        return res;
    }
}
