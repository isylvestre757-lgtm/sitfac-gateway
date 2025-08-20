import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpResponse } from '@angular/common/http';
import { AuthServerProvider, IUser } from 'app/core';
import { Observable } from 'rxjs';
import { SERVER_API_ADMIN_URL } from 'app/app.constants';
import { DATE_FORMAT } from 'app/shared/constants/input.constants';
import { IPersonne } from 'app/shared/model/personne.model';
import { map } from 'rxjs/operators';
import * as moment from 'moment';
import { createRequestOption } from 'app/shared';
import { IStructure } from 'app/shared/model/structure.model';
import { ICategorie } from 'app/shared/model/categorie.model';
import { ITypeStructure } from 'app/shared/model/type-structure.model';
import { IRole } from 'app/shared/model/role.model';
import { IUserInfos } from 'app/shared/dto/userInfos';

type EntityResponseType = HttpResponse<IPersonne>;
type EntityArrayResponseType = HttpResponse<IPersonne[]>;
type EntityArrayResponseTypeUserInfos = HttpResponse<IUserInfos[]>;

@Injectable({
    providedIn: 'root'
})
export class CompteUserService {
    public resourceUrl = SERVER_API_ADMIN_URL + 'api/personnes';
    public resourceUrlPersonne = SERVER_API_ADMIN_URL + 'api/personnes/list';
    public resourceUrlRole = SERVER_API_ADMIN_URL + 'api/roles/prestataire';
    public resourceUrlRolesTypeStructure = SERVER_API_ADMIN_URL + 'api/roles/typeStructure';
    //---
    public resourceUrlStructureList = SERVER_API_ADMIN_URL + 'api/structures/list';
    public resourceUrlCategorie = SERVER_API_ADMIN_URL + 'api/categories/list';
    public resourceUrlTypeStructure = SERVER_API_ADMIN_URL + 'api/type-structures/list';
    public resourceUrlStructureFind = SERVER_API_ADMIN_URL + 'api/structures';
    public resourceUrlAffectationComptesUserStructure = SERVER_API_ADMIN_URL + 'api/affectations/comptes-list-structure';
    //---
    public resourceUrlCreatePersonneUser = SERVER_API_ADMIN_URL + 'api/personnes/personne-user';
    public resourceUrlAddUser = SERVER_API_ADMIN_URL + 'api/personnes/user';
    public resourceUrlCountUser = SERVER_API_ADMIN_URL + 'api/affectations/users';
    public resourceUrlComptesUser = SERVER_API_ADMIN_URL + 'api/affectations/users-list';
    public resourceUrlGetUser = SERVER_API_ADMIN_URL + 'api/affectations/user';
    private header: HttpHeaders;

    constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
        this.header = new HttpHeaders()
            .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
            .set('Accept', 'application/json')
            .set('Content-Type', 'application/json');
    }

    findPersonne(id: number): Observable<EntityResponseType> {
        return this.http
            .get<IPersonne>(`${this.resourceUrl}/${id}`, { headers: this.header, observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    queryPersonneByTypeStructure(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http
            .get<IPersonne[]>(this.resourceUrl + '/type-structure', { params: options, headers: this.header, observe: 'response' })
            .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
    }
    createPersonne(personne: IPersonne): Observable<EntityResponseType> {
        const copy = this.convertDateFromClient(personne);
        return this.http
            .post<IPersonne>(this.resourceUrl, copy, { headers: this.header, observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    updatePersonne(personne: IPersonne): Observable<EntityResponseType> {
        /* const headers = new HttpHeaders()
          .set('Authorization', 'Bearer ' + this.getToken())
          .set('Accept', 'application/json')
          .set('Content-Type', 'application/json'); */

        const copy = this.convertDateFromClient(personne);
        return this.http
            .put<IPersonne>(this.resourceUrl, copy, { headers: this.header, observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    queryStructure(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<IStructure[]>(this.resourceUrlStructureList, { params: options, headers: this.header, observe: 'response' });
    }

    queryCategorie(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<ICategorie[]>(this.resourceUrlCategorie, { params: options, headers: this.header, observe: 'response' });
    }

    queryTypeStructure(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<ITypeStructure[]>(this.resourceUrlTypeStructure, {
            params: options,
            headers: this.header,
            observe: 'response'
        });
    }

    queryRole(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<IRole[]>(this.resourceUrlRole, { params: options, headers: this.header, observe: 'response' });
    }

    addUser(user: IUser): Observable<EntityResponseType> {
        return this.http.post<IUser>(this.resourceUrlAddUser, user, { headers: this.header, observe: 'response' });
    }

    getNbreUserByPersonne(personneId: number): Observable<HttpResponse<number>> {
        return this.http.get<number>(`${this.resourceUrlCountUser}?personneId=${personneId}`, {
            headers: this.header,
            observe: 'response'
        });
    }

    getListCompteAffectationsByPersonne(personneId: number): Observable<EntityArrayResponseType> {
        return this.http.get<IUser[]>(`${this.resourceUrlComptesUser}?personneId=${personneId}`, {
            headers: this.header,
            observe: 'response'
        });
    }

    queryRoles(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<IRole[]>(this.resourceUrlRolesTypeStructure, { params: options, headers: this.header, observe: 'response' });
    }

    findStructure(id: number): Observable<EntityResponseType> {
        return this.http.get<IStructure>(`${this.resourceUrlStructureFind}/${id}`, { headers: this.header, observe: 'response' });
    }

    getListAffectationsByStructure(structureId: number): Observable<EntityArrayResponseTypeUserInfos> {
        return this.http.get<IUserInfos[]>(`${this.resourceUrlAffectationComptesUserStructure}?structureId=${structureId}`, {
            headers: this.header,
            observe: 'response'
        });
    }

    protected convertDateFromClient(personne: IPersonne): IPersonne {
        const copy: IPersonne = Object.assign({}, personne, {
            dateNaissance:
                personne.dateNaissance != null && personne.dateNaissance.isValid() ? personne.dateNaissance.format(DATE_FORMAT) : null
        });
        return copy;
    }

    protected convertDateFromServer(res: EntityResponseType): EntityResponseType {
        if (res.body) {
            res.body.dateNaissance = res.body.dateNaissance != null ? moment(res.body.dateNaissance) : null;
        }
        return res;
    }

    protected convertDateArrayFromServer(res: EntityArrayResponseType): EntityArrayResponseType {
        if (res.body) {
            res.body.forEach((personne: IPersonne) => {
                personne.dateNaissance = personne.dateNaissance != null ? moment(personne.dateNaissance) : null;
            });
        }
        return res;
    }

    queryPersonneByStructure(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http
            .get<IUserInfos[]>(this.resourceUrl + '/structure', { params: options, headers: this.header, observe: 'response' })
            .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
    }

    getPersonneByIdUser(userId: number): Observable<HttpResponse<IPersonne>> {
        return this.http
            .get<IPersonne>(`${this.resourceUrlAddUser}/${userId}`, { headers: this.header, observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    createPersonneUser(objet: any): Observable<EntityResponseType> {
        return this.http.post<IUser>(this.resourceUrlCreatePersonneUser, objet, { headers: this.header, observe: 'response' });
    }

    getUserById(id: number): Observable<HttpResponse<IUserInfos>> {
        return this.http.get<IUserInfos>(`${this.resourceUrlGetUser}/${id}`, {
            headers: this.header,
            observe: 'response'
        });
    }

    deletePersonne(personneId: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrl}/${personneId}`, { headers: this.header, observe: 'response' });
    }
}
