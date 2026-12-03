import type { APIRoute } from "astro";
import { thesisMd, mdResponse } from "../lib/markdown";

export const GET: APIRoute = () => mdResponse(thesisMd());
