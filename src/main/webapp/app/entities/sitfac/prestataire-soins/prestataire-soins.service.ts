import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import * as moment from 'moment';
import { DATE_FORMAT } from 'app/shared/constants/input.constants';
import { map } from 'rxjs/operators';

import { SERVER_API_SITFAC_URL, SERVER_API_URL } from 'app/app.constants';
import { createRequestOption } from 'app/shared';
import { IPrestataireSoins } from 'app/shared/model/sitfac/prestataire-soins.model';
import { LocalStorageService, SessionStorageService } from 'ngx-webstorage';

type EntityResponseType = HttpResponse<IPrestataireSoins>;
type EntityArrayResponseType = HttpResponse<IPrestataireSoins[]>;

@Injectable({ providedIn: 'root' })
export class PrestataireSoinsService {
    // public resourceUrl = SERVER_API_URL + 'sitfac/api/prestataire-soins';
    public resourceUrl = SERVER_API_SITFAC_URL + 'api/prestataire-soins';
    public resourceUrlRecherche = SERVER_API_SITFAC_URL + 'api/prestataire-soins/recherche';
    public resourceUrlStructure = SERVER_API_SITFAC_URL + 'api/prestataire-soins/structure';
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

    create(prestataireSoins: IPrestataireSoins): Observable<EntityResponseType> {
        const copy = this.convertDateFromClient(prestataireSoins);
        return this.http
            .post<IPrestataireSoins>(this.resourceUrl, copy, { headers: this.header, observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    update(prestataireSoins: IPrestataireSoins): Observable<EntityResponseType> {
        const copy = this.convertDateFromClient(prestataireSoins);
        return this.http
            .put<IPrestataireSoins>(this.resourceUrl, copy, { headers: this.header, observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    find(id: number): Observable<EntityResponseType> {
        return this.http
            .get<IPrestataireSoins>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    query(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http
            .get<IPrestataireSoins[]>(this.resourceUrlRecherche, { headers: this.header, params: options, observe: 'response' })
            .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
    }

    queryStructure(structureId: number): Observable<EntityArrayResponseType> {
        return this.http
            .get<IPrestataireSoins[]>(`${this.resourceUrlStructure}/${structureId}`, { headers: this.header, observe: 'response' })
            .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
    }

    delete(userId: number, id: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrl}/${userId}/${id}`, { headers: this.header, observe: 'response' });
    }

    protected convertDateFromClient(prestataireSoins: IPrestataireSoins): IPrestataireSoins {
        const copy: IPrestataireSoins = Object.assign({}, prestataireSoins, {
            dateNaissance:
                prestataireSoins.dateNaissance != null && prestataireSoins.dateNaissance.isValid()
                    ? prestataireSoins.dateNaissance.format(DATE_FORMAT)
                    : null,
            dateCreation:
                prestataireSoins.dateCreation != null && prestataireSoins.dateCreation.isValid()
                    ? prestataireSoins.dateCreation.toJSON()
                    : null,
            dateLastUpdate:
                prestataireSoins.dateLastUpdate != null && prestataireSoins.dateLastUpdate.isValid()
                    ? prestataireSoins.dateLastUpdate.toJSON()
                    : null
        });
        return copy;
    }

    protected convertDateFromServer(res: EntityResponseType): EntityResponseType {
        if (res.body) {
            res.body.dateNaissance = res.body.dateNaissance != null ? moment(res.body.dateNaissance) : null;
            res.body.dateCreation = res.body.dateCreation != null ? moment(res.body.dateCreation) : null;
            res.body.dateLastUpdate = res.body.dateLastUpdate != null ? moment(res.body.dateLastUpdate) : null;
        }
        return res;
    }

    protected convertDateArrayFromServer(res: EntityArrayResponseType): EntityArrayResponseType {
        if (res.body) {
            res.body.forEach((prestataireSoins: IPrestataireSoins) => {
                prestataireSoins.dateNaissance = prestataireSoins.dateNaissance != null ? moment(prestataireSoins.dateNaissance) : null;
                prestataireSoins.dateCreation = prestataireSoins.dateCreation != null ? moment(prestataireSoins.dateCreation) : null;
                prestataireSoins.dateLastUpdate = prestataireSoins.dateLastUpdate != null ? moment(prestataireSoins.dateLastUpdate) : null;
            });
        }
        return res;
    }
}
