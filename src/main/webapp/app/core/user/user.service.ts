import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_URL, SERVER_API_ADMIN_URL } from 'app/app.constants';
import { createRequestOption } from 'app/shared/util/request-util';
import { IUser } from './user.model';
import { AuthServerProvider } from '../auth/auth-jwt.service';
import { IUserInfos } from 'app/shared/dto/userInfos';
import { StateStorageService } from '../auth/state-storage.service';

@Injectable({ providedIn: 'root' })
export class UserService {
    public resourceUrl = SERVER_API_URL + 'api/users';
    public resourceUrlAuthorities = SERVER_API_URL + 'api/users/authorities';
    public resourceAdminUrl = SERVER_API_ADMIN_URL + 'api/affectations';

    private header: HttpHeaders;

    constructor(protected http: HttpClient, private authServerProvider: AuthServerProvider) {
        this.header = new HttpHeaders()
            .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
            .set('Accept', 'application/json')
            .set('Content-Type', 'application/json');
    }

    create(user: IUser): Observable<HttpResponse<IUser>> {
        return this.http.post<IUser>(this.resourceUrl, user, { observe: 'response' });
    }

    update(user: IUser): Observable<HttpResponse<IUser>> {
        return this.http.put<IUser>(this.resourceUrl, user, { observe: 'response' });
    }

    find(login: string): Observable<HttpResponse<IUser>> {
        return this.http.get<IUser>(`${this.resourceUrl}/${login}`, { observe: 'response' });
    }

    query(req?: any): Observable<HttpResponse<IUser[]>> {
        const options = createRequestOption(req);
        return this.http.get<IUser[]>(this.resourceUrl, { params: options, observe: 'response' });
    }

    delete(login: string): Observable<HttpResponse<any>> {
        return this.http.delete(`${this.resourceUrl}/${login}`, { observe: 'response' });
    }

    authorities(): Observable<string[]> {
        return this.http.get<string[]>(SERVER_API_URL + 'api/users/authorities');
    }

    /* authorities2(req?: any): Observable<HttpResponse<string[]>> {
        const options = createRequestOption(req);
        return this.http.get<string[]>(this.resourceUrlAuthorities, { params: options, headers: this.header,  observe: 'response' });
    } */

    getInfosByUserId(userId: number): Observable<HttpResponse<IUserInfos>> {
        return this.http.get<IUserInfos>(`${this.resourceAdminUrl}/user/${userId}`, { headers: this.header, observe: 'response' });
    }

    getUserByLogin(login: string): Observable<HttpResponse<IUser>> {
        return this.http.get<IUser>(`${this.resourceUrl}/${login}`, { observe: 'response' });
    }
}
