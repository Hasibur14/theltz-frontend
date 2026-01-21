export interface ProductType {
  _id: number;
  productName: string;
  image: string;
  description?: string;
  priority?: number;
  updatedAt?: string;
  createdAt?: string;
  playStore: {
    link: string;
    status: boolean;
  };
  appStore: {
    link: string;
    status: boolean;
  };
}
