import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import * as moment from 'moment';
import { DATE_FORMAT } from 'app/shared/constants/input.constants';
import { map } from 'rxjs/operators';

import { SERVER_API_URL, SERVER_API_SITFAC_URL, SERVER_API_ADMIN_URL, SERVER_API_GESTUDAM_URL } from 'app/app.constants';
import { createRequestOption } from 'app/shared';
import { IFactureIndividuel } from 'app/shared/model/facture-individuel.model';
import { IConventionAssureur } from 'app/shared/model/convention-assureur.model';

import { LocalStorageService, SessionStorageService } from 'ngx-webstorage';
import { InfosFactureIndividuelle } from 'app/shared/model/infos-facture-individuelle.model';
import { FactureIndivAvecDetail } from 'app/shared/model/facture-individuelle-avec-detail.model';
import { IFactureIndivMontantTotal } from 'app/shared/model/facture-individuelle-mnt-total.model';
import { IPrestationsProduits } from 'app/shared/model/prestations-produits.model';
import { IDataResponseFactureIndiv } from 'app/shared/model/data-response-facture-indiv.model';
import { IdLibelleStructure, IIdLibelleStructure } from 'app/shared/model/id-libelle-structure';
import { IClient } from 'app/shared/model/client.model';
import { Moment } from 'moment';
import { ITypeBeneficiaire } from 'app/shared/model/type-beneficiaire.model';
import { IStructureTypeBeneficiaire } from 'app/shared/model/structure-type-beneficiaires.model';
import { IFactureIndivPdf } from 'app/shared/model/facture-indiv-pdf.model';
import { ITypeStructure } from 'app/shared/model/type-structure.model';
import { Structure, IStructure } from 'app/shared/model/structure.model';
import { IdLibelleRegime, IIdLibelleRegime } from 'app/shared/model/id-libelle-regime';
import { IIdLibelleTypeBeneficiaire } from 'app/shared/dto/id-libelle-type_beneficiaire';
import { IPrestaionExclueConvention } from 'app/shared/model/prestation-exclue-convention';
import { IForfaits } from 'app/shared/model/forfaits.model';
import { FactureIndivUdamAvecDetail } from 'app/shared/model/facture-individuelleUdam-avec-detail.model';
import { InfosFactureIndividuelleUdam } from 'app/shared/model/infos-facture-individuelle-udam.model';

type EntityResponseType = HttpResponse<IFactureIndividuel>;
type EntityResponseType1 = HttpResponse<InfosFactureIndividuelle>;
type EntityResponseTypeUdam = HttpResponse<InfosFactureIndividuelleUdam>;
type EntityArrayResponseType = HttpResponse<IFactureIndividuel[]>;
type EntityArrayResponseType2 = HttpResponse<IConventionAssureur[]>;
type EntityArrayResponseType3 = HttpResponse<ITypeBeneficiaire[]>;
type EntityArrayResponseType4 = HttpResponse<ITypeStructure[]>;

type EntityResponseForfait = HttpResponse<IForfaits>;

type EntityResponseType3 = HttpResponse<IFactureIndivMontantTotal>;
type EntityResponseType4 = HttpResponse<IPrestationsProduits>;
type EntityResponseType5 = HttpResponse<IDataResponseFactureIndiv>;
type EntityResponseType6 = HttpResponse<String>;
type EntityResponseType7 = HttpResponse<IIdLibelleStructure[]>;
type EntityResponseType8 = HttpResponse<IClient>;
type EntityResponseType9 = HttpResponse<IStructureTypeBeneficiaire>;
type EntityResponseType10 = HttpResponse<IFactureIndivPdf>;
type EntityResponseType11 = HttpResponse<IStructure[]>;
type EntityResponseType12 = HttpResponse<IClient[]>;
type EntityArrayResponseType14 = HttpResponse<ITypeBeneficiaire>;

type EntityArrayResponseType12 = HttpResponse<IIdLibelleRegime[]>;

type EntityArrayResponseType13 = HttpResponse<IIdLibelleTypeBeneficiaire[]>;

@Injectable({ providedIn: 'root' })
export class FactureIndividuelService {
    private header: HttpHeaders;
    private headerPdf: HttpHeaders;
    public resourceUrl = SERVER_API_SITFAC_URL + 'api/facture-individuels';

    public resourceUrlCorrection = SERVER_API_SITFAC_URL + 'api/facture-individuels/correction';

    public resourceUrlInfosFactureIndiv = SERVER_API_SITFAC_URL + 'api/facture-individuels/infos';
    public resourceUrlModifieFacture = SERVER_API_SITFAC_URL + 'api/facture-individuels/modify';
    /*public resourceConventionsByPrestataire = SERVER_API_GESTUDAM_URL + 'api/conventions/prestataire';
    public resourceAllConventionsByPrestataire = SERVER_API_GESTUDAM_URL + 'api/conventions/prestataire/all';
    public resourceAdhesionConvention = SERVER_API_GESTUDAM_URL + 'api/adhesion-convention/prestataire-adherent';
   */

