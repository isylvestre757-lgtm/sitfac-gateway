export interface IMenuDto {
    title?: string;
    icon?: string;
    active?: boolean;
    routerLink?: string;
    type?: string;
    submenus?: [];
    ordre?: number;
}

export class MenuDto implements IMenuDto {
    constructor(
        public title?: string,
        public icon?: string,
        public active?: boolean,
        public routerLink?: string,
        public type?: string,
        public submenus?: [],
        public ordre?: number
    ) {}
}
