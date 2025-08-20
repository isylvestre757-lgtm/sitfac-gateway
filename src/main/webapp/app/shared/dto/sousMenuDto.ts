export interface ISousMenuDto {
    title?: string;
    routerLink?: string;
}

export class SousMenuDto implements ISousMenuDto {
    constructor(public title?: string, public routerLink?: string) {}
}
