import { Injectable } from '@angular/core';
import { HttpClient, HttpResponse, HttpHeaders } from '@angular/common/http';
import { Observable } from 'rxjs';

import { SERVER_API_URL, SERVER_API_ADMIN_URL } from 'app/app.constants';
import { ITableValeur } from 'app/shared/model/table-valeur.model';
import { AuthServerProvider } from 'app/core';

type EntityArrayResponseType = HttpResponse<ITableValeur[]>;

@Injectable({ providedIn: 'root' })
export class PasswordService {
    public resourceUrl = SERVER_API_ADMIN_URL + 'api/table-valeurs';
    private header: HttpHeaders;
    constructor(private http: HttpClient, private authServerProvider: AuthServerProvider) {
        this.header = new HttpHeaders()
            .set('Authorization', 'Bearer ' + this.authServerProvider.getToken())
            .set('Accept', 'application/json')
            .set('Content-Type', 'application/json');
    }

    save(newPassword: string, currentPassword: string): Observable<any> {
        return this.http.post(SERVER_API_URL + 'api/account/change-password', { currentPassword, newPassword });
    }

    findLongueurMDP(): Observable<EntityArrayResponseType> {
        return this.http.get<ITableValeur[]>(`${this.resourceUrl}/longueur-password`, { headers: this.header, observe: 'response' });
    }
}
