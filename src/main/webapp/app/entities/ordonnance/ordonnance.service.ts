import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import * as moment from 'moment';
import { DATE_FORMAT, DATE_TIME_FORMAT } from 'app/shared/constants/input.constants';
import { map } from 'rxjs/operators';
import { AuthServerProvider } from 'app/core';

import { SERVER_API_SITFAC_URL, SERVER_API_GESTUDAM_URL, SERVER_API_ADMIN_URL } from 'app/app.constants';
import { createRequestOption } from 'app/shared';
import { IOrdonnance } from 'app/shared/model/ordonnance.model';
import { FactureIndivAvecDetail } from 'app/shared/model/facture-individuelle-avec-detail.model';
import { IFactureIndividuel } from 'app/shared/model/facture-individuel.model';
import { IOrdonnanceAvecDetail } from 'app/shared/model/ordonnance-avec-detail.model';
import { IAdhesion } from 'app/shared/model/adhesion.model';
import { IInfosOrdonnanceTraitement, InfosOrdonnanceTraitement } from 'app/shared/model/infos-ordonnance-traitement';
import { InfosOrdonnanceWithAssure } from 'app/shared/model/infos-ordonnance-with-assure.model';
import { IInfosOrdonnanceWithAssureAndDetails } from 'app/shared/model/infos-ordonnance-with-assure-and-details.model';
import { IOrdonnanceTraitement } from 'app/shared/model/ordonnance-traitement.model';
import { IMedicament } from 'app/shared/model/medicament.model';
import { IPrestation } from 'app/shared/model/prestation.model';
import { IInfosBeneficiaireRechercheOrdonnance } from 'app/shared/model/infos-beneficiaire-recherche-ordonnance';
import { Structure } from 'app/shared/model/structure.model';
import { ITableValeur } from 'app/shared/model/table-valeur.model';

type EntityResponseType = HttpResponse<IOrdonnance>;
type EntityResponseType2 = HttpResponse<IInfosOrdonnanceWithAssureAndDetails>;
type EntityResponseTypeBenef = HttpResponse<IInfosBeneficiaireRechercheOrdonnance>;
type EntityArrayResponseType = HttpResponse<IOrdonnance[]>;
type EntityArrayResponseTypeTV = HttpResponse<ITableValeur>;
type EntityResponseTypeInfosOrdonnanceTraitement = HttpResponse<IInfosOrdonnanceTraitement>;
type EntityArrayResponseType2 = HttpResponse<InfosOrdonnanceWithAssure[]>;
type EntityArrayResponseType3 = HttpResponse<IOrdonnanceTraitement[]>;

type EntityResponseTypeMedicament = HttpResponse<IMedicament>;
type EntityResponseTypeMedicaments = HttpResponse<IMedicament[]>;
type EntityResponseTypePrestation = HttpResponse<IPrestation>;
type EntityResponseTypePrestations = HttpResponse<IPrestation[]>;

@Injectable({ providedIn: 'root' })
export class OrdonnanceService {
    public resourceUrl = SERVER_API_SITFAC_URL + 'api/ordonnances';

    //public resourceUrlOrdonnanceWithDetails = SERVER_API_SITFAC_URL + 'api/ordonnances/details';

    //public resourceUrlCreateOrdonnance = SERVER_API_SITFAC_URL + 'api/ordonnances/details';

    public resourceUrlOrdonnanceWithDetails = SERVER_API_SITFAC_URL + 'api/ordonnances-udam/details';

    public resourceUrlCreateOrdonnance = SERVER_API_SITFAC_URL + 'api/ordonnances-udam/details';

    public resourceUrlRechercheAssure = SERVER_API_GESTUDAM_URL + 'api/beneficaire/recherche-infos-assure/code';

    public resourceUrlPrestationsByLibelle = SERVER_API_ADMIN_URL + 'api/prestations/libelle';

    public resourceUrlMedicamentsByLibelle = SERVER_API_ADMIN_URL + 'api/medicaments/libelle';

