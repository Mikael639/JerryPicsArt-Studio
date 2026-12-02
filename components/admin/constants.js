import { defaultPortfolioCategory, portfolioCategories } from "../../lib/categories";
import { HOME_SLIDESHOW_LIMIT } from "../../lib/slideshow";

export const categories = portfolioCategories;
export const categoryFilters = ["Toutes", ...categories];
export const roleOptions = ["hero", "featured"];
export const maxBulkUploadCount = 12;
export const maxHeroPhotoCount = HOME_SLIDESHOW_LIMIT;

export const initialUploadForm = {
  title: "",
  alt: "",
  category: defaultPortfolioCategory,
  roles: [],
  isPublished: true,
  isPinned: false,
  files: [],
};
