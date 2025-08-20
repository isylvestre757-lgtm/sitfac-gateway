import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_URL } from 'app/app.constants';
import { createRequestOption } from 'app/shared';
import { IEpisodeMaladie } from 'app/shared/model/episode-maladie.model';

type EntityResponseType = HttpResponse<IEpisodeMaladie>;
type EntityArrayResponseType = HttpResponse<IEpisodeMaladie[]>;

@Injectable({ providedIn: 'root' })
export class EpisodeMaladieService {
    public resourceUrl = SERVER_API_URL + 'api/episode-maladies';

    constructor(protected http: HttpClient) {}

    create(episodeMaladie: IEpisodeMaladie): Observable<EntityResponseType> {
        return this.http.post<IEpisodeMaladie>(this.resourceUrl, episodeMaladie, { observe: 'response' });
    }

    update(episodeMaladie: IEpisodeMaladie): Observable<EntityResponseType> {
        return this.http.put<IEpisodeMaladie>(this.resourceUrl, episodeMaladie, { observe: 'response' });
    }

    find(id: number): Observable<EntityResponseType> {
        return this.http.get<IEpisodeMaladie>(`${this.resourceUrl}/${id}`, { observe: 'response' });
    }

    query(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<IEpisodeMaladie[]>(this.resourceUrl, { params: options, observe: 'response' });
    }

    delete(id: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrl}/${id}`, { observe: 'response' });
    }
}
