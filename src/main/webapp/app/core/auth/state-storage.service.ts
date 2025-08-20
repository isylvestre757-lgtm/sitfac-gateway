import { Injectable } from '@angular/core';
import { SessionStorageService } from 'ngx-webstorage';
import { UserInfos } from 'app/shared/dto/userInfos';
import { IMenuDto } from 'app/shared/dto/menuDto';

@Injectable({ providedIn: 'root' })
export class StateStorageService {
    constructor(private $sessionStorage: SessionStorageService) {}

    getPreviousState() {
        return this.$sessionStorage.retrieve('previousState');
    }

    resetPreviousState() {
        this.$sessionStorage.clear('previousState');
    }

    storePreviousState(previousStateName, previousStateParams) {
        const previousState = { name: previousStateName, params: previousStateParams };
        this.$sessionStorage.store('previousState', previousState);
    }

    getDestinationState() {
        return this.$sessionStorage.retrieve('destinationState');
    }

    storeUrl(url: string) {
        this.$sessionStorage.store('previousUrl', url);
    }

    getUrl() {
        return this.$sessionStorage.retrieve('previousUrl');
    }

    storeDestinationState(destinationState, destinationStateParams, fromState) {
        const destinationInfo = {
            destination: {
                name: destinationState.name,
                data: destinationState.data
            },
            params: destinationStateParams,
            from: {
                name: fromState.name
            }
        };
        this.$sessionStorage.store('destinationState', destinationInfo);
    }

    storeAppliService(codeAppli: string) {
        this.$sessionStorage.store('appliService', codeAppli);
    }

    getAppliService() {
        return this.$sessionStorage.retrieve('appliService');
    }

    storeUserInfos(userInfos: string) {
        this.$sessionStorage.store('userInfos', userInfos);
    }

    getUserInfos() {
        const obj: UserInfos = JSON.parse(this.$sessionStorage.retrieve('userInfos'));
        return obj;
    }

    storeMenuInfos(menuInfos: IMenuDto[]) {
        this.$sessionStorage.store('menuInfos', menuInfos);
    }

    getMenuInfos() {
        let obj: IMenuDto[] = this.$sessionStorage.retrieve('menuInfos');
        return obj;
    }

    setAuthenticationMode(authMode: string) {
        this.$sessionStorage.store('authenticationMode', authMode);
    }

    getAuthenticationMode() {
        return this.$sessionStorage.retrieve('authenticationMode');
    }
}
