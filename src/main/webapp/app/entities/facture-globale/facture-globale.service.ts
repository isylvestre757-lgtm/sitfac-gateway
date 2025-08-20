import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import * as moment from 'moment';
import { DATE_FORMAT } from 'app/shared/constants/input.constants';
import { map } from 'rxjs/operators';

import { SERVER_API_ADMIN_URL, SERVER_API_SITFAC_URL } from 'app/app.constants';
import { createRequestOption } from 'app/shared';
import { IFactureGlobale } from 'app/shared/model/facture-globale.model';
import { LocalStorageService, SessionStorageService } from 'ngx-webstorage';
import { ISumFactureIndividuel } from 'app/shared/model/sum-facture-individuel.model';
import { IPyramideSanitaire } from 'app/shared/model/pyramide-sanitaire.model';
import { IDistrict } from 'app/shared/model/district.model';
import { IFactureIndividuel } from 'app/shared/model/facture-individuel.model';

type EntityResponseType = HttpResponse<IFactureGlobale>;
type EntityArrayResponseType = HttpResponse<IFactureGlobale[]>;

type EntityResponseTypeDistrict = HttpResponse<IDistrict>;
type EntityArrayResponseIndivType = HttpResponse<IFactureIndividuel[]>;

@Injectable({ providedIn: 'root' })
export class FactureGlobaleService {
    private header: HttpHeaders;
    public resourceUrlDistrict = SERVER_API_ADMIN_URL + 'api/districts/structure';
    public resourceUrl = SERVER_API_SITFAC_URL + 'api/facture-globales';
    public resourceUrlFactIndiv = SERVER_API_SITFAC_URL + 'api/facture-individuels/prepare-facture-globales';
    public resourceUrlSearch = SERVER_API_SITFAC_URL + 'api/facture-globales/search';
    public resourceUrlSearchfacture = SERVER_API_SITFAC_URL + 'api/facture-globales/search-facture-global';
    public resourceUrlSearchfactureByDistrictAndPrestataire =
        SERVER_API_SITFAC_URL + 'api/facture-globales/search-facture-global/district-prestataire';
    public resourceUrlPyramideSanitaireCode = SERVER_API_ADMIN_URL + 'api/pyramide-sanitaires/code';
    public resourceUrlFactureIndivsByFactureGlobale = SERVER_API_SITFAC_URL + 'api/facture-individuels/udam/facture-globale';

    constructor(private $localStorage: LocalStorageService, private $sessionStorage: SessionStorageService, protected http: HttpClient) {
        this.header = new HttpHeaders()
            .set('Authorization', 'Bearer ' + this.getToken())
            .set('Accept', 'application/json')
            .set('Content-Type', 'application/json');
    }
    getToken() {
        return this.$localStorage.retrieve('authenticationToken') || this.$sessionStorage.retrieve('authenticationToken');
    }

    getFactureIndivsByFactureGlobale(req?: any): Observable<EntityArrayResponseIndivType> {
        const options = createRequestOption(req);
        return this.http.get<IFactureIndividuel[]>(`${this.resourceUrlFactureIndivsByFactureGlobale}`, {
            headers: this.header,
            params: options,
            observe: 'response'
        });
    }

    findDistrict(structureId: number): Observable<EntityResponseTypeDistrict> {
        const p = new HttpParams().set('structureId', '' + structureId);
        console.log('p', p);
        return this.http.get<IDistrict>(this.resourceUrlDistrict, { params: p, headers: this.header, observe: 'response' });
    }

    queryPyramideSanitaireByCode(code: string): Observable<EntityResponseType> {
        // alert(code);
        const p = new HttpParams().set('code', '' + code);
        return this.http.get<IPyramideSanitaire>(`${this.resourceUrlPyramideSanitaireCode}`, {
            params: p,
            headers: this.header,
            observe: 'response'
        });
    }

