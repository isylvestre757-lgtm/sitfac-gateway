import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import * as moment from 'moment';
import { DATE_FORMAT } from 'app/shared/constants/input.constants';
import { map } from 'rxjs/operators';

import { SERVER_API_SITFAC_URL, SERVER_API_URL } from 'app/app.constants';
import { createRequestOption } from 'app/shared';
import { IServices } from 'app/shared/model/sitfac/services.model';
import { LocalStorageService, SessionStorageService } from 'ngx-webstorage';

type EntityResponseType = HttpResponse<IServices>;
type EntityArrayResponseType = HttpResponse<IServices[]>;

@Injectable({ providedIn: 'root' })
export class ServicesService {
    // public resourceUrl = SERVER_API_URL + 'sitfac/api/services';
    public resourceUrl = SERVER_API_SITFAC_URL + 'api/services';
    public resourceUrlRecherche = SERVER_API_SITFAC_URL + 'api/services/recherche';
    public resourceUrlStructure = SERVER_API_SITFAC_URL + 'api/services/structure';
    private header: HttpHeaders;

    constructor(private $localStorage: LocalStorageService, private $sessionStorage: SessionStorageService, protected http: HttpClient) {
        this.header = new HttpHeaders()
            .set('Authorization', 'Bearer ' + this.getToken())
            .set('Accept', 'application/json')
            .set('Content-Type', 'application/json');
    }

    getToken() {
        return this.$localStorage.retrieve('authenticationToken') || this.$sessionStorage.retrieve('authenticationToken');
    }

    create(services: IServices): Observable<EntityResponseType> {
        const copy = this.convertDateFromClient(services);
        return this.http
            .post<IServices>(this.resourceUrl, copy, { headers: this.header, observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    update(services: IServices): Observable<EntityResponseType> {
        const copy = this.convertDateFromClient(services);
        return this.http
            .put<IServices>(this.resourceUrl, copy, { headers: this.header, observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    find(id: number): Observable<EntityResponseType> {
        return this.http
            .get<IServices>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    query(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http
            .get<IServices[]>(this.resourceUrlRecherche, { headers: this.header, params: options, observe: 'response' })
            .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
    }

    queryStructure(structureId: number): Observable<EntityArrayResponseType> {
        return this.http
            .get<IServices[]>(`${this.resourceUrlStructure}/${structureId}`, { headers: this.header, observe: 'response' })
            .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
    }

    delete(userId: number, id: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrl}/${userId}/${id}`, { headers: this.header, observe: 'response' });
    }

    protected convertDateFromClient(services: IServices): IServices {
        const copy: IServices = Object.assign({}, services, {
            date_creation: services.date_creation != null && services.date_creation.isValid() ? services.date_creation.toJSON() : null,
            date_last_update:
                services.date_last_update != null && services.date_last_update.isValid() ? services.date_last_update.toJSON() : null
        });
        return copy;
    }

    protected convertDateFromServer(res: EntityResponseType): EntityResponseType {
        if (res.body) {
            res.body.date_creation = res.body.date_creation != null ? moment(res.body.date_creation) : null;
            res.body.date_last_update = res.body.date_last_update != null ? moment(res.body.date_last_update) : null;
        }
        return res;
    }

    protected convertDateArrayFromServer(res: EntityArrayResponseType): EntityArrayResponseType {
        if (res.body) {
            res.body.forEach((services: IServices) => {
                services.date_creation = services.date_creation != null ? moment(services.date_creation) : null;
                services.date_last_update = services.date_last_update != null ? moment(services.date_last_update) : null;
            });
        }
        return res;
    }
}
