import type { APIRoute } from "astro";
import { industryPages } from "../../data/site";
import { industryPageMd, mdResponse } from "../../lib/markdown";

export function getStaticPaths() {
  return industryPages.map((page) => ({ params: { slug: page.id }, props: { page } }));
}

export const GET: APIRoute = async ({ props }) => mdResponse(await industryPageMd(props.page));
