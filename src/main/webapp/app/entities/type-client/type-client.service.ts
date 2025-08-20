import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_URL } from 'app/app.constants';
import { createRequestOption } from 'app/shared';
import { ITypeClient } from 'app/shared/model/type-client.model';

type EntityResponseType = HttpResponse<ITypeClient>;
type EntityArrayResponseType = HttpResponse<ITypeClient[]>;

@Injectable({ providedIn: 'root' })
export class TypeClientService {
    public resourceUrl = SERVER_API_URL + 'api/type-clients';

    constructor(protected http: HttpClient) {}

    create(typeClient: ITypeClient): Observable<EntityResponseType> {
        return this.http.post<ITypeClient>(this.resourceUrl, typeClient, { observe: 'response' });
    }

    update(typeClient: ITypeClient): Observable<EntityResponseType> {
        return this.http.put<ITypeClient>(this.resourceUrl, typeClient, { observe: 'response' });
    }

    find(id: number): Observable<EntityResponseType> {
        return this.http.get<ITypeClient>(`${this.resourceUrl}/${id}`, { observe: 'response' });
    }

    query(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<ITypeClient[]>(this.resourceUrl, { params: options, observe: 'response' });
    }

    delete(id: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrl}/${id}`, { observe: 'response' });
    }
}
