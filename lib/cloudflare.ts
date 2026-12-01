import { getCloudflareContext } from "@opennextjs/cloudflare";
import type { MediaMetadata, MediaStore } from "@/lib/media-response";

/**
 * Production runs on Cloudflare and talks to the Worker's bindings; everything
 * else (`next dev`) keeps its data in `.data/` on disk, so working on the site
 * needs neither a Cloudflare account nor a running Worker.
 *
 * Callers test `process.env.NODE_ENV === "production"` inline rather than
 * through a shared constant: the build replaces it with a literal, so the
 * Node-only branches (node:sqlite, sharp, the file system) drop out of the
 * Worker bundle instead of turning into imports it cannot resolve.
 */

// The few binding methods this app calls. Spelled out here because the full
// Workers runtime types replace the DOM ones the rest of the app relies on.

export type D1Result<T> = { results: T[]; meta: { changes: number; last_row_id: number } };

export interface D1PreparedStatement {
  bind(...values: unknown[]): D1PreparedStatement;
  all<T>(): Promise<D1Result<T>>;
  first<T>(): Promise<T | null>;
  run(): Promise<D1Result<never>>;
}

export interface D1Database {
  prepare(sql: string): D1PreparedStatement;
}

export interface KVNamespace extends MediaStore {
  put(key: string, value: ArrayBuffer | Uint8Array, options?: { metadata?: MediaMetadata }): Promise<void>;
  delete(key: string): Promise<void>;
}

export interface ImagesBinding {
  info(stream: ReadableStream): Promise<{ format: string; width?: number; height?: number }>;
  input(stream: ReadableStream): ImageTransformer;
}

interface ImageTransformer {
  transform(options: { width?: number; height?: number; fit?: "scale-down" }): ImageTransformer;
  output(options: { format: "image/webp"; quality?: number }): Promise<{ response(): Response }>;
}

/** A service binding to another Worker; the URL host is ignored, the path routes. */
export interface ServiceBinding {
  fetch(input: RequestInfo | URL, init?: RequestInit): Promise<Response>;
}

type Bindings = {
  DB: D1Database;
  MEDIA: KVNamespace;
  IMAGES: ImagesBinding;
  /** Simple CRM Worker (coordination-simple-crm); absent under `next dev`. */
  CRM?: ServiceBinding;
};

export async function bindings(): Promise<Bindings> {
  const { env } = await getCloudflareContext({ async: true });

  return env as unknown as Bindings;
}

/**
 * Lets work started in a request finish after its response has gone out.
 * Without a Worker context (`next dev`), callers await the promise instead.
 */
export async function waitUntil(): Promise<((promise: Promise<unknown>) => void) | undefined> {
  const { ctx } = await getCloudflareContext({ async: true });
  const context = ctx as unknown as { waitUntil?: (promise: Promise<unknown>) => void } | undefined;

  return typeof context?.waitUntil === "function" ? context.waitUntil.bind(context) : undefined;
}
