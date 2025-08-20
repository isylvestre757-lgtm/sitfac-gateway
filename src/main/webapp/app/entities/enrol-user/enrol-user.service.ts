import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders, HttpParams } from '@angular/common/http';
import { Observable } from 'rxjs';
import * as moment from 'moment';
import { DATE_FORMAT } from 'app/shared/constants/input.constants';
import { map } from 'rxjs/operators';
import { LocalStorageService, SessionStorageService } from 'ngx-webstorage';
import { SERVER_API_URL, SERVER_API_SITFAC_URL } from 'app/app.constants';
import { createRequestOption } from 'app/shared';
import { IEnrolUser } from 'app/shared/model/enrol-user.model';

type EntityResponseType = HttpResponse<IEnrolUser>;
type EntityArrayResponseType = HttpResponse<IEnrolUser[]>;

@Injectable({ providedIn: 'root' })
export class EnrolUserService {
    public resourceUrl = SERVER_API_SITFAC_URL + 'api/enrol-users';
    private header: HttpHeaders;

    constructor(private $localStorage: LocalStorageService, private $sessionStorage: SessionStorageService, protected http: HttpClient) {
        this.header = new HttpHeaders()
            .set('Authorization', 'Bearer ' + this.getToken())
            .set('Accept', 'application/json')
            .set('Content-Type', 'application/json');
    }
    getToken() {
        return this.$localStorage.retrieve('authenticationToken') || this.$sessionStorage.retrieve('authenticationToken');
    }

    create(enrolUser: IEnrolUser): Observable<EntityResponseType> {
        const copy = this.convertDateFromClient(enrolUser);
        return this.http
            .post<IEnrolUser>(this.resourceUrl, copy, { headers: this.header, observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    update(enrolUser: IEnrolUser): Observable<EntityResponseType> {
        const copy = this.convertDateFromClient(enrolUser);
        return this.http
            .put<IEnrolUser>(this.resourceUrl, copy, { observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    find(id: number): Observable<EntityResponseType> {
        return this.http
            .get<IEnrolUser>(`${this.resourceUrl}/${id}`, { observe: 'response' })
            .pipe(map((res: EntityResponseType) => this.convertDateFromServer(res)));
    }

    query(req?: any): Observable<EntityArrayResponseType> {
        const options = createRequestOption(req);
        return this.http
            .get<IEnrolUser[]>(this.resourceUrl, { params: options, observe: 'response' })
            .pipe(map((res: EntityArrayResponseType) => this.convertDateArrayFromServer(res)));
    }

    delete(id: number): Observable<HttpResponse<any>> {
        return this.http.delete<any>(`${this.resourceUrl}/${id}`, { observe: 'response' });
    }

    protected convertDateFromClient(enrolUser: IEnrolUser): IEnrolUser {
        const copy: IEnrolUser = Object.assign({}, enrolUser, {
            dateEnrolement:
                enrolUser.dateEnrolement != null && enrolUser.dateEnrolement.isValid() ? enrolUser.dateEnrolement.format(DATE_FORMAT) : null
        });
        return copy;
    }

    protected convertDateFromServer(res: EntityResponseType): EntityResponseType {
        if (res.body) {
            res.body.dateEnrolement = res.body.dateEnrolement != null ? moment(res.body.dateEnrolement) : null;
        }
        return res;
    }

    protected convertDateArrayFromServer(res: EntityArrayResponseType): EntityArrayResponseType {
        if (res.body) {
            res.body.forEach((enrolUser: IEnrolUser) => {
                enrolUser.dateEnrolement = enrolUser.dateEnrolement != null ? moment(enrolUser.dateEnrolement) : null;
            });
        }
        return res;
    }
}
