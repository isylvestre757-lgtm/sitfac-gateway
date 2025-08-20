import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_URL } from 'app/app.constants';
import { createRequestOption } from 'app/shared';
import { IDetailOrdonnance } from 'app/shared/model/detail-ordonnance.model';

type EntityResponseType = HttpResponse<IDetailOrdonnance>;
type EntityArrayResponseType = HttpResponse<IDetailOrdonnance[]>;

@Injectable({ providedIn: 'root' })
export class DetailOrdonnanceService {
    public resourceUrl = SERVER_API_URL + 'api/detail-ordonnances';

    constructor(protected http: HttpClient) {}

    create(detailOrdonnance: IDetailOrdonnance): Observable<EntityResponseType> {
        return this.http.post<IDetailOrdonnance>(this.resourceUrl, detailOrdonnance, { observe: 'response' });
    }

    update(detailOrdonnance: IDetailOrdonnance): Observable<EntityResponseType> {
        return this.http.put<IDetailOrdonnance>(this.resourceUrl, detailOrdonnance, { observe: 'response' });
    }

    find(id: number): Observable<EntityResponseType> {
        return this.http.get<IDetailOrdonnance>(`${this.resourceUrl}/${id}`, { observe: 'response' });
    }

    query(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<IDetailOrdonnance[]>(this.resourceUrl, { params: options, observe: 'response' });
    }

    delete(id: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrl}/${id}`, { observe: 'response' });
    }
}
