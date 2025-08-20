import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_URL, SERVER_API_SITFAC_URL } from 'app/app.constants';
import { createRequestOption } from 'app/shared';
import { IPathologie } from 'app/shared/model/pathologie.model';
import { LocalStorageService, SessionStorageService } from 'ngx-webstorage';

type EntityResponseType = HttpResponse<IPathologie>;
type EntityArrayResponseType = HttpResponse<IPathologie[]>;

@Injectable({ providedIn: 'root' })
export class PathologieService {
    private header: HttpHeaders;
    public resourceUrl = SERVER_API_URL + 'api/pathologies';

    public resourceUrlPathologiesByLibelle = SERVER_API_SITFAC_URL + 'api/pathologies/libelle';

    constructor(private $localStorage: LocalStorageService, private $sessionStorage: SessionStorageService, protected http: HttpClient) {
        this.header = new HttpHeaders()
            .set('Authorization', 'Bearer ' + this.getToken())
            .set('Accept', 'application/json')
            .set('Content-Type', 'application/json');
    }
    getToken() {
        return this.$localStorage.retrieve('authenticationToken') || this.$sessionStorage.retrieve('authenticationToken');
    }

    create(pathologie: IPathologie): Observable<EntityResponseType> {
        return this.http.post<IPathologie>(this.resourceUrl, pathologie, { observe: 'response' });
    }

    update(pathologie: IPathologie): Observable<EntityResponseType> {
        return this.http.put<IPathologie>(this.resourceUrl, pathologie, { observe: 'response' });
    }

    find(id: number): Observable<EntityResponseType> {
        return this.http.get<IPathologie>(`${this.resourceUrl}/${id}`, { observe: 'response' });
    }

    query(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<IPathologie[]>(this.resourceUrl, { params: options, observe: 'response' });
    }

    delete(id: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrl}/${id}`, { observe: 'response' });
    }

    queryPathologiesByLibelle(libelle: string): Observable<EntityArrayResponseType> {
        return this.http.get<any[]>(`${this.resourceUrlPathologiesByLibelle}?libelle=${libelle}`, {
            headers: this.header,
            observe: 'response'
        });
    }
}