    public resourceConventionsByPrestataire = SERVER_API_GESTUDAM_URL + 'api/conventions/prestataire';
    public resourceAllConventionsByPrestataire = SERVER_API_GESTUDAM_URL + 'api/conventions/prestataire/all';
    public resourceAdhesionConvention = SERVER_API_GESTUDAM_URL + 'api/adhesion-convention/prestataire-adherent';

    public resourceEnrollement = SERVER_API_SITFAC_URL + 'api/adhesion-convention/enrollement';
    public resourceByStructureAndMotcles = SERVER_API_SITFAC_URL + 'api/facture-individuels/recherche';

    public resourceUrlPrestationsByLibelle = SERVER_API_ADMIN_URL + 'api/prestations/libelle';
    public resourceUrlPrestationsProduitsByLibelle = SERVER_API_ADMIN_URL + 'api/prestations/produits/libelle';
    public resourceUrlTarifPrestationsByLibelle = SERVER_API_SITFAC_URL + 'api/tarif-presta-structures/libelle';

    public resourceUrlClientByTypePiecePiece = SERVER_API_SITFAC_URL + 'api/clients/type-piece-piece';
    public resourceUrlClientByCriteres = SERVER_API_SITFAC_URL + 'api/clients/criteres';
    public resourceUrlListClientByCriteres = SERVER_API_SITFAC_URL + 'api/clients/criteres/list';
    public resourceUrlClientByPrestataire = SERVER_API_SITFAC_URL + 'api/clients/prestataire';

    private resourceUrlBeneficiaireByCodeAssure = SERVER_API_GESTUDAM_URL + 'api/beneficiaire/cotisation-convention-forfait';

    //public resourcePrestataireConventionAssureur = SERVER_API_GESTUDAM_URL + 'api/conventions/prestataire/assureurs-all';

    public resourcePrestataireConventionAssureur = SERVER_API_GESTUDAM_URL + 'api/conventions/prestataire/assureurs-all';

    public resourceUrlListFacturesIndividuellesRegenerees = SERVER_API_SITFAC_URL + 'api/facture-individuels/regenerees';

    public resourceUrlCreateFactureIndiv = SERVER_API_SITFAC_URL + 'api/facture-individuels/details';
    public resourceUrlCreateFactureIndivUdam = SERVER_API_SITFAC_URL + 'api/facture-individuels-udam/details';

    public resourceUrlCreateFactureIndivUDMS = SERVER_API_SITFAC_URL + 'api/facture-individuels/details/udms';
    public resourceUrlCreateFactureIndivSolde = SERVER_API_SITFAC_URL + 'api/facture-individuels/details/solde';
    public resourceUrlCreateFactureIndivInitiativeGratuite = SERVER_API_SITFAC_URL + 'api/facture-individuels/initiative-gratuite';

    public resourceUrlModifyFactureIndiv = SERVER_API_SITFAC_URL + 'api/facture-individuels/details/modify';
    public resourceUrlModifyFactureIndivSolde = SERVER_API_SITFAC_URL + 'api/facture-individuels/details/solde/modify';
    public resourceUrlModifyFactureIndivInitiativeGratuite = SERVER_API_SITFAC_URL + 'api/facture-individuels/initiative-gratuite/modify';
    public resourceUrlForfaitsByLibelle = SERVER_API_GESTUDAM_URL + 'api/forfaits/libelle';
    public resourceTypeBeneficiaire = SERVER_API_GESTUDAM_URL + 'api/type-beneficiaires';

    /*private resourceUrlAdhesionByCodeAssure = SERVER_API_GESTUDAM_URL + 'api/adhesions/cotisation-convention';
    private resourceUrlAdhesionUDMSByCodeAssure = SERVER_API_GESTUDAM_URL + 'api/adhesions/cotisation-convention/udms';
    private resourceUrlAdhesionSoldeByCodeAssure = SERVER_API_GESTUDAM_URL + 'api/adhesions/agent-solde';
    private resourceUrlInfosInitiativeGratuite = SERVER_API_GESTUDAM_URL + 'api/adhesions/initiative-gratuite';
    */

    private resourceUrlAdhesionByCodeAssure = SERVER_API_GESTUDAM_URL + 'api/adhesions/cotisation-convention';
    private resourceUrlAdhesionUDMSByCodeAssure = SERVER_API_GESTUDAM_URL + 'api/adhesions/cotisation-convention/udms';
    private resourceUrlAdhesionSoldeByCodeAssure = SERVER_API_GESTUDAM_URL + 'api/adhesions/agent-solde';
    private resourceUrlInfosInitiativeGratuite = SERVER_API_GESTUDAM_URL + 'api/adhesions/initiative-gratuite';

