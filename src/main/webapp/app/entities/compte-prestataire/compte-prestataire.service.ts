import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders, HttpResponse, HttpParams } from '@angular/common/http';
import { AuthServerProvider, IUser } from 'app/core';
import { Observable, of } from 'rxjs';
import { SERVER_API_ADMIN_URL, SERVER_API_URL } from 'app/app.constants';
import { DATE_FORMAT } from 'app/shared/constants/input.constants';
import { IPersonne } from 'app/shared/model/personne.model';
import { map, delay } from 'rxjs/operators';
import * as moment from 'moment';
import { createRequestOption } from 'app/shared';
import { IStructure } from 'app/shared/model/structure.model';
import { ICategorie } from 'app/shared/model/categorie.model';
import { ITypeStructure } from 'app/shared/model/type-structure.model';
import { IRole } from 'app/shared/model/role.model';
import { IUserInfos } from 'app/shared/dto/userInfos';
import { UserDTO } from 'app/shared/model/userDTO.model';
import { IUserTab } from 'app/shared/model/userTab.model';

type EntityResponseType = HttpResponse<IPersonne>;
type EntityArrayResponseType = HttpResponse<IPersonne[]>;
type EntityArrayResponseTypeUserInfos = HttpResponse<IUserInfos[]>;

@Injectable({
    providedIn: 'root'
})
export class ComptePrestataireService {
    public resourceUrl = SERVER_API_ADMIN_URL + 'api/personnes';
    public resourceUrlManagedPersons = SERVER_API_ADMIN_URL + 'api/personnes/list';
    public resourceUrlRole = SERVER_API_ADMIN_URL + 'api/roles/prestataire';
    public resourceUrlRolesTypeStructure = SERVER_API_ADMIN_URL + 'api/roles/typeStructure';
    //---
    public resourceUrlStructureList = SERVER_API_ADMIN_URL + 'api/structures/list';
    public resourceUrlCategorie = SERVER_API_ADMIN_URL + 'api/categories/list';
    public resourceUrlTypeStructure = SERVER_API_ADMIN_URL + 'api/type-structures/list';
    //---
    public resourceUrlAddUser = SERVER_API_ADMIN_URL + 'api/personnes/user';
    public resourceUrlCountUser = SERVER_API_ADMIN_URL + 'api/affectations/users';
    public resourceUrlComptesUser = SERVER_API_ADMIN_URL + 'api/affectations/users-list';
    //---
    public resourceUrlAffectationComptesUser = SERVER_API_ADMIN_URL + 'api/affectations/comptes-list';
    public resourceUrlDeleteUser = SERVER_API_ADMIN_URL + 'api/personnes/deleteUser';
    public resourceUrlDeleteCompteUser = SERVER_API_ADMIN_URL + 'api/personnes/deleteCompteUser';
    public resourceUrlUpdateUser = SERVER_API_ADMIN_URL + 'api/personnes/updateUser';
    public resourceUrlByMotcles = SERVER_API_ADMIN_URL + 'api/personnes/mot-cles';
    public resourceUrlPersonnesByMotcles = SERVER_API_ADMIN_URL + 'api/personnes/type-structures/mot-cles';
    public resourceUrlPersonnesGestamByMotcles = SERVER_API_ADMIN_URL + 'api/personnes/type-structures/mot-cles/gestam';
    public resourceUrlChangePassword = SERVER_API_URL + 'api/account/reset-password-user';
    public resourceUrlCreatePersonneUser = SERVER_API_ADMIN_URL + 'api/personnes/personne-user';
    public resourceUrlGetCompteUser = SERVER_API_ADMIN_URL + 'api/affectations/compte-user';
    public resourceUrlStructureFind = SERVER_API_ADMIN_URL + 'api/structures';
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
    findPersonneByUserId(id: number): Observable<EntityResponseType> {
        return this.http
            .get<IPersonne>(`${this.resourceUrl}/user/${id}`, { headers: this.header, observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }
    queryPersonne(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http
            .get<IPersonne[]>(this.resourceUrl, { params: options, headers: this.header, observe: 'response' })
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

    updateUser(user: UserDTO): Observable<EntityResponseType> {
        return this.http.put<UserDTO>(this.resourceUrlUpdateUser, user, { headers: this.header, observe: 'response' });
    }

    deleteUser(login: string): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrlDeleteUser}/${login}`, { headers: this.header, observe: 'response' });
    }

    deleteCompteUser(login: string, personneId: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrlDeleteCompteUser}/${login}/${personneId}`, {
            headers: this.header,
            observe: 'response'
        });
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

    getListAffectationsByPersonne(personneId: number): Observable<EntityArrayResponseTypeUserInfos> {
        return this.http.get<IUserInfos[]>(`${this.resourceUrlAffectationComptesUser}?personneId=${personneId}`, {
            headers: this.header,
            observe: 'response'
        });
    }

    queryRoles(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<IRole[]>(this.resourceUrlRolesTypeStructure, { params: options, headers: this.header, observe: 'response' });
    }

    queryByMotcles(motCles: string, req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        let p = new HttpParams().set('motCles', motCles).set('page', options.toString());

        return this.http.get<IPersonne[]>(this.resourceUrlByMotcles, { headers: this.header, params: p, observe: 'response' });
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

    queryManagedPersons(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<IPersonne[]>(this.resourceUrlManagedPersons, { params: options, headers: this.header, observe: 'response' });
    }

    changePassword(mail: string, newPassword: string): Observable<any> {
        return this.http.post(`${this.resourceUrlChangePassword}?mail=${mail}&newPassword=${newPassword}`, {
            headers: this.header,
            observe: 'response'
        });
    }

    queryPersonnesByMotcles(motCles: string, req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        let p = new HttpParams().set('motCles', motCles).set('page', options.toString());

        return this.http.get<IUserTab[]>(this.resourceUrlPersonnesByMotcles, { headers: this.header, params: p, observe: 'response' });
    }

    queryPersonnesGestamByMotcles(motCles: string, req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http.get<IUserTab[]>(`${this.resourceUrlPersonnesGestamByMotcles}?motCles=${motCles}`, {
            params: options,
            headers: this.header,
            observe: 'response'
        });
    }

    findStructure(id: number): Observable<EntityResponseType> {
        return this.http.get<IStructure>(`${this.resourceUrlStructureFind}/${id}`, { headers: this.header, observe: 'response' });
    }

    getUserById(id: number): Observable<HttpResponse<IUserInfos>> {
        return this.http.get<IUserInfos>(`${this.resourceUrlGetCompteUser}/${id}`, {
            headers: this.header,
            observe: 'response'
        });
    }
    createPersonneUser(objet: any): Observable<EntityResponseType> {
        return this.http.post<IUser>(this.resourceUrlCreatePersonneUser, objet, { headers: this.header, observe: 'response' });
    }
    queryPersonnePrestataire(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http
            .get<IUserInfos[]>(this.resourceUrl + '/prestataire', { params: options, headers: this.header, observe: 'response' })
            .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
    }
}
