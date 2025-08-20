import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import * as moment from 'moment';
import { DATE_FORMAT } from 'app/shared/constants/input.constants';
import { map } from 'rxjs/operators';

import { SERVER_API_URL, SERVER_API_SITFAC_URL } from 'app/app.constants';
import { createRequestOption } from 'app/shared';
import { IRendezVous } from 'app/shared/model/sitfac/rendez-vous.model';

import { LocalStorageService, SessionStorageService } from 'ngx-webstorage';
import { IResponse } from 'app/shared/model/response';

type EntityResponseType = HttpResponse<IRendezVous>;
type EntityResponseType2 = HttpResponse<IResponse>;
type EntityArrayResponseType = HttpResponse<IRendezVous[]>;

@Injectable({ providedIn: 'root' })
export class RendezVousService {
    public resourceUrl = SERVER_API_SITFAC_URL + 'api/rendez-vous';
    public resourceByStructureAndMotcles = SERVER_API_SITFAC_URL + 'api/rendez-vous/structure/mot-cles';
    public resourceUrlUpdateEtatRendezVous = SERVER_API_SITFAC_URL + 'api/rendez-vous/update-etat';
    private header: HttpHeaders;

    //constructor(protected http: HttpClient) {}
    constructor(private $localStorage: LocalStorageService, private $sessionStorage: SessionStorageService, protected http: HttpClient) {
        this.header = new HttpHeaders()
            .set('Authorization', 'Bearer ' + this.getToken())
            .set('Accept', 'application/json')
            .set('Content-Type', 'application/json');
    }
    getToken() {
        return this.$localStorage.retrieve('authenticationToken') || this.$sessionStorage.retrieve('authenticationToken');
    }

    create(rendezVous: IRendezVous): Observable<EntityResponseType> {
        const copy = this.convertDateFromClient(rendezVous);
        return this.http
            .post<IRendezVous>(this.resourceUrl, copy, { headers: this.header, observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    update(rendezVous: IRendezVous): Observable<EntityResponseType> {
        const copy = this.convertDateFromClient(rendezVous);
        return this.http
            .put<IRendezVous>(this.resourceUrl, copy, { headers: this.header, observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    updateEtatRendezVous(body: IRendezVous): Observable<EntityResponseType2> {
        return this.http.put<IResponse>(this.resourceUrlUpdateEtatRendezVous, body, { headers: this.header, observe: 'response' });
    }

    find(id: number): Observable<EntityResponseType> {
        return this.http
            .get<IRendezVous>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    query(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http
            .get<IRendezVous[]>(this.resourceUrl, { headers: this.header, params: options, observe: 'response' })
            .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
    }

    delete(id: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
    }

    queryByStructureAndMotcles(
        codeStructure: string,
        motCles: string,
        dateDebut: string,
        dateFin: string,
        req?: any
    ): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        if (dateDebut !== '') {
            dateDebut = dateDebut != null && moment(dateDebut).isValid() ? moment(dateDebut).format(DATE_FORMAT) : '';
        }
        if (dateFin !== '') {
            dateFin = dateFin != null && moment(dateFin).isValid() ? moment(dateFin).format(DATE_FORMAT) : '';
        }
        return this.http.get<IRendezVous[]>(
            `${
                this.resourceByStructureAndMotcles
            }?codeStructure=${codeStructure}&motCles=${motCles}&dateDebut=${dateDebut}&dateFin=${dateFin}`,
            {
                headers: this.header,
                params: options,
                observe: 'response'
            }
        );
    }
    protected convertDateFromClient(rendezVous: IRendezVous): IRendezVous {
        const copy: IRendezVous = Object.assign({}, rendezVous, {
            preferredDay:
                rendezVous.preferredDay != null && rendezVous.preferredDay.isValid() ? rendezVous.preferredDay.format(DATE_FORMAT) : null
        });
        return copy;
    }

    protected convertDateFromServer(res: EntityResponseType): EntityResponseType {
        if (res.body) {
            res.body.preferredDay = res.body.preferredDay != null ? moment(res.body.preferredDay) : null;
        }
        return res;
    }

    protected convertDateArrayFromServer(res: EntityArrayResponseType): EntityArrayResponseType {
        if (res.body) {
            res.body.forEach((rendezVous: IRendezVous) => {
                rendezVous.preferredDay = rendezVous.preferredDay != null ? moment(rendezVous.preferredDay) : null;
            });
        }
        return res;
    }
}
