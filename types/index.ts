export type Next_Page_Url = string;
// UrlObject;
// | __next_route_internal_types__.StaticRoutes
// | __next_route_internal_types__.DynamicRoutes;

export type Variant =
    | 'primary'
    | 'secondary'
    | 'success'
    | 'warning'
    | 'danger'
    | 'info'
    | 'light'
    | 'dark'
    | 'link'
    | 'no-color';

export interface IProject {
    title: string;
    year: number;
    description: string;
    role: string;
    techStack: string[];
    caseStudy?: {
        problem: string;
        approach: string;
        outcome?: string;
    };
    thumbnail?: string;
    longThumbnail?: string;
    images: string[];
    logo?: string;
    slug: string;
    liveUrl?: string;
    sourceCode?: string;
    links?: { label: string; url: string }[];
}

export interface IPublication {
    title: string;
    authors: string;
    venue: string;
    year: number;
    status: string;
    summary: string;
    url?: string;
    urlLabel?: string;
}

export interface ICertificate {
    title: string;
    slug: string;
    thumbnail?: string;
    issuer?: string;
    year?: number;
    credentialUrl?: string;
}
