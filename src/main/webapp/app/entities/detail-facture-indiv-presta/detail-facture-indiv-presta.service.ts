import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_URL, SERVER_API_SITFAC_URL } from 'app/app.constants';
import { createRequestOption } from 'app/shared';
import { IDetailFactureIndivPresta } from 'app/shared/model/detail-facture-indiv-presta.model';
import { AuthServerProvider } from 'app/core';

type EntityResponseType = HttpResponse<IDetailFactureIndivPresta>;
type EntityArrayResponseType = HttpResponse<IDetailFactureIndivPresta[]>;

@Injectable({ providedIn: 'root' })
export class DetailFactureIndivPrestaService {
    public resourceUrl = SERVER_API_SITFAC_URL + 'api/detail-facture-indiv-prestas';
    public resourceSituationGlobaleUrl = SERVER_API_SITFAC_URL + 'api/detail-facture-indiv-prestas/situationGlobale';
    private header: HttpHeaders;

    constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
        this.header = new HttpHeaders()
            .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
            .set('Accept', 'application/json')
            .set('Content-Type', 'application/json');
    }

    create(detailFactureIndivPresta: IDetailFactureIndivPresta): Observable<EntityResponseType> {
        return this.http.post<IDetailFactureIndivPresta>(this.resourceUrl, detailFactureIndivPresta, { observe: 'response' });
    }

    update(detailFactureIndivPresta: IDetailFactureIndivPresta): Observable<EntityResponseType> {
        return this.http.put<IDetailFactureIndivPresta>(this.resourceUrl, detailFactureIndivPresta, { observe: 'response' });
    }

    find(id: number): Observable<EntityResponseType> {
        return this.http.get<IDetailFactureIndivPresta>(`${this.resourceUrl}/${id}`, { observe: 'response' });
    }

    query(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<IDetailFactureIndivPresta[]>(this.resourceUrl, { params: options, headers: this.header, observe: 'response' });
    }

    delete(id: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrl}/${id}`, { observe: 'response' });
    }

    getSituationGlobale(prestataireId, dateDebut, dateFin, req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);

        return this.http.get<IDetailFactureIndivPresta[]>(
            `${this.resourceSituationGlobaleUrl}?prestataireId=${prestataireId}&dateDebut=${dateDebut}&dateFin=${dateFin}`,
            {
                headers: this.header,
                params: options,
                observe: 'response'
            }
        );
    }
}
