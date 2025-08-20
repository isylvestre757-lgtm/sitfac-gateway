export interface IResponse {
    msg?: string;
    status?: string;
    data?: any;
}

export class Response implements IResponse {
    constructor(public msg?: string, public status?: string, public data?: any) {}
}
