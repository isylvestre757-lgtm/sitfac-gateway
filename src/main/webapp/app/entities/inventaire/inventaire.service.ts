import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import * as moment from 'moment';
import { DATE_FORMAT } from 'app/shared/constants/input.constants';
import { map } from 'rxjs/operators';

import { SERVER_API_URL, SERVER_API_STOCK_URL, SERVER_API_ADMIN_URL } from 'app/app.constants';
import { createRequestOption } from 'app/shared';
import { IInventaire } from 'app/shared/model/inventaire.model';
import { AuthServerProvider } from 'app/core';
import { IPrestataire } from 'app/shared/model/prestataire.model';

type EntityResponseType = HttpResponse<IInventaire>;
type EntityArrayResponseType = HttpResponse<IInventaire[]>;
type EntityPrestataireResponseType = HttpResponse<IPrestataire>;

@Injectable({ providedIn: 'root' })
export class InventaireService {
    public resourceUrl = SERVER_API_STOCK_URL + 'api/inventaires';
    public resourceInvPrestataireUrl = SERVER_API_STOCK_URL + 'api/inventaires/prestataire';
    public resourceUrlPrestataire = SERVER_API_ADMIN_URL + 'api/prestataires';

    private header: HttpHeaders;

    constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
        this.header = new HttpHeaders()
            .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
            .set('Accept', 'application/json')
            .set('Content-Type', 'application/json');
    }

    create(inventaire: IInventaire): Observable<EntityResponseType> {
        const copy = this.convertDateFromClient(inventaire);
        return this.http
            .post<IInventaire>(this.resourceUrl, copy, { headers: this.header, observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    update(inventaire: IInventaire): Observable<EntityResponseType> {
        const copy = this.convertDateFromClient(inventaire);
        return this.http
            .put<IInventaire>(this.resourceUrl, copy, { headers: this.header, observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    find(id: number): Observable<EntityResponseType> {
        return this.http
            .get<IInventaire>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    query(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http
            .get<IInventaire[]>(this.resourceUrl, { params: options, headers: this.header, observe: 'response' })
            .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
    }

    queryPrestataire(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http
            .get<IInventaire[]>(this.resourceUrl, { params: options, headers: this.header, observe: 'response' })
            .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
    }

    delete(id: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
    }

    getPrestataireByStructure(structureId: number): Observable<EntityPrestataireResponseType> {
        return this.http.get<IPrestataire>(`${this.resourceUrlPrestataire}/structure/${structureId}`, {
            headers: this.header,
            observe: 'response'
        });
    }

    protected convertDateFromClient(inventaire: IInventaire): IInventaire {
        const copy: IInventaire = Object.assign({}, inventaire, {
            dateEnregistrement:
                inventaire.dateEnregistrement != null && inventaire.dateEnregistrement.isValid()
                    ? inventaire.dateEnregistrement.toJSON()
                    : null
        });
        return copy;
    }

    protected convertDateFromServer(res: EntityResponseType): EntityResponseType {
        if (res.body) {
            res.body.dateEnregistrement = res.body.dateEnregistrement != null ? moment(res.body.dateEnregistrement) : null;
        }
        return res;
    }

    protected convertDateArrayFromServer(res: EntityArrayResponseType): EntityArrayResponseType {
        if (res.body) {
            res.body.forEach((inventaire: IInventaire) => {
                inventaire.dateEnregistrement = inventaire.dateEnregistrement != null ? moment(inventaire.dateEnregistrement) : null;
            });
        }
        return res;
    }
}