    public resourceFactureIndvPdf = SERVER_API_SITFAC_URL + 'api/facture-individuels/reportView';

    public resourceUrlAffichePdf = SERVER_API_SITFAC_URL + 'api/facture-individuels/rapport-facture-indiv';

    public resourceUrlFactureIndivPdf = SERVER_API_SITFAC_URL + 'api/facture-individuels/print';

    public resourceUrlFactureIndivsByFactureGlobale = SERVER_API_SITFAC_URL + 'api/facture-individuels/facture-globale';

    //public resourceTypeBeneficiaireInitiativeGratuite = SERVER_API_GESTUDAM_URL + 'api/type-beneficiaires/code-structure';

    public resourceTypeBeneficiaireInitiativeGratuite = SERVER_API_GESTUDAM_URL + 'api/type-beneficiaires/code-structure';

    public resourceUrlTypeStructureAssureur = SERVER_API_ADMIN_URL + 'api/type-structures/categorie-code';

    //public resourceUrlTypeRegimeAssureur = SERVER_API_GESTUDAM_URL + 'api/conventions/prestataire/regimes';

    public resourceUrlTypeRegimeAssureur = SERVER_API_GESTUDAM_URL + 'api/conventions/prestataire/regimes';

    public resourcePrestataireConventionAssureurRegime = SERVER_API_GESTUDAM_URL + 'api/conventions/prestataire/assureurs-regime-all';

    // public resourceTypeBeneficiaireRegime = SERVER_API_GESTUDAM_URL + 'api/type-beneficiaires/type-structure/infos';

    public resourceTypeBeneficiaireRegime = SERVER_API_GESTUDAM_URL + 'api/type-beneficiaires/type-structure/infos';
    public resourceTypeBeneficiaireInitiative = SERVER_API_GESTUDAM_URL + 'api/type-beneficiaires/byInitiative';
    //public resourceUrlConvWithExclusionGet = SERVER_API_GESTUDAM_URL + 'api/conventions/paquetprestationsExclues';
    public resourceUrlConvWithExclusionGet = SERVER_API_GESTUDAM_URL + 'api/conventions/prestationsExclues';

    constructor(private $localStorage: LocalStorageService, private $sessionStorage: SessionStorageService, protected http: HttpClient) {
        this.header = new HttpHeaders()
            .set('Authorization', 'Bearer ' + this.getToken())
            .set('Accept', 'application/json')
            .set('Content-Type', 'application/json');
        this.headerPdf = new HttpHeaders()
            .set('Authorization', 'Bearer ' + this.getToken())
            .set('Accept', 'application/pdf')
            .set('Content-Type', 'application/pdf');
    }
    getToken() {
        return this.$localStorage.retrieve('authenticationToken') || this.$sessionStorage.retrieve('authenticationToken');
    }

    findInfosTypeBeneficiaire(typeStructureId: number, codeRegime: string): Observable<EntityArrayResponseType13> {
        return this.http.get<IIdLibelleTypeBeneficiaire[]>(
            `${this.resourceTypeBeneficiaireRegime}?typeStructureId=${typeStructureId}&codeRegime=${codeRegime}`,
            {
                headers: this.header,
                observe: 'response'
            }
        );
    }

    findInfosTypeBeneficiaireInitiative(): Observable<EntityArrayResponseType13> {
        return this.http.get<IIdLibelleTypeBeneficiaire[]>(`${this.resourceTypeBeneficiaireInitiative}`, {
            headers: this.header,
            observe: 'response'
        });
    }