    public resourceUrlPrestationById = SERVER_API_ADMIN_URL + 'api/prestations';
    public resourceUrlMedicamentById = SERVER_API_ADMIN_URL + 'api/medicaments';
    public resourceUrlAllMedicament = SERVER_API_ADMIN_URL + 'api/allMedicaments';
    public resourceUrlAllPrestation = SERVER_API_ADMIN_URL + 'api/prestations/list';
    public resourceUrlTV = SERVER_API_ADMIN_URL + 'api/table-valeurs/tauxOfficine';

    // public resourceUrlFindOrdonnance = SERVER_API_SITFAC_URL + 'api/ordonnances/find';
    public resourceUrlFindOrdonnance = SERVER_API_SITFAC_URL + 'api/ordonnances-udam/find';

    public resourceByStructureAndMotcles = SERVER_API_SITFAC_URL + 'api/ordonnances-udam/structure/mot-cles';

    //public resourceUrlTraiteOrdonnance = SERVER_API_SITFAC_URL + 'api/ordonnances/traite';
    public resourceUrlTraiteOrdonnance = SERVER_API_SITFAC_URL + 'api/ordonnances-udam/traite';
    public resourceUrlAffichePdf = SERVER_API_SITFAC_URL + 'api/ordonnances/rapport-ordonnance';

    public resourceUrlOrdonnanceTraitement = SERVER_API_SITFAC_URL + 'api/ordonnance-traitements/ordonnance';

    private header: HttpHeaders;

    private headerPdf: HttpHeaders;

    constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
        this.header = new HttpHeaders()
            .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
            .set('Accept', 'application/json')
            .set('Content-Type', 'application/json');

