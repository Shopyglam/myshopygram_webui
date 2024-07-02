
export interface ReviewData {
    reviews: Review[];
}

export interface Review {
    rating: number;
    title: string;
    description: string;
    images: string[];
    author: {
        userName: string;
    };
}

