import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_URL } from 'app/app.constants';
import { createRequestOption } from 'app/shared';
import { IPrestationProduit } from 'app/shared/model/prestation-produit.model';

type EntityResponseType = HttpResponse<IPrestationProduit>;
type EntityArrayResponseType = HttpResponse<IPrestationProduit[]>;

@Injectable({ providedIn: 'root' })
export class PrestationProduitService {
    public resourceUrl = SERVER_API_URL + 'api/prestation-produits';

    constructor(protected http: HttpClient) {}

    create(prestationProduit: IPrestationProduit): Observable<EntityResponseType> {
        return this.http.post<IPrestationProduit>(this.resourceUrl, prestationProduit, { observe: 'response' });
    }

    update(prestationProduit: IPrestationProduit): Observable<EntityResponseType> {
        return this.http.put<IPrestationProduit>(this.resourceUrl, prestationProduit, { observe: 'response' });
    }

    find(id: number): Observable<EntityResponseType> {
        return this.http.get<IPrestationProduit>(`${this.resourceUrl}/${id}`, { observe: 'response' });
    }

    query(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<IPrestationProduit[]>(this.resourceUrl, { params: options, observe: 'response' });
    }

    delete(id: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrl}/${id}`, { observe: 'response' });
    }
}
