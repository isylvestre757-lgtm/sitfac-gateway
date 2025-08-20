import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_URL, SERVER_API_STOCK_URL } from 'app/app.constants';
import { createRequestOption } from 'app/shared';
import { IProduit } from 'app/shared/model/produit.model';
import { AuthServerProvider } from 'app/core';

type EntityResponseType = HttpResponse<IProduit>;
type EntityArrayResponseType = HttpResponse<IProduit[]>;

@Injectable({ providedIn: 'root' })
export class ProduitService {
    // public resourceUrl = SERVER_API_URL + 'api/produits';
    public resourceStockUrl = SERVER_API_STOCK_URL + 'api/produits';
    private header: HttpHeaders;

    constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
        this.header = new HttpHeaders()
            .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
            .set('Accept', 'application/json')
            .set('Content-Type', 'application/json');
    }

    create(produit: IProduit): Observable<EntityResponseType> {
        return this.http.post<IProduit>(this.resourceStockUrl, produit, { observe: 'response' });
    }

    update(produit: IProduit): Observable<EntityResponseType> {
        return this.http.put<IProduit>(this.resourceStockUrl, produit, { observe: 'response' });
    }

    find(id: number): Observable<EntityResponseType> {
        return this.http.get<IProduit>(`${this.resourceStockUrl}/${id}`, { observe: 'response' });
    }

    query(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<IProduit[]>(this.resourceStockUrl, { params: options, headers: this.header, observe: 'response' });
    }

    delete(id: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceStockUrl}/${id}`, { observe: 'response' });
    }
}
