
export interface Variant {
    _id?: string;
    color?: Color[];
    sizes?: Size[];
}
export interface Color {
    id?: string;
    name?: string;
    colorCode?: string;
    status?: number;
    created?: number;
    updated?: number;
    assets?: string[];
}

export interface Size {
    id?: string;
    name?: string;
    quantity?: number;
    mrp?: number;
    sellingPrice?: number;
    gsttaxid?: number;
}


