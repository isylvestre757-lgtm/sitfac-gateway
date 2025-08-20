import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_ADMIN_URL, SERVER_API_SITFAC_URL } from 'app/app.constants';
import { createRequestOption } from 'app/shared';
import { AuthServerProvider } from 'app/core';
import { ITarifPrestaStructure } from 'app/shared/model/tarif-presta-structure.model';
import { IInfosTarifPrestaStructure } from 'app/shared/model/infos-prestation-structure.model';

type EntityResponseType = HttpResponse<ITarifPrestaStructure>;
type EntityArrayResponseType = HttpResponse<ITarifPrestaStructure[]>;
export type EntityArrayResponseTypePrestation = HttpResponse<IInfosTarifPrestaStructure[]>;

@Injectable({ providedIn: 'root' })
export class TarifPrestaStructureService {
    public resourceUrl = SERVER_API_SITFAC_URL + 'api/tarif-presta-structures';
    public resourceUrlAllPrestations = SERVER_API_ADMIN_URL + 'api/prestations/list';
    public resourceUrlPrestations = SERVER_API_ADMIN_URL + 'api/prestations';
    public resourceUrlTarifBystructureandPrestations = SERVER_API_SITFAC_URL + 'api/tarif-presta-structures/structure';
    private header: HttpHeaders;
    constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
        this.header = new HttpHeaders()
            .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
            .set('Accept', 'application/json')
            .set('Content-Type', 'application/json');
    }

    create(req?: any): Observable<EntityResponseType> {
        return this.http.post<ITarifPrestaStructure>(this.resourceUrl, req, {
            headers: this.header,
            observe: 'response'
        });
    }

    update(natureFacture: ITarifPrestaStructure): Observable<EntityResponseType> {
        return this.http.put<ITarifPrestaStructure>(this.resourceUrl, natureFacture, { observe: 'response' });
    }

    find(id: number): Observable<EntityResponseType> {
        return this.http.get<ITarifPrestaStructure>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
    }

    findTarifByPrestaandStructure(structureId: number, prestationId: number): Observable<EntityArrayResponseType> {
        return this.http.get<ITarifPrestaStructure[]>(`${this.resourceUrlTarifBystructureandPrestations}/${structureId}/${prestationId}`, {
            headers: this.header,
            observe: 'response'
        });
    }

    query(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<ITarifPrestaStructure[]>(this.resourceUrl, { params: options, observe: 'response' });
    }

    queryPrestations(req?: any): Observable<EntityArrayResponseTypePrestation> {
        const options = createRequestOption(req);
        return this.http.get<IInfosTarifPrestaStructure[]>(this.resourceUrlPrestations, {
            headers: this.header,
            params: options,
            observe: 'response'
        });
    }

    getMontantPrestaByStructure(structureId?: number): Observable<EntityArrayResponseType> {
        return this.http.get<ITarifPrestaStructure[]>(`${this.resourceUrl}/structure/${structureId}`, {
            headers: this.header,
            observe: 'response'
        });
    }

    queryAllPrestation(): Observable<EntityArrayResponseType> {
        return this.http.get<ITarifPrestaStructure[]>(this.resourceUrlAllPrestations, { headers: this.header, observe: 'response' });
    }

    queryAllPrestations(req?: any): Observable<EntityArrayResponseTypePrestation> {
        const options = createRequestOption(req);
        return this.http.get<[]>(this.resourceUrlAllPrestations, {
            headers: this.header,
            params: options,
            observe: 'response'
        });
    }

    delete(id: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrl}/${id}`, { observe: 'response' });
    }
}
