import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_URL } from 'app/app.constants';
import { createRequestOption } from 'app/shared';
import { IDetailOrdonnanceMedic } from 'app/shared/model/detail-ordonnance-medic.model';

type EntityResponseType = HttpResponse<IDetailOrdonnanceMedic>;
type EntityArrayResponseType = HttpResponse<IDetailOrdonnanceMedic[]>;

@Injectable({ providedIn: 'root' })
export class DetailOrdonnanceMedicService {
    public resourceUrl = SERVER_API_URL + 'api/detail-ordonnance-medics';

    constructor(protected http: HttpClient) {}

    create(detailOrdonnanceMedic: IDetailOrdonnanceMedic): Observable<EntityResponseType> {
        return this.http.post<IDetailOrdonnanceMedic>(this.resourceUrl, detailOrdonnanceMedic, { observe: 'response' });
    }

    update(detailOrdonnanceMedic: IDetailOrdonnanceMedic): Observable<EntityResponseType> {
        return this.http.put<IDetailOrdonnanceMedic>(this.resourceUrl, detailOrdonnanceMedic, { observe: 'response' });
    }

    find(id: number): Observable<EntityResponseType> {
        return this.http.get<IDetailOrdonnanceMedic>(`${this.resourceUrl}/${id}`, { observe: 'response' });
    }

    query(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<IDetailOrdonnanceMedic[]>(this.resourceUrl, { params: options, observe: 'response' });
    }

    delete(id: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrl}/${id}`, { observe: 'response' });
    }
}
