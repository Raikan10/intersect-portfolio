import type { APIRoute } from "astro";
import { industriesIndexMd, mdResponse } from "../lib/markdown";

export const GET: APIRoute = () => mdResponse(industriesIndexMd());
