import { IPortfolioItem } from "@/types";
import { API_BASE_URL } from ".";

interface GetPortfoliosOptions {
  featured?: boolean;
  limit?: number;
  page?: number;
}

export async function getPortfolios(
  options?: GetPortfoliosOptions,
): Promise<IPortfolioItem[]> {
  try {
    const params = new URLSearchParams();
    if (options?.featured !== undefined) {
      params.set("featured", String(options.featured));
    }
    if (options?.limit !== undefined) {
      params.set("limit", String(options.limit));
    }
    if (options?.page !== undefined) {
      params.set("page", String(options.page));
    }

    const qs = params.toString();
    const url = qs
      ? `${API_BASE_URL}/portfolios?${qs}`
      : `${API_BASE_URL}/portfolios`;

    const res = await fetch(url, {
      next: { revalidate: 60 },
    });

    if (!res.ok) return [];

    const data = await res.json();

    return data?.data ?? [];
  } catch {
    return [];
  }
}