        this.headerPdf = new HttpHeaders()
            .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
            .set('Accept', 'application/pdf')
            .set('Content-Type', 'application/pdf');
    }

    findMedicamentById(id: number): Observable<EntityResponseTypeMedicament> {
        return this.http.get<IMedicament>(`${this.resourceUrlMedicamentById}/${id}`, { headers: this.header, observe: 'response' });
    }

    findPrestationById(id: number): Observable<EntityResponseTypePrestation> {
        return this.http.get<IPrestation>(`${this.resourceUrlPrestationById}/${id}`, { headers: this.header, observe: 'response' });
    }

    create(ordonnance: IOrdonnance): Observable<EntityResponseType> {
        const copy = this.convertDateFromClient(ordonnance);
        return this.http
            .post<IOrdonnance>(this.resourceUrl, copy, { observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    createOrdonnance(ordonnanceAvecDetail: IOrdonnanceAvecDetail): Observable<EntityResponseType> {
        return this.http
            .post<IOrdonnance>(this.resourceUrlCreateOrdonnance, ordonnanceAvecDetail, {
                headers: this.header,
                observe: 'response'
            })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    update(ordonnance: IOrdonnance): Observable<EntityResponseType> {
        const copy = this.convertDateFromClient(ordonnance);
        return this.http
            .put<IOrdonnance>(this.resourceUrl, copy, { observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    find(id: number): Observable<EntityResponseType> {
        return this.http
            .get<IOrdonnance>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    findOrdonnanceWithDetails(ordonnanceId: number): Observable<EntityResponseType2> {
        return this.http
            .get<IInfosOrdonnanceWithAssureAndDetails>(`${this.resourceUrlOrdonnanceWithDetails}?ordonnanceId=${ordonnanceId}`, {
                headers: this.header,
                observe: 'response'
            })
            .pipe(map((res: EntityResponseType2) => this.convertDateFromServer2(res)));
    }

    findOrdonnancesTraitementByOrdonnanceId(req?: any): Observable<EntityArrayResponseType3> {
        const options = createRequestOption(req);
        return this.http.get<IOrdonnanceTraitement[]>(`${this.resourceUrlOrdonnanceTraitement}`, {
            headers: this.header,
            params: options,
            observe: 'response'
        });
    }

    queryByStructureAndMotcles(
        structureId: number,
        motCles: string,
        dateDebut: string,
        dateFin: string,
        req?: any
    ): Observable<EntityArrayResponseType2> {
        const options = createRequestOption(req);
        if (dateDebut !== ' ') {
            dateDebut = dateDebut != null && moment(dateDebut).isValid() ? moment(dateDebut).format(DATE_FORMAT) : '';
        }
        if (dateFin !== ' ') {
            dateFin = dateFin != null && moment(dateFin).isValid() ? moment(dateFin).format(DATE_FORMAT) : '';
        }
        return this.http.get<InfosOrdonnanceWithAssure[]>(
            `${this.resourceByStructureAndMotcles}?structureId=${structureId}&motCles=${motCles}&dateDebut=${dateDebut}&dateFin=${dateFin}`,
            {
                headers: this.header,
                params: options,
                observe: 'response'
            }
        );

        /* const options = createRequestOption(req);
        if (dateDebut !== '') {
            dateDebut = dateDebut != null && moment(dateDebut).isValid() ? moment(dateDebut).format(DATE_FORMAT) : '';
        }
        if (dateFin !== '') {
            dateFin = dateFin != null && moment(dateFin).isValid() ? moment(dateFin).format(DATE_FORMAT) : '';
        }
        let p = new HttpParams()
            .set('structureId', '' + structureId)
            .set('motCles', motCles)
            .set('dateDebut', dateDebut)
            .set('dateFin', dateFin)
            .set('req', options.toString());

        return this.http.get<InfosOrdonnanceWithAssure[]>(this.resourceByStructureAndMotcles, {
            headers: this.header,
            params: p,
            observe: 'response'
        }); */
    }

    query(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http
            .get<IOrdonnance[]>(this.resourceUrl, { params: options, headers: this.header, observe: 'response' })
            .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
    }

    delete(id: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrl}/${id}`, { observe: 'response' });
    }

    findByNumeroOrdonnance(numeroOrdonnance: string, prestataireID: number): Observable<EntityResponseTypeInfosOrdonnanceTraitement> {
        return this.http
            .get<IInfosOrdonnanceTraitement>(
                `${this.resourceUrlFindOrdonnance}?numeroOrdonnance=${numeroOrdonnance}&prestataireId=${prestataireID}`,
                { headers: this.header, observe: 'response' }
            )
            .pipe(map((res: EntityResponseTypeInfosOrdonnanceTraitement) => this.convertDateInfosOrdonnanceTraitementFromServer(res)));
    }

    /* findBeneficiaireByCodeAssure(codeAssure: string, assureurId: number, prestataireId: number): Observable<EntityResponseTypeUdam> {
        return this.http.get<InfosFactureIndividuelleUdam>(
            `${this.resourceUrlBeneficiaireByCodeAssure}?codeAssure=${codeAssure}&assureurId=${assureurId}&prestataireId=${prestataireId}`,
            {
                headers: this.header,
                observe: 'response'
            }
        );
    }*/

    protected convertDateFromClient(ordonnance: IOrdonnance): IOrdonnance {
        const copy: IOrdonnance = Object.assign({}, ordonnance, {
            dateDelivrance:
                ordonnance.dateDelivrance != null && ordonnance.dateDelivrance.isValid()
                    ? ordonnance.dateDelivrance.format(DATE_FORMAT)
                    : null
        });
        return copy;
    }

    protected convertDateFromServer(res: EntityResponseType): EntityResponseType {
        if (res.body) {
            res.body.dateDelivrance = res.body.dateDelivrance != null ? moment(res.body.dateDelivrance) : null;
        }
        return res;
    }

    protected convertDateFromServer2(res: EntityResponseType2): EntityResponseType2 {
        if (res.body) {
            res.body.ordonnance.dateDelivrance =
                res.body.ordonnance.dateDelivrance != null ? moment(res.body.ordonnance.dateDelivrance) : null;
        }
        return res;
    }

    protected convertDateArrayFromServer(res: EntityArrayResponseType): EntityArrayResponseType {
        if (res.body) {
            res.body.forEach((ordonnance: IOrdonnance) => {
                ordonnance.dateDelivrance = ordonnance.dateDelivrance != null ? moment(ordonnance.dateDelivrance) : null;
            });
        }
        return res;
    }
    updateOrdonnance(ordonnance: IInfosOrdonnanceTraitement): Observable<EntityResponseTypeInfosOrdonnanceTraitement> {
        const copy = this.convertDateInfosOrdonnanceTraitementFromClient(ordonnance);
        return this.http
            .put<IInfosOrdonnanceTraitement>(this.resourceUrlTraiteOrdonnance, copy, { headers: this.header, observe: 'response' })
            .pipe(map((res: EntityResponseTypeInfosOrdonnanceTraitement) => this.convertDateInfosOrdonnanceTraitementFromServer(res)));
    }

    /*findfindAdhesionByCodeAssureIna(codeAssureIna: string, assureurId: number): Observable<EntityResponseType> {
        return this.http
            .get<IInfosBeneficiaireRechercheOrdonnance>(`${this.resourceUrlRechercheAssure}?codeAssureIna=${codeAssureIna}&assureurId=${assureurId}`, {
                headers: this.header,
                observe: 'response'
            })
            .pipe(map((res: EntityResponseType) => this.convertDateAdhesionFromServerGestam(res)));
    }*/
    findBeneficiaireByCodeAssureIna(codeAssureIna: string, assureurId: number, structureId: number): Observable<EntityResponseType> {
        /* return this.http
                    .get<IInfosBeneficiaireRechercheOrdonnance>(`${this.resourceUrlRechercheAssure}?codeAssureIna=${codeAssureIna}&assureurId=${assureurId}&structureId=${structureId}`, {
                        headers: this.header,
                        observe: 'response'
                    })
                    .pipe(map((res: EntityResponseType) => this.convertDateAdhesionFromServerGestUdam(res)));*/
        return;
    }

    queryPrestationsByLibelle(libelle: string): Observable<EntityArrayResponseType> {
        return this.http.get<any[]>(`${this.resourceUrlPrestationsByLibelle}?libelle=${libelle}`, {
            headers: this.header,
            observe: 'response'
        });
    }

    queryMedicamentsByLibelle(libelle: string): Observable<EntityArrayResponseType> {
        return this.http.get<any[]>(`${this.resourceUrlMedicamentsByLibelle}?libelle=${libelle}`, {
            headers: this.header,
            observe: 'response'
        });
    }

    getAllMedicament(): Observable<EntityResponseTypeMedicaments> {
        return this.http.get<IMedicament[]>(`${this.resourceUrlAllMedicament}`, {
            headers: this.header,
            observe: 'response'
        });
    }

    getAllPrestations(): Observable<EntityResponseTypePrestations> {
        return this.http.get<IPrestation[]>(`${this.resourceUrlAllPrestation}`, {
            headers: this.header,
            observe: 'response'
        });
    }

    findTaux(): Observable<EntityArrayResponseTypeTV> {
        return this.http.get<ITableValeur>(`${this.resourceUrlTV}`, { headers: this.header, observe: 'response' });
    }

    affichePdf(id: number): Observable<any> {
        let p = new HttpParams().set('id', '' + id);
        return this.http.get(this.resourceUrlAffichePdf, {
            params: p,
            headers: this.headerPdf,
            responseType: 'arraybuffer'
        });
    }

    /*protected convertDateAdhesionFromServerGestUdam(res: EntityResponseTypeBenef): EntityResponseType {
        if (res.body) {
            res.body.dateAdhesion = res.body.dateAdhesion != null ? moment(res.body.dateAdhesion) : null;
        }
        return res;
    }*/

    protected convertDateInfosOrdonnanceTraitementFromServer(
        res: EntityResponseTypeInfosOrdonnanceTraitement
    ): EntityResponseTypeInfosOrdonnanceTraitement {
        if (res.body) {
            res.body.dateDelivrance = res.body.dateDelivrance != null ? moment(res.body.dateDelivrance) : null;

            res.body.dateNaissance = res.body.dateNaissance != null ? moment(res.body.dateNaissance) : null;
        }
        return res;
    }

    protected convertDateInfosOrdonnanceTraitementFromClient(ordonnance: IInfosOrdonnanceTraitement): IInfosOrdonnanceTraitement {
        const copy: IInfosOrdonnanceTraitement = Object.assign({}, ordonnance, {
            dateDelivrance:
                ordonnance.dateDelivrance != null && ordonnance.dateDelivrance.isValid() ? ordonnance.dateDelivrance.toJSON() : null,

            dateNaissance:
                ordonnance.dateNaissance != null && ordonnance.dateNaissance.isValid() ? ordonnance.dateNaissance.format(DATE_FORMAT) : null
        });
        return copy;
    }
}