    create(factureGlobale: IFactureGlobale): Observable<EntityResponseType> {
        console.log(' FACTURE GLOBALE -------------', factureGlobale);
        const copy = this.convertDateFromClient(factureGlobale);
        return this.http
            .post<IFactureGlobale>(this.resourceUrl, copy, { headers: this.header, observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    update(factureGlobale: IFactureGlobale): Observable<EntityResponseType> {
        const copy = this.convertDateFromClient(factureGlobale);
        return this.http
            .put<IFactureGlobale>(this.resourceUrl, copy, { headers: this.header, observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    find(id: number): Observable<EntityResponseType> {
        return this.http
            .get<IFactureGlobale>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    query(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http
            .get<IFactureGlobale[]>(this.resourceUrl + '/prestataire', { params: options, headers: this.header, observe: 'response' })
            .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
    }

    querySearch(structureId: number, dateDebut: string, dateFin: string, req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        if (dateDebut !== '') {
            dateDebut = dateDebut != null && moment(dateDebut).isValid() ? moment(dateDebut).format(DATE_FORMAT) : '';
        }
        if (dateFin !== '') {
            dateFin = dateFin != null && moment(dateFin).isValid() ? moment(dateFin).format(DATE_FORMAT) : '';
        }

        const p = new HttpParams()
            .set('structureId', '' + structureId)
            .set('dateDebut', dateDebut)
            .set('dateFin', dateFin)
            .set('req', options.toString());

        return this.http
            .get<IFactureGlobale[]>(this.resourceUrlSearch, { params: p, headers: this.header, observe: 'response' })
            .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
    }

    querySearchFacture(structureId: number, numero: string): Observable<EntityResponseType> {
        const p = new HttpParams().set('structureId', '' + structureId).set('numero', numero);
        return this.http
            .get<IFactureGlobale>(this.resourceUrlSearchfacture, { params: p, headers: this.header, observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    querySearchFactureByDistrictAndPrestataire(codeDistrict: string, prestataireId: number): Observable<EntityResponseType> {
        const p = new HttpParams().set('codeDistrict', '' + codeDistrict).set('prestataireId', '' + prestataireId);
        return this.http
            .get<IFactureGlobale>(this.resourceUrlSearchfactureByDistrictAndPrestataire, {
                params: p,
                headers: this.header,
                observe: 'response'
            })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    queryDistrict(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http
            .get<IFactureGlobale[]>(this.resourceUrl + '/district', { params: options, headers: this.header, observe: 'response' })
            .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
    }

    queryAllByCriteres(structureId: number, dateDebut: string, dateFin: string, numero: string): Observable<EntityArrayResponseType> {
        const p = new HttpParams()
            .set('structureId', '' + structureId)
            .set('dateDebut', dateDebut)
            .set('dateFin', dateFin)
            .set('numero', numero);
        return this.http
            .get<IFactureGlobale[]>(this.resourceUrl + '/prestataire/all/criteres', {
                params: p,
                headers: this.header,
                observe: 'response'
            })
            .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
    }

    delete(id: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
    }

    protected convertDateFromClient(factureGlobale: IFactureGlobale): IFactureGlobale {
        const copy: IFactureGlobale = Object.assign({}, factureGlobale, {
            dateDebut:
                factureGlobale.dateDebut != null && factureGlobale.dateDebut.isValid()
                    ? factureGlobale.dateDebut.format(DATE_FORMAT)
                    : null,
            dateFin: factureGlobale.dateFin != null && factureGlobale.dateFin.isValid() ? factureGlobale.dateFin.format(DATE_FORMAT) : null,
            insertDate:
                factureGlobale.insertDate != null && factureGlobale.insertDate.isValid() ? factureGlobale.insertDate.toJSON() : null,
            updateDate:
                factureGlobale.updateDate != null && factureGlobale.updateDate.isValid() ? factureGlobale.updateDate.toJSON() : null,
            dateEmission:
                factureGlobale.dateEmission != null && factureGlobale.dateEmission.isValid() ? factureGlobale.dateEmission.toJSON() : null,
            dateReception:
                factureGlobale.dateReception != null && factureGlobale.dateReception.isValid()
                    ? factureGlobale.dateReception.toJSON()
                    : null
        });
        return copy;
    }

    protected convertDateFromServer(res: EntityResponseType): EntityResponseType {
        if (res.body) {
            res.body.dateDebut = res.body.dateDebut != null ? moment(res.body.dateDebut) : null;
            res.body.dateFin = res.body.dateFin != null ? moment(res.body.dateFin) : null;
            res.body.insertDate = res.body.insertDate != null ? moment(res.body.insertDate) : null;
            res.body.updateDate = res.body.updateDate != null ? moment(res.body.updateDate) : null;
            res.body.dateEmission = res.body.dateEmission != null ? moment(res.body.dateEmission) : null;
            res.body.dateReception = res.body.dateReception != null ? moment(res.body.dateReception) : null;
        }
        return res;
    }

    protected convertDateArrayFromServer(res: EntityArrayResponseType): EntityArrayResponseType {
        if (res.body) {
            res.body.forEach((factureGlobale: IFactureGlobale) => {
                factureGlobale.dateDebut = factureGlobale.dateDebut != null ? moment(factureGlobale.dateDebut) : null;
                factureGlobale.dateFin = factureGlobale.dateFin != null ? moment(factureGlobale.dateFin) : null;
                factureGlobale.insertDate = factureGlobale.insertDate != null ? moment(factureGlobale.insertDate) : null;
                factureGlobale.updateDate = factureGlobale.updateDate != null ? moment(factureGlobale.updateDate) : null;
                factureGlobale.dateEmission = factureGlobale.dateEmission != null ? moment(factureGlobale.dateEmission) : null;
                factureGlobale.dateReception = factureGlobale.dateReception != null ? moment(factureGlobale.dateReception) : null;
            });
        }
        return res;
    }

    prepareFactureGlobale(
        structureId: number,
        fromDate: string,
        toDate: string,
        typeFacture: string,
        etat: string
    ): Observable<HttpResponse<ISumFactureIndividuel[]>> {
        return this.http.get<ISumFactureIndividuel[]>(
            `${
                this.resourceUrlFactIndiv
            }/?structureId=${structureId}&fromDate=${fromDate}&toDate=${toDate}&typeFacture=${typeFacture}&etat=${etat}`,
            { headers: this.header, observe: 'response' }
        );
    }
}
