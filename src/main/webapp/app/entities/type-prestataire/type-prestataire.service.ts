import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_URL, SERVER_API_ADMIN_URL } from 'app/app.constants';
import { createRequestOption } from 'app/shared';
import { ITypePrestataire } from 'app/shared/model/type-prestataire.model';
import { AuthServerProvider } from 'app/core';

type EntityResponseType = HttpResponse<ITypePrestataire>;
type EntityArrayResponseType = HttpResponse<ITypePrestataire[]>;

@Injectable({ providedIn: 'root' })
export class TypePrestataireService {
    public resourceUrl = SERVER_API_ADMIN_URL + 'api/type-prestataires';
    private header: HttpHeaders;

    constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
        this.header = new HttpHeaders()
            .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
            .set('Accept', 'application/json')
            .set('Content-Type', 'application/json');
    }

    create(typePrestataire: ITypePrestataire): Observable<EntityResponseType> {
        return this.http.post<ITypePrestataire>(this.resourceUrl, typePrestataire, { headers: this.header, observe: 'response' });
    }

    update(typePrestataire: ITypePrestataire): Observable<EntityResponseType> {
        return this.http.put<ITypePrestataire>(this.resourceUrl, typePrestataire, { headers: this.header, observe: 'response' });
    }

    find(id: number): Observable<EntityResponseType> {
        return this.http.get<ITypePrestataire>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
    }

    query(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<ITypePrestataire[]>(this.resourceUrl, { params: options, headers: this.header, observe: 'response' });
    }

    delete(id: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
    }
}
