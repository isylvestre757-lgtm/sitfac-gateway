import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_URL, SERVER_API_ADMIN_URL, SERVER_API_SITFAC_URL } from 'app/app.constants';
import { createRequestOption } from 'app/shared';
import { IPrestation } from 'app/shared/model/prestation.model';
import { AuthServerProvider } from 'app/core';

type EntityResponseType = HttpResponse<IPrestation>;
type EntityArrayResponseType = HttpResponse<IPrestation[]>;

@Injectable({ providedIn: 'root' })
export class PrestationService {
    public resourceUrl = SERVER_API_ADMIN_URL + 'api/prestations';
    public resourceUrlpresta = SERVER_API_ADMIN_URL + 'api/prestations/list';
    public resourceUrlprestaStructure = SERVER_API_SITFAC_URL + 'api/tarif-presta-structure/structure';
    public resourceUrlPrestationsByLibelle = SERVER_API_ADMIN_URL + 'api/prestations/libelle';
    private header: HttpHeaders;

    constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
        this.header = new HttpHeaders()
            .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
            .set('Accept', 'application/json')
            .set('Content-Type', 'application/json');
    }

    create(prestation: IPrestation): Observable<EntityResponseType> {
        return this.http.post<IPrestation>(this.resourceUrl, prestation, { headers: this.header, observe: 'response' });
    }

    update(prestation: IPrestation): Observable<EntityResponseType> {
        return this.http.put<IPrestation>(this.resourceUrl, prestation, { headers: this.header, observe: 'response' });
    }

    find(id: number): Observable<EntityResponseType> {
        return this.http.get<IPrestation>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
    }

    query(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<IPrestation[]>(this.resourceUrl, { params: options, headers: this.header, observe: 'response' });
    }

    queryTarifPrestaStructureByStructure(structureId: number): Observable<EntityArrayResponseType> {
        return this.http.get<IPrestation[]>(`${this.resourceUrlprestaStructure}/${structureId}`, {
            headers: this.header,
            observe: 'response'
        });
    }

    queryPrestations(): Observable<EntityArrayResponseType> {
        return this.http.get<IPrestation[]>(`${this.resourceUrlpresta}`, {
            headers: this.header,
            observe: 'response'
        });
    }

    delete(id: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
    }

    queryPrestationsByLibelle(libelle: string): Observable<EntityArrayResponseType> {
        return this.http.get<any[]>(`${this.resourceUrlPrestationsByLibelle}?libelle=${libelle}`, {
            headers: this.header,
            observe: 'response'
        });
    }
}
