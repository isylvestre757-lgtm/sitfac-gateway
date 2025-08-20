import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import * as moment from 'moment';
import { DATE_FORMAT } from 'app/shared/constants/input.constants';
import { map } from 'rxjs/operators';

import { SERVER_API_ADMIN_URL, SERVER_API_GESTAM_URL, SERVER_API_GESTUDAM_URL } from 'app/app.constants';
import { createRequestOption } from 'app/shared';
import { AuthServerProvider } from 'app/core';
import { ITypeStructure } from 'app/shared/model/type-structure.model';
import { IStructure } from 'app/shared/model/structure.model';
import { IServiceOffert } from 'app/shared/model/service-offert.model';
// import { IPaquetSoinsServiceOffert } from 'app/shared/model/paquet-soins-service-offert.model';
import { IConventionPretty } from 'app/shared/model/convention-pretty.model';

type EntityResponseType = HttpResponse<IConventionPretty>;
type EntityArrayResponseType = HttpResponse<IConventionPretty[]>;

@Injectable({ providedIn: 'root' })
export class ConventionUdamService {
    public resourceUrl = SERVER_API_GESTUDAM_URL + 'api/conventions';

    public resourceUrlUdam = SERVER_API_GESTUDAM_URL + 'api/conventions';
    // public resourceUrlTypeStructure = SERVER_API_ADMIN_URL + 'api/type-structures';
    public resourceUrlStructure = SERVER_API_ADMIN_URL + 'api/structures';
    public resourceIdStructure = SERVER_API_ADMIN_URL + 'api/structure/user';
    public resourceUrlServices = SERVER_API_ADMIN_URL + 'api/service-offerts';
    public resourceUrlPaquetServicesAuthorized =
        SERVER_API_GESTUDAM_URL + 'api/paquet-soins-service-offerts/type-structure-convention/authorized';
    public resourceUrlCreateWithService = SERVER_API_GESTUDAM_URL + 'api/conventions/services';
    public resourceUrlUpdateWithService = SERVER_API_GESTUDAM_URL + 'api/conventions/services/update';
    public resourceUrlStructureCategorie = SERVER_API_ADMIN_URL + 'api/structures/categorie';
    public resourceUrlTypeStructureCategorie = SERVER_API_ADMIN_URL + 'api/type-structures/categorie';
    public resourceUrlTypeStructure = SERVER_API_ADMIN_URL + 'api/structure-type-structures';
    public resourceUrlTypeStructureByStructure = SERVER_API_ADMIN_URL + 'api/structure-type-structures/structure';

    public resourceUrlServiceByConvention = SERVER_API_GESTUDAM_URL + 'api/service-conventions/service-offerts';

    public resourcePrestataireConventionAssureur = SERVER_API_GESTUDAM_URL + 'api/conventions/prestataire/assureurs-all';

    private header: HttpHeaders;

    constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
        this.header = new HttpHeaders()
            .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
            .set('Accept', 'application/json')
            .set('Content-Type', 'application/json');
    }

    create(convention: IConventionPretty): Observable<EntityResponseType> {
        const copy = this.convertDateFromClient(convention);
        return this.http
            .post<IConventionPretty>(this.resourceUrl, copy, { headers: this.header, observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    update(convention: IConventionPretty): Observable<EntityResponseType> {
        const copy = this.convertDateFromClient(convention);
        return this.http
            .put<IConventionPretty>(this.resourceUrl, copy, { headers: this.header, observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    createWithService(convention: IConventionPretty): Observable<EntityResponseType> {
        const copy = this.convertDateFromClient(convention);
        return this.http
            .post<IConventionPretty>(this.resourceUrl + '/service', copy, { headers: this.header, observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    updateWithService(convention: IConventionPretty): Observable<EntityResponseType> {
        const copy = this.convertDateFromClient(convention);
        return this.http
            .put<IConventionPretty>(this.resourceUrl + '/service', copy, { headers: this.header, observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    find(id: number): Observable<EntityResponseType> {
        return this.http
            .get<IConventionPretty>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    query(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http
            .get<IConventionPretty[]>(this.resourceUrl, { params: options, headers: this.header, observe: 'response' })
            .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
    }

    delete(id: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' });
    }

    queryTypeStructure(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<ITypeStructure[]>(this.resourceUrlTypeStructure, {
            params: options,
            headers: this.header,
            observe: 'response'
        });
    }

    queryStructure(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<IStructure[]>(this.resourceUrlStructure, { params: options, headers: this.header, observe: 'response' });
    }

    queryServices(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<IServiceOffert[]>(this.resourceUrlServices, { headers: this.header, params: options, observe: 'response' });
    }

    /* queryPaquetServicesAuthorized(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<IPaquetSoinsServiceOffert[]>(this.resourceUrlPaquetServicesAuthorized, {
            headers: this.header,
            params: options,
            observe: 'response'
        });
    } */

    queryTypeStructureCategorie(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<ITypeStructure[]>(this.resourceUrlTypeStructureCategorie, {
            params: options,
            headers: this.header,
            observe: 'response'
        });
    }

    queryStructureCategorie(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<IStructure[]>(this.resourceUrlStructureCategorie, {
            params: options,
            headers: this.header,
            observe: 'response'
        });
    }

    queryServiceOffertsByConvention(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<IServiceOffert[]>(this.resourceUrlServiceByConvention, {
            params: options,
            headers: this.header,
            observe: 'response'
        });
    }

    protected convertDateFromClient(convention: IConventionPretty): IConventionPretty {
        const copy: IConventionPretty = Object.assign({}, convention, {
            //  dateCreation:
            //      convention.dateCreation != null && convention.dateCreation.isValid() ? convention.dateCreation.format(DATE_FORMAT) : null,
            dateDebutPeriode:
                convention.dateDebutPeriode != null && convention.dateDebutPeriode.isValid()
                    ? convention.dateDebutPeriode.format(DATE_FORMAT)
                    : null,
            dateFinPeriode:
                convention.dateFinPeriode != null && convention.dateFinPeriode.isValid()
                    ? convention.dateFinPeriode.format(DATE_FORMAT)
                    : null
        });
        return copy;
    }

    protected convertDateFromServer(res: EntityResponseType): EntityResponseType {
        if (res.body) {
            //res.body.dateCreation = res.body.dateCreation != null ? moment(res.body.dateCreation) : null;
            res.body.dateDebutPeriode = res.body.dateDebutPeriode != null ? moment(res.body.dateDebutPeriode) : null;
            res.body.dateFinPeriode = res.body.dateFinPeriode != null ? moment(res.body.dateFinPeriode) : null;
        }
        return res;
    }

    protected convertDateArrayFromServer(res: EntityArrayResponseType): EntityArrayResponseType {
        if (res.body) {
            res.body.forEach((convention: IConventionPretty) => {
                //   convention.dateCreation = convention.dateCreation != null ? moment(convention.dateCreation) : null;
                convention.dateDebutPeriode = convention.dateDebutPeriode != null ? moment(convention.dateDebutPeriode) : null;
                convention.dateFinPeriode = convention.dateFinPeriode != null ? moment(convention.dateFinPeriode) : null;
            });
        }
        return res;
    }

    queryByPrestataire(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http
            .get<IConventionPretty[]>(this.resourceUrlUdam + '/prestataire-assureurs', {
                params: options,
                headers: this.header,
                observe: 'response'
            })
            .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
    }

    findPrestataire(req?: any) {
        const options = createRequestOption(req);
        return this.http.get<IStructure[]>(this.resourceUrlStructure + '/prestataires', {
            params: options,
            headers: this.header,
            observe: 'response'
        });
    }

    findPrestataireByCode(req?: any) {
        const options = createRequestOption(req);
        return this.http.get<IStructure[]>(this.resourceUrlStructure + '/prestataires/categorie', {
            params: options,
            headers: this.header,
            observe: 'response'
        });
    }
}
