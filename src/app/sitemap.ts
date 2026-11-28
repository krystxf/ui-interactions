import type { MetadataRoute } from "next";
import { routes } from "@/shared/config/routes";

const BASE_URL = "https://ui-interactions-krystxf.vercel.app";

const sitemap = (): MetadataRoute.Sitemap => {
	const paths = ["", ...routes.map((route) => route.href)];
	return paths.map((path) => ({
		url: `${BASE_URL}${path}`,
		lastModified: new Date(),
	}));
};

export default sitemap;
