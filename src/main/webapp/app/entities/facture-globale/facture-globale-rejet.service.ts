import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';
import { SERVER_API_SITFAC_URL } from 'app/app.constants';
import { LocalStorageService, SessionStorageService } from 'ngx-webstorage';
import { IFactureGlobaleRejet } from 'app/shared/model/facture-globale-rejet.model';
import { map } from 'rxjs/operators';
import * as moment from 'moment';
import { DATE_FORMAT } from 'app/shared/constants/input.constants';
import { createRequestOption } from 'app/shared';
import { IFactureIndividuel } from 'app/shared/model/facture-individuel.model';

type EntityResponseType = HttpResponse<IFactureGlobaleRejet>;
type EntityArrayResponseType = HttpResponse<IFactureGlobaleRejet[]>;

@Injectable({
    providedIn: 'root'
})
export class FactureGlobaleRejetService {
    private header: HttpHeaders;
    public resourceUrl = SERVER_API_SITFAC_URL + 'api/facture-globale-rejets';
    public resourceUrlFactureGlobale = SERVER_API_SITFAC_URL + 'api/facture-globale-rejets/factureGlobale';
    public resourceUrlFactureIndividuelle = SERVER_API_SITFAC_URL + 'api/facture-individuels/facture-globaleUdam';

    constructor(
        private localStorageService: LocalStorageService,
        private sessionStorageService: SessionStorageService,
        protected http: HttpClient
    ) {
        this.header = new HttpHeaders()
            .set('Authorization', 'Bearer ' + this.getToken())
            .set('Accept', 'application/json')
            .set('Content-Type', 'application/json');
    }

    getToken() {
        return this.localStorageService.retrieve('authenticationToken') || this.sessionStorageService.retrieve('authenticationToken');
    }

    create(factureGlobaleRejet: IFactureGlobaleRejet): Observable<EntityResponseType> {
        const copy = this.convertDateFromClient(factureGlobaleRejet);
        return this.http
            .post<IFactureGlobaleRejet>(this.resourceUrl, copy, { headers: this.header, observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    update(factureGlobaleRejet: IFactureGlobaleRejet): Observable<EntityResponseType> {
        const copy = this.convertDateFromClient(factureGlobaleRejet);
        return this.http
            .put<IFactureGlobaleRejet>(this.resourceUrl, copy, { headers: this.header, observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    find(id: number): Observable<EntityResponseType> {
        return this.http
            .get<IFactureGlobaleRejet>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    findByFactureGlobale(id: number): Observable<EntityResponseType> {
        return this.http
            .get<IFactureGlobaleRejet>(`${this.resourceUrlFactureGlobale}/${id}`, { headers: this.header, observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    listFacturesIndividuellesByFactureGlobale(factureGlobaleId: number): Observable<EntityArrayResponseType> {
        console.log(`${this.resourceUrlFactureIndividuelle}?factureGlobaleId=${factureGlobaleId}&page=0&size=10`);

        return this.http.get<IFactureIndividuel[]>(
            `${this.resourceUrlFactureIndividuelle}?factureGlobaleId=${factureGlobaleId}&page=0&size=10`,
            {
                headers: this.header,
                observe: 'response'
            }
        );
    }

    findFactureIndividuelleById(id: number): Observable<EntityResponseType> {
        return this.http
            .get<IFactureIndividuel>(`${this.resourceUrlFactureIndividuelle}/facture-individuels/infos/${id}`, {
                headers: this.header,
                observe: 'response'
            })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    query(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http
            .get<IFactureGlobaleRejet[]>(this.resourceUrl, { params: options, headers: this.header, observe: 'response' })
            .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
    }

    delete(id: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
    }

    protected convertDateFromClient(factureGlobaleRejet: IFactureGlobaleRejet): IFactureGlobaleRejet {
        const copy: IFactureGlobaleRejet = Object.assign({}, factureGlobaleRejet, {
            dateRejet:
                factureGlobaleRejet.dateRejet != null && factureGlobaleRejet.dateRejet.isValid()
                    ? factureGlobaleRejet.dateRejet.format(DATE_FORMAT)
                    : null
        });
        return copy;
    }

    protected convertDateFromServer(res: EntityResponseType): EntityResponseType {
        if (res.body) {
            res.body.dateRejet = res.body.dateRejet != null ? moment(res.body.dateRejet) : null;
        }
        return res;
    }

    protected convertDateArrayFromServer(res: EntityArrayResponseType): EntityArrayResponseType {
        if (res.body) {
            res.body.forEach((factureGlobaleRejet: IFactureGlobaleRejet) => {
                factureGlobaleRejet.dateRejet = factureGlobaleRejet.dateRejet != null ? moment(factureGlobaleRejet.dateRejet) : null;
            });
        }
        return res;
    }
}
