import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_URL } from 'app/app.constants';
import { createRequestOption } from 'app/shared';
import { INatureFacture } from 'app/shared/model/nature-facture.model';

type EntityResponseType = HttpResponse<INatureFacture>;
type EntityArrayResponseType = HttpResponse<INatureFacture[]>;

@Injectable({ providedIn: 'root' })
export class NatureFactureService {
    public resourceUrl = SERVER_API_URL + 'api/nature-factures';

    constructor(protected http: HttpClient) {}

    create(natureFacture: INatureFacture): Observable<EntityResponseType> {
        return this.http.post<INatureFacture>(this.resourceUrl, natureFacture, { observe: 'response' });
    }

    update(natureFacture: INatureFacture): Observable<EntityResponseType> {
        return this.http.put<INatureFacture>(this.resourceUrl, natureFacture, { observe: 'response' });
    }

    find(id: number): Observable<EntityResponseType> {
        return this.http.get<INatureFacture>(`${this.resourceUrl}/${id}`, { observe: 'response' });
    }

    query(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<INatureFacture[]>(this.resourceUrl, { params: options, observe: 'response' });
    }

    delete(id: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrl}/${id}`, { observe: 'response' });
    }
}
