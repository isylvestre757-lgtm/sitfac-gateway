import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import * as moment from 'moment';
import { DATE_FORMAT } from 'app/shared/constants/input.constants';
import { map } from 'rxjs/operators';

import { SERVER_API_URL, SERVER_API_ADMIN_URL } from 'app/app.constants';
import { createRequestOption } from 'app/shared';
import { ITarif } from 'app/shared/model/tarif.model';
import { AuthServerProvider } from 'app/core';

type EntityResponseType = HttpResponse<ITarif>;
type EntityArrayResponseType = HttpResponse<ITarif[]>;

@Injectable({ providedIn: 'root' })
export class TarifService {
    public resourceUrl = SERVER_API_ADMIN_URL + 'api/tarifs';
    public resourceUrlTarifPrestataire = SERVER_API_ADMIN_URL + 'api/tarifs/prestataire';
    public resourceUrlTarifTypePrestatire = SERVER_API_ADMIN_URL + 'api/tarifs/type-prestataire';
    private header: HttpHeaders;

    constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
        this.header = new HttpHeaders()
            .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
            .set('Accept', 'application/json')
            .set('Content-Type', 'application/json');
    }

    create(tarif: ITarif): Observable<EntityResponseType> {
        const copy = this.convertDateFromClient(tarif);
        return this.http
            .post<ITarif>(this.resourceUrl, copy, { headers: this.header, observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    update(tarif: ITarif): Observable<EntityResponseType> {
        const copy = this.convertDateFromClient(tarif);
        return this.http
            .put<ITarif>(this.resourceUrl, copy, { headers: this.header, observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    find(id: number): Observable<EntityResponseType> {
        return this.http
            .get<ITarif>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    query(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http
            .get<ITarif[]>(this.resourceUrl, { params: options, headers: this.header, observe: 'response' })
            .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
    }

    queryByPrestataire(prestataireId: number, req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http
            .get<ITarif[]>(`${this.resourceUrlTarifPrestataire}/${prestataireId}`, {
                params: options,
                headers: this.header,
                observe: 'response'
            })
            .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
    }

    queryByTypePrestataire(typePrestataireId: number, req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http
            .get<ITarif[]>(`${this.resourceUrlTarifTypePrestatire}/${typePrestataireId}`, {
                params: options,
                headers: this.header,
                observe: 'response'
            })
            .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
    }

    delete(id: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
    }

    protected convertDateFromClient(tarif: ITarif): ITarif {
        const copy: ITarif = Object.assign({}, tarif, {
            dateInsert: tarif.dateInsert != null && tarif.dateInsert.isValid() ? tarif.dateInsert.toJSON() : null,
            dateLasteUpdate: tarif.dateLasteUpdate != null && tarif.dateLasteUpdate.isValid() ? tarif.dateLasteUpdate.toJSON() : null
        });
        return copy;
    }

    protected convertDateFromServer(res: EntityResponseType): EntityResponseType {
        if (res.body) {
            res.body.dateInsert = res.body.dateInsert != null ? moment(res.body.dateInsert) : null;
            res.body.dateLasteUpdate = res.body.dateLasteUpdate != null ? moment(res.body.dateLasteUpdate) : null;
        }
        return res;
    }

    protected convertDateArrayFromServer(res: EntityArrayResponseType): EntityArrayResponseType {
        if (res.body) {
            res.body.forEach((tarif: ITarif) => {
                tarif.dateInsert = tarif.dateInsert != null ? moment(tarif.dateInsert) : null;
                tarif.dateLasteUpdate = tarif.dateLasteUpdate != null ? moment(tarif.dateLasteUpdate) : null;
            });
        }
        return res;
    }
}
