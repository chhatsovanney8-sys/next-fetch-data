export type ProductResponse = {
    id: number;
    title: string;
    description: string;
    slug: string;
    category: Category;
    images: string[]
}

export type Category ={
    id: number;
    name: string;
}