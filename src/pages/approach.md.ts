import type { APIRoute } from "astro";
import { approachPageMd, mdResponse } from "../lib/markdown";

export const GET: APIRoute = () => mdResponse(approachPageMd());
