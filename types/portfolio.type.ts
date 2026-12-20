export interface IPortfolioItem {
  _id: string;
  title: string;
  category: string;
  description: string;
  image: string;
  url: string;
  featured?: boolean;
  createdAt: string;
  updatedAt: string;
  imagePublicId: string;
}
