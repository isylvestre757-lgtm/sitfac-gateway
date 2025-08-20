import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse } from '@angular/common/http';
import { Observable } from 'rxjs';
import * as moment from 'moment';
import { DATE_FORMAT } from 'app/shared/constants/input.constants';
import { map } from 'rxjs/operators';

import { SERVER_API_URL } from 'app/app.constants';
import { createRequestOption } from 'app/shared';
import { IFactureIndividuelRejet } from 'app/shared/model/facture-individuel-rejet.model';

type EntityResponseType = HttpResponse<IFactureIndividuelRejet>;
type EntityArrayResponseType = HttpResponse<IFactureIndividuelRejet[]>;

@Injectable({ providedIn: 'root' })
export class FactureIndividuelRejetService {
    public resourceUrl = SERVER_API_URL + 'api/facture-individuel-rejets';

    constructor(protected http: HttpClient) {}

    create(factureIndividuelRejet: IFactureIndividuelRejet): Observable<EntityResponseType> {
        const copy = this.convertDateFromClient(factureIndividuelRejet);
        return this.http
            .post<IFactureIndividuelRejet>(this.resourceUrl, copy, { observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    update(factureIndividuelRejet: IFactureIndividuelRejet): Observable<EntityResponseType> {
        const copy = this.convertDateFromClient(factureIndividuelRejet);
        return this.http
            .put<IFactureIndividuelRejet>(this.resourceUrl, copy, { observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    find(id: number): Observable<EntityResponseType> {
        return this.http
            .get<IFactureIndividuelRejet>(`${this.resourceUrl}/${id}`, { observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    query(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http
            .get<IFactureIndividuelRejet[]>(this.resourceUrl, { params: options, observe: 'response' })
            .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
    }

    delete(id: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrl}/${id}`, { observe: 'response' });
    }

    protected convertDateFromClient(factureIndividuelRejet: IFactureIndividuelRejet): IFactureIndividuelRejet {
        const copy: IFactureIndividuelRejet = Object.assign({}, factureIndividuelRejet, {
            dateRejet:
                factureIndividuelRejet.dateRejet != null && factureIndividuelRejet.dateRejet.isValid()
                    ? factureIndividuelRejet.dateRejet.format(DATE_FORMAT)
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
            res.body.forEach((factureIndividuelRejet: IFactureIndividuelRejet) => {
                factureIndividuelRejet.dateRejet =
                    factureIndividuelRejet.dateRejet != null ? moment(factureIndividuelRejet.dateRejet) : null;
            });
        }
        return res;
    }
}
