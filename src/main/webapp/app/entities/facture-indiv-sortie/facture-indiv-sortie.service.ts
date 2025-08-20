import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_URL } from 'app/app.constants';
import { createRequestOption } from 'app/shared';
import { IFactureIndivSortie } from 'app/shared/model/facture-indiv-sortie.model';

type EntityResponseType = HttpResponse<IFactureIndivSortie>;
type EntityArrayResponseType = HttpResponse<IFactureIndivSortie[]>;

@Injectable({ providedIn: 'root' })
export class FactureIndivSortieService {
    public resourceUrl = SERVER_API_URL + 'api/facture-indiv-sorties';

    constructor(protected http: HttpClient) {}

    create(factureIndivSortie: IFactureIndivSortie): Observable<EntityResponseType> {
        return this.http.post<IFactureIndivSortie>(this.resourceUrl, factureIndivSortie, { observe: 'response' });
    }

    update(factureIndivSortie: IFactureIndivSortie): Observable<EntityResponseType> {
        return this.http.put<IFactureIndivSortie>(this.resourceUrl, factureIndivSortie, { observe: 'response' });
    }

    find(id: number): Observable<EntityResponseType> {
        return this.http.get<IFactureIndivSortie>(`${this.resourceUrl}/${id}`, { observe: 'response' });
    }

    query(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<IFactureIndivSortie[]>(this.resourceUrl, { params: options, observe: 'response' });
    }

    delete(id: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrl}/${id}`, { observe: 'response' });
    }
}
