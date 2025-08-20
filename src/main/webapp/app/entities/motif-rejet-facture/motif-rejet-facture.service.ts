import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_URL } from 'app/app.constants';
import { createRequestOption } from 'app/shared';
import { IMotifRejetFacture } from 'app/shared/model/motif-rejet-facture.model';

type EntityResponseType = HttpResponse<IMotifRejetFacture>;
type EntityArrayResponseType = HttpResponse<IMotifRejetFacture[]>;

@Injectable({ providedIn: 'root' })
export class MotifRejetFactureService {
    public resourceUrl = SERVER_API_URL + 'api/motif-rejet-factures';

    constructor(protected http: HttpClient) {}

    create(motifRejetFacture: IMotifRejetFacture): Observable<EntityResponseType> {
        return this.http.post<IMotifRejetFacture>(this.resourceUrl, motifRejetFacture, { observe: 'response' });
    }

    update(motifRejetFacture: IMotifRejetFacture): Observable<EntityResponseType> {
        return this.http.put<IMotifRejetFacture>(this.resourceUrl, motifRejetFacture, { observe: 'response' });
    }

    find(id: number): Observable<EntityResponseType> {
        return this.http.get<IMotifRejetFacture>(`${this.resourceUrl}/${id}`, { observe: 'response' });
    }

    query(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<IMotifRejetFacture[]>(this.resourceUrl, { params: options, observe: 'response' });
    }

    delete(id: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrl}/${id}`, { observe: 'response' });
    }
}
