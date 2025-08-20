import { Injectable } from '@angular/core';
import { SERVER_API_SITFAC_URL, SERVER_API_ADMIN_URL } from 'app/app.constants';
import { HttpClient, HttpResponse, HttpHeaders, HttpParams } from '@angular/common/http';
import { AuthServerProvider } from 'app/core';
import { Observable } from 'rxjs';
import { IPrestataire } from 'app/shared/model/prestataire.model';
import { IFactureIndividuel } from 'app/shared/model/facture-individuel.model';
import { IFactureGlobale } from 'app/shared/model/facture-globale.model';
import * as moment from 'moment';
import { DATE_FORMAT } from 'app/shared/constants/input.constants';
import { IInfosDashboard } from 'app/shared/dto/infos-dashboard';

type EntityPrestataireResponseType = HttpResponse<IPrestataire>;
type EntityFactureIndivArrayType = HttpResponse<IFactureIndividuel[]>;
type EntityFactureGlobaleArrayType = HttpResponse<IFactureGlobale[]>;

type EntityPrestataireResponseTypeInfosDashBoard = HttpResponse<IInfosDashboard>;

@Injectable({
    providedIn: 'root'
})
export class DashbordService {
    public resourceUrlTotalPatient = SERVER_API_SITFAC_URL + 'api/facture-individuels/total-patient';
    public resourceUrlTotalPatientByFiltre = SERVER_API_SITFAC_URL + 'api/facture-individuels/total-patient/filtre';
    public resourceUrlTotalPatientByDay = SERVER_API_SITFAC_URL + 'api/facture-individuels/total-patient-jour';

    public resourceUrlPrestataire = SERVER_API_ADMIN_URL + 'api/prestataires';
    public resourceUrlLastFactureIndiv = SERVER_API_SITFAC_URL + 'api/facture-individuels/last-prestation';
    public resourceUrlAllFactureIndiv = SERVER_API_SITFAC_URL + 'api/facture-individuels/factures-prestataire';
    public resourceUrlAllFactureIndivFiltre = SERVER_API_SITFAC_URL + 'api/facture-individuels/factures-prestataire-udam/filtre';
    public resourceUrlAllFactureGlobalFiltreMCD = SERVER_API_SITFAC_URL + 'api/facture-globales/factures-globale-udam-mcd/filtre';
    public resourceUrlCountFactureIndiv = SERVER_API_SITFAC_URL + 'api/facture-individuels/factures-prestataire/count';
    public resourceUrlAllFactureGlobale = SERVER_API_SITFAC_URL + 'api/facture-globales/listfacture-prestataire';
    public resourceUrlAllFactureGlobaleByDistrict = SERVER_API_SITFAC_URL + 'api/facture-globales/districtUdam';

    private header: HttpHeaders;

    constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
        this.header = new HttpHeaders()
            .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
            .set('Accept', 'application/json')
            .set('Content-Type', 'application/json');
    }

    getTotalPatientByFiltre(
        prestataireId: number,
        mois: string,
        trancheAgeDebut: number,
        trancheAgeFin: number,
        typeStructureId: number,
        assureurId: string,
        typeBeneficiaireId: string
    ): Observable<any> {
        if (mois !== '') {
            mois = mois != null && moment(mois).isValid() ? moment(mois).format(DATE_FORMAT) : '';
        }
        return this.http.get<any>(
            `${
                this.resourceUrlTotalPatientByFiltre
            }?prestataireId=${prestataireId}&mois=${mois}&trancheAgeDebut=${trancheAgeDebut}&trancheAgeFin=${trancheAgeFin}&typeStructureId=${typeStructureId}&assureurId=${assureurId}&typeBeneficiaireId=${typeBeneficiaireId}`,
            {
                headers: this.header,
                observe: 'response'
            }
        );
    }
    getInfos(
        prestataireId: number,
        mois: string,
        trancheAgeDebut: number,
        trancheAgeFin: number,
        typeStructureId: string,
        assureurId: string,
        typeBeneficiaireId: string
    ): Observable<EntityPrestataireResponseTypeInfosDashBoard> {
        if (mois !== '') {
            mois = mois != null && moment(mois).isValid() ? moment(mois).format(DATE_FORMAT) : '';
        }
        return this.http.get<IInfosDashboard>(
            `${
                this.resourceUrlAllFactureIndivFiltre
            }?prestataireId=${prestataireId}&mois=${mois}&trancheAgeDebut=${trancheAgeDebut}&trancheAgeFin=${trancheAgeFin}&typeStructureId=${typeStructureId}&assureurId=${assureurId}&typeBeneficiaireId=${typeBeneficiaireId}`,
            {
                headers: this.header,
                observe: 'response'
            }
        );
    }

    getInfosMCD(
        codeDistrict: string,
        mois: string,
        trancheAgeDebut: number,
        trancheAgeFin: number,
        assureurId: string,
        typeBeneficiaireId: string
    ): Observable<EntityPrestataireResponseTypeInfosDashBoard> {
        if (mois !== '') {
            mois = mois != null && moment(mois).isValid() ? moment(mois).format(DATE_FORMAT) : '';
        }
        return this.http.get<IInfosDashboard>(
            `${
                this.resourceUrlAllFactureGlobalFiltreMCD
            }?codeDistrict=${codeDistrict}&mois=${mois}&trancheAgeDebut=${trancheAgeDebut}&trancheAgeFin=${trancheAgeFin}&assureurId=${assureurId}&typeBeneficiaireId=${typeBeneficiaireId}`,
            {
                headers: this.header,
                observe: 'response'
            }
        );
    }

    getPrestataireByStructure(structureId: number): Observable<EntityPrestataireResponseType> {
        return this.http.get<IPrestataire>(`${this.resourceUrlPrestataire}/structure/${structureId}`, {
            headers: this.header,
            observe: 'response'
        });
    }

    getTotalPatient(prestataireId: number): Observable<any> {
        return this.http.get<any>(`${this.resourceUrlTotalPatient}?prestataireId=${prestataireId}`, {
            headers: this.header,
            observe: 'response'
        });
    }

    getTotalPatientParJour(prestataireId: number): Observable<any> {
        return this.http.get<any>(`${this.resourceUrlTotalPatientByDay}?prestataireId=${prestataireId}`, {
            headers: this.header,
            observe: 'response'
        });
    }

    getLastFactureIndivByPrestataire(prestataireId): Observable<EntityFactureIndivArrayType> {
        //  let p = new HttpParams().set('prestataireId', prestataireId);
        return this.http.get<IFactureIndividuel[]>(`${this.resourceUrlLastFactureIndiv}?prestataireId=${prestataireId}`, {
            headers: this.header,
            observe: 'response'
        });
    }

    getFactureIndividuelByPrestataire(prestataireId): Observable<EntityFactureIndivArrayType> {
        return this.http.get<IFactureIndividuel[]>(`${this.resourceUrlAllFactureIndiv}?prestataireId=${prestataireId}`, {
            headers: this.header,
            observe: 'response'
        });
    }

    getFactureGlobaleByCodeDistrict(codeDistrict): Observable<EntityFactureGlobaleArrayType> {
        return this.http.get<IFactureGlobale[]>(`${this.resourceUrlAllFactureGlobaleByDistrict}?codeDistrict=${codeDistrict}`, {
            headers: this.header,
            observe: 'response'
        });
    }

    getNombreFactureIndividuelByPrestataire(prestataireId): Observable<HttpResponse<number>> {
        return this.http.get<number>(`${this.resourceUrlCountFactureIndiv}?prestataireId=${prestataireId}`, {
            headers: this.header,
            observe: 'response'
        });
        return null;
    }

    getFactureGlobale(prestataireId): Observable<EntityFactureGlobaleArrayType> {
        return this.http.get<IFactureGlobale[]>(`${this.resourceUrlAllFactureGlobale}?prestaraireId=${prestataireId}`, {
            headers: this.header,
            observe: 'response'
        });
    }
}
