import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_URL, SERVER_API_SITFAC_URL } from 'app/app.constants';
import { createRequestOption } from 'app/shared';
import { IDetailFactureGlobal } from 'app/shared/model/detail-facture-global.model';
import { IFactureGlobaleFactureIndivs } from 'app/shared/model/facture-globale-individuelles.model';
import { LocalStorageService, SessionStorageService } from 'ngx-webstorage';
import { IFactureGlobale } from 'app/shared/model/facture-globale.model';

type EntityResponseType = HttpResponse<IDetailFactureGlobal>;
type EntityArrayResponseType = HttpResponse<IDetailFactureGlobal[]>;

@Injectable({ providedIn: 'root' })
export class DetailFactureGlobalService {
    private header: HttpHeaders;
    public resourceUrl = SERVER_API_SITFAC_URL + 'api/detail-facture-globals';

    constructor(private $localStorage: LocalStorageService, private $sessionStorage: SessionStorageService, protected http: HttpClient) {
        this.header = new HttpHeaders()
            .set('Authorization', 'Bearer ' + this.getToken())
            .set('Accept', 'application/json')
            .set('Content-Type', 'application/json');
    }
    getToken() {
        return this.$localStorage.retrieve('authenticationToken') || this.$sessionStorage.retrieve('authenticationToken');
    }

    create(detailFactureGlobal: IDetailFactureGlobal): Observable<EntityResponseType> {
        return this.http.post<IDetailFactureGlobal>(this.resourceUrl, detailFactureGlobal, { observe: 'response' });
    }

    update(detailFactureGlobal: IDetailFactureGlobal): Observable<EntityResponseType> {
        return this.http.put<IDetailFactureGlobal>(this.resourceUrl, detailFactureGlobal, { observe: 'response' });
    }

    find(id: number): Observable<EntityResponseType> {
        return this.http.get<IDetailFactureGlobal>(`${this.resourceUrl}/${id}`, { observe: 'response' });
    }

    query(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<IDetailFactureGlobal[]>(this.resourceUrl, { params: options, observe: 'response' });
    }

    delete(id: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrl}/${id}`, { observe: 'response' });
    }

    createDetailFactureGlobale(factureGlobales: IFactureGlobale): Observable<EntityResponseType> {
        return this.http.post<IDetailFactureGlobal>(this.resourceUrl + '/facture-indivs', factureGlobales, {
            headers: this.header,
            observe: 'response'
        });
    }
}