    create(factureIndividuel: IFactureIndividuel): Observable<EntityResponseType> {
        const copy = this.convertDateFromClient(factureIndividuel);
        return this.http
            .post<IFactureIndividuel>(this.resourceUrl, copy, { observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    findBeneficiaireByCodeAssure(codeAssure: string, assureurId: number, prestataireId: number): Observable<EntityResponseTypeUdam> {
        return this.http.get<InfosFactureIndividuelleUdam>(
            `${this.resourceUrlBeneficiaireByCodeAssure}?codeAssure=${codeAssure}&assureurId=${assureurId}&prestataireId=${prestataireId}`,
            {
                headers: this.header,
                observe: 'response'
            }
        );
    }
    createFactureIndiv(factureIndivAvecDetail: FactureIndivAvecDetail): Observable<EntityResponseType5> {
        //factureIndivAvecDetail.fi = this.convertDateFromClient(factureIndivAvecDetail.fi);
        return this.http
            .post<IDataResponseFactureIndiv>(this.resourceUrlCreateFactureIndiv, factureIndivAvecDetail, {
                headers: this.header,
                observe: 'response'
            })
            .pipe(map((res: EntityResponseType5) => this.convertDateFromServer2(res)));
    }

    //getTypeBenefByID
    getTypeBenefByID(id: number): Observable<EntityArrayResponseType14> {
        return this.http.get<ITypeBeneficiaire>(`${this.resourceTypeBeneficiaire}/${id}`, {
            headers: this.header,
            observe: 'response'
        });
    }
    getConvExclusion(conventionId: number): Observable<HttpResponse<IPrestaionExclueConvention[]>> {
        //const copy = this.convertDateFromClient(conventionId);
        return this.http.get<IPrestaionExclueConvention[]>(`${this.resourceUrlConvWithExclusionGet}?conventionId=${conventionId}`, {
            headers: this.header,
            observe: 'response'
        });
        //.pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    createFactureIndivUDMS(factureIndivAvecDetail: FactureIndivAvecDetail): Observable<EntityResponseType5> {
        factureIndivAvecDetail.fi = this.convertDateFromClient(factureIndivAvecDetail.fi);
        return this.http
            .post<IDataResponseFactureIndiv>(this.resourceUrlCreateFactureIndivUDMS, factureIndivAvecDetail, {
                headers: this.header,
                observe: 'response'
            })
            .pipe(map((res: EntityResponseType5) => this.convertDateFromServer2(res)));
    }

    modifyFactureIndiv(factureIndivAvecDetail: FactureIndivAvecDetail): Observable<EntityResponseType5> {
        factureIndivAvecDetail.fi = this.convertDateFromClient(factureIndivAvecDetail.fi);
        return this.http
            .put<IDataResponseFactureIndiv>(this.resourceUrlModifyFactureIndiv, factureIndivAvecDetail, {
                headers: this.header,
                observe: 'response'
            })
            .pipe(map((res: EntityResponseType5) => this.convertDateFromServer2(res)));
    }

    createFactureIndivSolde(factureIndivAvecDetail: FactureIndivAvecDetail): Observable<EntityResponseType5> {
        factureIndivAvecDetail.fi = this.convertDateFromClient(factureIndivAvecDetail.fi);
        return this.http
            .post<IDataResponseFactureIndiv>(this.resourceUrlCreateFactureIndivSolde, factureIndivAvecDetail, {
                headers: this.header,
                observe: 'response'
            })
            .pipe(map((res: EntityResponseType5) => this.convertDateFromServer2(res)));
    }

    modifyFactureIndivSolde(factureIndivAvecDetail: FactureIndivAvecDetail): Observable<EntityResponseType5> {
        factureIndivAvecDetail.fi = this.convertDateFromClient(factureIndivAvecDetail.fi);
        return this.http
            .put<IDataResponseFactureIndiv>(this.resourceUrlModifyFactureIndivSolde, factureIndivAvecDetail, {
                headers: this.header,
                observe: 'response'
            })
            .pipe(map((res: EntityResponseType5) => this.convertDateFromServer2(res)));
    }

    createFactureIndivInitiativeGratuite(factureIndivAvecDetail: FactureIndivAvecDetail): Observable<EntityResponseType5> {
        factureIndivAvecDetail.fi = this.convertDateFromClient(factureIndivAvecDetail.fi);
        return this.http
            .post<IDataResponseFactureIndiv>(this.resourceUrlCreateFactureIndivInitiativeGratuite, factureIndivAvecDetail, {
                headers: this.header,
                observe: 'response'
            })
            .pipe(map((res: EntityResponseType5) => this.convertDateFromServer2(res)));
    }

    modifyFactureIndivInitiativeGratuite(factureIndivAvecDetail: FactureIndivAvecDetail): Observable<EntityResponseType5> {
        factureIndivAvecDetail.fi = this.convertDateFromClient(factureIndivAvecDetail.fi);
        return this.http
            .put<IDataResponseFactureIndiv>(this.resourceUrlModifyFactureIndivInitiativeGratuite, factureIndivAvecDetail, {
                headers: this.header,
                observe: 'response'
            })
            .pipe(map((res: EntityResponseType5) => this.convertDateFromServer2(res)));
    }

    update(factureIndividuel: IFactureIndividuel): Observable<EntityResponseType> {
        const copy = this.convertDateFromClient(factureIndividuel);
        return this.http
            .put<IFactureIndividuel>(this.resourceUrl, copy, { observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    modifieFacture(id: number): Observable<EntityResponseType> {
        return this.http
            .put<IFactureIndividuel>(this.resourceUrlModifieFacture, id, { headers: this.header, observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    find(id: number): Observable<EntityResponseType> {
        return this.http
            .get<IFactureIndividuel>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }
    findInfos(id: number): Observable<EntityResponseType1> {
        return this.http.get<InfosFactureIndividuelle>(`${this.resourceUrlInfosFactureIndiv}/${id}`, {
            headers: this.header,
            observe: 'response'
        });
    }

    queryForfaitsByLibelle(libelle: string): Observable<EntityResponseForfait> {
        return this.http.get<any>(`${this.resourceUrlForfaitsByLibelle}?libelle=${libelle}`, {
            headers: this.header,
            observe: 'response'
        });
    }

    findAdhesionConvention(
        typePiece: string,
        numPiece: string,
        modeAuthentification: string,
        idStructure: number
    ): Observable<EntityResponseType1> {
        return this.http.get<InfosFactureIndividuelle>(
            `${this.resourceAdhesionConvention}/${typePiece}/${numPiece}/${modeAuthentification}/${idStructure}`,
            { observe: 'response' }
        );
    }
    findEnrollement(idEnrollement: number): Observable<EntityResponseType1> {
        return this.http.get<InfosFactureIndividuelle>(`${this.resourceEnrollement}/${idEnrollement}`, {
            headers: this.header,
            observe: 'response'
        });
    }

    query(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http
            .get<IFactureIndividuel[]>(this.resourceUrl, { params: options, headers: this.header, observe: 'response' })
            .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
    }

    affichePdf(id: number): Observable<Blob> {
        const p = new HttpParams().set('id', '' + id);
        return this.http.get(this.resourceUrlAffichePdf, {
            params: p,
            headers: this.headerPdf,
            responseType: 'blob'
        });
        /* return this.http.get(`${this.resourceUrlAffichePdf}`, { headers: this.header, params: p, responseType: 'arraybuffer' }).then(function (response) {
            return response;
        }); */

        //return this.http.get<String>(`${this.resourceUrlAffichePdf}`, { headers: this.header, params: p, observe: 'response' });
    }

    affichePdf2(id: number): Observable<any> {
        let p = new HttpParams().set('id', '' + id);
        return this.http.get(this.resourceUrlAffichePdf, {
            params: p,
            headers: this.headerPdf,
            responseType: 'arraybuffer'
        });
    }

    affichePdf3(id: number): Observable<EntityResponseType10> {
        let p = new HttpParams().set('id', '' + id);
        // return this.http.get(this.resourceUrlFactureIndivPdf, {
        //     params: p,
        //     headers: this.headerPdf,
        //     observe: 'response'
        // });

        return this.http.get<IFactureIndivPdf>(`${this.resourceUrlFactureIndivPdf}`, {
            params: p,
            headers: this.header,
            observe: 'response'
        });
    }

    queryByStructureAndMotcles(
        structureId: number,
        dateDebut: string,
        dateFin: string,
        codeAssure: string,
        ina: string,
        telAssure: string,
        telAccompagnant: string,
        typePiece: string,
        piece: string,
        assureur: string,
        natureFacture: string,
        etat: string,
        serviceTraitant: string,
        req?: any
    ): Observable<EntityResponseType3> {
        const options = createRequestOption(req);
        if (dateDebut !== '') {
            dateDebut = dateDebut != null && moment(dateDebut).isValid() ? moment(dateDebut).format(DATE_FORMAT) : '';
        }
        if (dateFin !== '') {
            dateFin = dateFin != null && moment(dateFin).isValid() ? moment(dateFin).format(DATE_FORMAT) : '';
        }
        return this.http.get<IFactureIndivMontantTotal>(
            `${
                this.resourceByStructureAndMotcles
            }?structureId=${structureId}&dateDebut=${dateDebut}&dateFin=${dateFin}&codeAssure=${codeAssure}&ina=${ina}&telAssure=${telAssure}&telAccompagnant=${telAccompagnant}&typePiece=${typePiece}&piece=${piece}&assureur=${assureur}&natureFacture=${natureFacture}&etat=${etat}&serviceTraitant=${serviceTraitant}`,
            {
                headers: this.header,
                params: options,
                observe: 'response'
            }
        );
    }

    delete(id: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrl}/${id}`, { observe: 'response' });
    }

    correction2(factureGlobald: number, factureACorrigerld: number, factureCorrigeeld: number): Observable<HttpResponse<any>> {
        return this.http.post<any>(`${this.resourceUrlCorrection}/${factureGlobald}/${factureACorrigerld}/${factureCorrigeeld}`, {
            headers: this.header,
            observe: 'response'
        });
    }

    correction(
        factureGlobald: number,
        factureACorrigerld: number,
        factureCorrigeeld: number,
        userInsert: number
    ): Observable<EntityResponseType> {
        return this.http.post<IFactureIndividuel>(
            `${this.resourceUrlCorrection}/${factureGlobald}/${factureACorrigerld}/${factureCorrigeeld}/${userInsert}`,
            null,
            { headers: this.header, observe: 'response' }
        );
    }

    queryTypeStructureByCategorie(codeCategorie): Observable<EntityArrayResponseType4> {
        return this.http.get<ITypeStructure[]>(`${this.resourceUrlTypeStructureAssureur}?codeCategorie=${codeCategorie}`, {
            headers: this.header,
            observe: 'response'
        });
    }

    queryTypeRegimeByCategorie(prestataireId: number): Observable<EntityArrayResponseType12> {
        return this.http.get<IIdLibelleRegime[]>(`${this.resourceUrlTypeRegimeAssureur}?prestataireId=${prestataireId}`, {
            headers: this.header,
            observe: 'response'
        });
    }

    queryConventionsByPrestataire(prestataireId): Observable<EntityArrayResponseType2> {
        return this.http.get<IConventionAssureur[]>(`${this.resourceConventionsByPrestataire}?prestataireId=${prestataireId}`, {
            headers: this.header,
            observe: 'response'
        });
    }

    queryAllConventionsByPrestataire(prestataireId): Observable<EntityArrayResponseType2> {
        return this.http.get<IConventionAssureur[]>(`${this.resourceAllConventionsByPrestataire}?prestataireId=${prestataireId}`, {
            headers: this.header,
            observe: 'response'
        });
    }

    queryPrestationsByLibelle(libelle: string): Observable<EntityArrayResponseType> {
        return this.http.get<any[]>(`${this.resourceUrlPrestationsByLibelle}?libelle=${libelle}`, {
            headers: this.header,
            observe: 'response'
        });
    }

    queryPrestationsProduitsByLibelle(structureId: number, libelle: string): Observable<EntityResponseType4> {
        return this.http.get<any>(`${this.resourceUrlPrestationsProduitsByLibelle}?structureId=${structureId}&libelle=${libelle}`, {
            headers: this.header,
            observe: 'response'
        });
    }

    queryTarifPrestationByLibelle(structureId: number, libelle: string): Observable<EntityResponseType4> {
        return this.http.get<any>(`${this.resourceUrlTarifPrestationsByLibelle}?structureId=${structureId}&libelle=${libelle}`, {
            headers: this.header,
            observe: 'response'
        });
    }

    queryAssureur(prestataireId: number): Observable<EntityResponseType7> {
        return this.http.get<IdLibelleStructure[]>(`${this.resourcePrestataireConventionAssureur}?prestataireId=${prestataireId}`, {
            headers: this.header,
            observe: 'response'
        });
    }

    queryAssureurRegime(prestataireId: number, codeRegime: string): Observable<EntityResponseType11> {
        return this.http.get<Structure[]>(
            `${this.resourcePrestataireConventionAssureurRegime}?prestataireId=${prestataireId}&codeRegime=${codeRegime}`,
            {
                headers: this.header,
                observe: 'response'
            }
        );
    }

    findAdhesionByCodeAssure(prestataireId: number, codeAssure: string, assureurId: number): Observable<EntityResponseType1> {
        return this.http.get<InfosFactureIndividuelle>(
            `${this.resourceUrlAdhesionByCodeAssure}?prestataireId=${prestataireId}&codeAssure=${codeAssure}&assureurId=${assureurId}`,
            {
                headers: this.header,
                observe: 'response'
            }
        );
    }

    findAdhesionUDMSByCodeAssure(prestataireId: number, codeAssure: string, assureurId: number): Observable<EntityResponseType1> {
        return this.http.get<InfosFactureIndividuelle>(
            `${this.resourceUrlAdhesionUDMSByCodeAssure}?prestataireId=${prestataireId}&codeAssure=${codeAssure}&assureurId=${assureurId}`,
            {
                headers: this.header,
                observe: 'response'
            }
        );
    }

    findAdhesionSoldeByCodeAssure(prestataireId: number, codeAssure: string, assureurId: number): Observable<EntityResponseType1> {
        return this.http.get<InfosFactureIndividuelle>(
            `${this.resourceUrlAdhesionSoldeByCodeAssure}?prestataireId=${prestataireId}&codeAssure=${codeAssure}&assureurId=${assureurId}`,
            {
                headers: this.header,
                observe: 'response'
            }
        );
    }

    createFactureIndivUdamInitiativeGratuite(factureIndivUdamAvecDetail: FactureIndivUdamAvecDetail): Observable<EntityResponseType5> {
        factureIndivUdamAvecDetail.fi = this.convertDateFromClient(factureIndivUdamAvecDetail.fi);
        return this.http
            .post<IDataResponseFactureIndiv>(this.resourceUrlCreateFactureIndivInitiativeGratuite, factureIndivUdamAvecDetail, {
                headers: this.header,
                observe: 'response'
            })
            .pipe(map((res: EntityResponseType5) => this.convertDateFromServer2(res)));
    }

    createFactureIndivUdam(factureIndivUdamAvecDetail: FactureIndivUdamAvecDetail): Observable<EntityResponseType5> {
        factureIndivUdamAvecDetail.fi = this.convertDateFromClient(factureIndivUdamAvecDetail.fi);
        return this.http
            .post<IDataResponseFactureIndiv>(this.resourceUrlCreateFactureIndivUdam, factureIndivUdamAvecDetail, {
                headers: this.header,
                observe: 'response'
            })
            .pipe(map((res: EntityResponseType5) => this.convertDateFromServer2(res)));
    }

    findInfosInitiativeGratuite(
        typeBeneficiaireId: number,
        structuretbId: number,
        structureId: number
    ): Observable<EntityResponseTypeUdam> {
        console.log('rrrrrr', typeBeneficiaireId, structuretbId, structureId);
        return this.http.get<InfosFactureIndividuelleUdam>(
            `${
                this.resourceUrlInfosInitiativeGratuite
            }?typeBeneficiaireId=${typeBeneficiaireId}&structuretbId=${structuretbId}&structureId=${structureId}`,
            {
                headers: this.header,
                observe: 'response'
            }
        );
    }

    findInfosInitiativeGratuite1(typeBeneficiaireId: number): Observable<EntityResponseType1> {
        console.log('rrrrrr', typeBeneficiaireId);
        return this.http.get<InfosFactureIndividuelle>(
            `${this.resourceUrlInfosInitiativeGratuite}?typeBeneficiaireId=${typeBeneficiaireId}`,
            {
                headers: this.header,
                observe: 'response'
            }
        );
    }

    queryClientByTypePiecePiece(typePiece: string, piece: string): Observable<EntityResponseType8> {
        return this.http.get<any>(`${this.resourceUrlClientByTypePiecePiece}?typePiece=${typePiece}&piece=${piece}`, {
            headers: this.header,
            observe: 'response'
        });
    }

    queryClientByPrestataire(
        structureId: number,
        typePiece: string,
        piece: string,
        dateNaissance: Moment
    ): Observable<EntityResponseType12> {
        let dateNaissanceRecherche = dateNaissance != null && dateNaissance.isValid() ? dateNaissance.format(DATE_FORMAT) : null;
        return this.http.get<IClient[]>(
            `${
                this.resourceUrlClientByPrestataire
            }?structureId=${structureId}&typePiece=${typePiece}&piece=${piece}&dateNaissance=${dateNaissanceRecherche}`,
            {
                headers: this.header,
                observe: 'response'
            }
        );
    }

    queryClientByCriteres(nom: string, prenom: string, dateNaissance: Moment): Observable<EntityResponseType8> {
        let dateNaissanceRecherche = dateNaissance != null && dateNaissance.isValid() ? dateNaissance.format(DATE_FORMAT) : null;
        return this.http.get<any>(
            `${this.resourceUrlClientByCriteres}?nom=${nom}&prenom=${prenom}&dateNaissance=${dateNaissanceRecherche}`,
            {
                headers: this.header,
                observe: 'response'
            }
        );
    }

    queryListFacturesIndividuellesRegenerees(
        factureGlobaleId: number,
        dateDebut: Moment,
        dateFin: Moment
    ): Observable<EntityResponseType12> {
        const dateDebutRecherche = dateDebut != null && dateDebut.isValid() ? dateDebut.format(DATE_FORMAT) : null;
        const dateFinRecherche = dateFin != null && dateFin.isValid() ? dateFin.format(DATE_FORMAT) : null;

        return this.http.get<any>(
            `${
                this.resourceUrlListFacturesIndividuellesRegenerees
            }?factureGlobaleId=${factureGlobaleId}&fromDate=${dateDebutRecherche}&toDate=${dateFinRecherche}`,
            {
                headers: this.header,
                observe: 'response'
            }
        );
    }

    queryListClientByCriteres(nom: string, prenom: string, dateNaissance: Moment): Observable<EntityResponseType12> {
        let dateNaissanceRecherche = dateNaissance != null && dateNaissance.isValid() ? dateNaissance.format(DATE_FORMAT) : null;
        return this.http.get<any>(
            `${this.resourceUrlListClientByCriteres}?nom=${nom}&prenom=${prenom}&dateNaissance=${dateNaissanceRecherche}`,
            {
                headers: this.header,
                observe: 'response'
            }
        );
    }

    queryTypeBeneficiaireInitiativeGratuite(prestataireId: number): Observable<EntityResponseType9> {
        return this.http.get<any>(`${this.resourceTypeBeneficiaireInitiativeGratuite}?prestataireId=${prestataireId}`, {
            headers: this.header,
            observe: 'response'
        });
    }

    protected convertDateFromClient(factureIndividuel: IFactureIndividuel): IFactureIndividuel {
        const copy: IFactureIndividuel = Object.assign({}, factureIndividuel, {
            insertDate:
                factureIndividuel.insertDate != null && factureIndividuel.insertDate.isValid()
                    ? factureIndividuel.insertDate.format(DATE_FORMAT)
                    : null,
            updateDate:
                factureIndividuel.updateDate != null && factureIndividuel.updateDate.isValid()
                    ? factureIndividuel.updateDate.format(DATE_FORMAT)
                    : null,
            dateEmission:
                factureIndividuel.dateEmission != null && factureIndividuel.dateEmission.isValid()
                    ? factureIndividuel.dateEmission.format(DATE_FORMAT)
                    : null,
            dateReception:
                factureIndividuel.dateReception != null && factureIndividuel.dateReception.isValid()
                    ? factureIndividuel.dateReception.format(DATE_FORMAT)
                    : null,
            datePrestation:
                factureIndividuel.datePrestation != null && factureIndividuel.datePrestation.isValid()
                    ? factureIndividuel.datePrestation.format(DATE_FORMAT)
                    : null
        });
        return copy;
    }

    protected convertDateFromServer(res: EntityResponseType): EntityResponseType {
        if (res.body) {
            res.body.insertDate = res.body.insertDate != null ? moment(res.body.insertDate) : null;
            res.body.updateDate = res.body.updateDate != null ? moment(res.body.updateDate) : null;
            res.body.dateEmission = res.body.dateEmission != null ? moment(res.body.dateEmission) : null;
            res.body.dateReception = res.body.dateReception != null ? moment(res.body.dateReception) : null;
            res.body.datePrestation = res.body.datePrestation != null ? moment(res.body.datePrestation) : null;
        }
        return res;
    }

    protected convertDateFromServer2(res: EntityResponseType5): EntityResponseType5 {
        if (res.body) {
            res.body.facture.insertDate = res.body.facture.insertDate != null ? moment(res.body.facture.insertDate) : null;
            res.body.facture.updateDate = res.body.facture.updateDate != null ? moment(res.body.facture.updateDate) : null;
            res.body.facture.dateEmission = res.body.facture.dateEmission != null ? moment(res.body.facture.dateEmission) : null;
            res.body.facture.dateReception = res.body.facture.dateReception != null ? moment(res.body.facture.dateReception) : null;
        }
        return res;
    }

    protected convertDateFromServer3(res: EntityResponseType1): EntityResponseType1 {
        if (res.body) {
            res.body.dateNaissance = res.body.dateNaissance != null ? moment(res.body.dateNaissance).locale('fr') : null;
        }
        return res;
    }

    protected convertDateArrayFromServer(res: EntityArrayResponseType): EntityArrayResponseType {
        if (res.body) {
            res.body.forEach((factureIndividuel: IFactureIndividuel) => {
                factureIndividuel.insertDate = factureIndividuel.insertDate != null ? moment(factureIndividuel.insertDate) : null;
                factureIndividuel.updateDate = factureIndividuel.updateDate != null ? moment(factureIndividuel.updateDate) : null;
                factureIndividuel.dateEmission = factureIndividuel.dateEmission != null ? moment(factureIndividuel.dateEmission) : null;
                factureIndividuel.dateReception = factureIndividuel.dateReception != null ? moment(factureIndividuel.dateReception) : null;
            });
        }
        return res;
    }

    listFactureIndivs(
        prestataireId: number,
        assureurId: number,
        fromDate: string,
        toDate: string,
        etat: string
    ): Observable<HttpResponse<IFactureIndividuel[]>> {
        return this.http.get<IFactureIndividuel[]>(
            `${
                this.resourceUrl
            }/list?prestataireId=${prestataireId}&assureurId=${assureurId}&fromDate=${fromDate}&toDate=${toDate}&etat=${etat}`,
            { headers: this.header, observe: 'response' }
        );
    }

    getFactureIndivPdf(): any {
        return this.http.get(this.resourceFactureIndvPdf, {
            headers: this.headerPdf,
            responseType: 'blob'
        });
    }

    getFactureIndivsByFactureGlobale(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);

        return this.http.get<IFactureIndividuel[]>(`${this.resourceUrlFactureIndivsByFactureGlobale}`, {
            headers: this.header,
            params: options,
            observe: 'response'
        });
    }
}
