import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_URL } from 'app/app.constants';
import { createRequestOption } from 'app/shared';
import { IFactureindividuellePathologie } from 'app/shared/model/factureindividuelle-pathologie.model';

type EntityResponseType = HttpResponse<IFactureindividuellePathologie>;
type EntityArrayResponseType = HttpResponse<IFactureindividuellePathologie[]>;

@Injectable({ providedIn: 'root' })
export class FactureindividuellePathologieService {
    public resourceUrl = SERVER_API_URL + 'api/factureindividuelle-pathologies';

    constructor(protected http: HttpClient) {}

    create(factureindividuellePathologie: IFactureindividuellePathologie): Observable<EntityResponseType> {
        return this.http.post<IFactureindividuellePathologie>(this.resourceUrl, factureindividuellePathologie, { observe: 'response' });
    }

    update(factureindividuellePathologie: IFactureindividuellePathologie): Observable<EntityResponseType> {
        return this.http.put<IFactureindividuellePathologie>(this.resourceUrl, factureindividuellePathologie, { observe: 'response' });
    }

    find(id: number): Observable<EntityResponseType> {
        return this.http.get<IFactureindividuellePathologie>(`${this.resourceUrl}/${id}`, { observe: 'response' });
    }

    query(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<IFactureindividuellePathologie[]>(this.resourceUrl, { params: options, observe: 'response' });
    }

    delete(id: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrl}/${id}`, { observe: 'response' });
    }
}
