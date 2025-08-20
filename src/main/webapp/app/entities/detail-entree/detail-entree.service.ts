import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_STOCK_URL } from 'app/app.constants';
import { createRequestOption } from 'app/shared';
import { IDetailEntree } from 'app/shared/model/detail-entree.model';
import { AuthServerProvider } from 'app/core';

type EntityResponseType = HttpResponse<IDetailEntree>;
type EntityArrayResponseType = HttpResponse<IDetailEntree[]>;

@Injectable({ providedIn: 'root' })
export class DetailEntreeService {
    public resourceUrl = SERVER_API_STOCK_URL + 'api/detail-entrees';
    private header: HttpHeaders;

    constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
        this.header = new HttpHeaders()
            .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
            .set('Accept', 'application/json')
            .set('Content-Type', 'application/json');
    }

    create(detailEntree: IDetailEntree): Observable<EntityResponseType> {
        return this.http.post<IDetailEntree>(this.resourceUrl, detailEntree, { headers: this.header, observe: 'response' });
    }

    update(detailEntree: IDetailEntree): Observable<EntityResponseType> {
        return this.http.put<IDetailEntree>(this.resourceUrl, detailEntree, { headers: this.header, observe: 'response' });
    }

    find(id: number): Observable<EntityResponseType> {
        return this.http.get<IDetailEntree>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
    }

    query(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<IDetailEntree[]>(this.resourceUrl, { params: options, headers: this.header, observe: 'response' });
    }

    delete(id: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
    }
}
