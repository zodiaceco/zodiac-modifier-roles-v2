import { getVercelOidcToken } from "@vercel/oidc"

export type FetchOptions = Omit<RequestInit, "method" | "body">

interface QueryRequest {
  query: string
  variables: { [key: string]: string | number | undefined }
  operationName: string
}

const SUBGRAPH_URL = "https://indexer.zodiac.eco/subgraph"

export class SubgraphError extends Error {
  constructor(
    message: string,
    readonly status?: number
  ) {
    super(message)
    this.name = "SubgraphError"
  }
}

export const fetchFromSubgraph = async (
  request: QueryRequest,
  options?: FetchOptions
) => {
  const { url, headers } = await findEndpoint()

  let res: Response
  try {
    res = await fetch(url, {
      ...options,
      method: "POST",
      headers: {
        ...options?.headers,
        "Content-Type": "application/json",
        ...headers,
      },
      body: JSON.stringify(request),
    })
  } catch (error) {
    throw new SubgraphError(
      `Indexer request failed: ${error instanceof Error ? error.message : String(error)}`
    )
  }

  const body = await res.text()
  if (!res.ok) {
    throw new SubgraphError(
      `Indexer request failed with HTTP ${res.status}: ${excerpt(body)}`,
      res.status
    )
  }

  let json
  try {
    json = JSON.parse(body)
  } catch {
    throw new SubgraphError(
      `Indexer returned a response that is not JSON: ${excerpt(body)}`,
      res.status
    )
  }

  const { data, error, errors } = json

  const foundError = error || (errors && errors[0])
  if (foundError) {
    const message =
      typeof foundError === "object"
        ? foundError.message || "Unknown error"
        : foundError
    throw new SubgraphError(message, res.status)
  }

  if (!data) {
    throw new SubgraphError("Query returned no data", res.status)
  }

  return data
}

const excerpt = (body: string) => {
  const text = body.replace(/\s+/g, " ").trim()
  if (!text) return "(empty body)"
  return text.length > 200 ? `${text.slice(0, 200)}…` : text
}

/**
 * Deployments authenticate with their Vercel OIDC token. Local development
 * builds have none, so they may point SUBGRAPH_URL at the staging gateway and
 * pass its key in SUBGRAPH_API_KEY.
 */
const findEndpoint = async (): Promise<{
  url: string
  headers?: Record<string, string>
}> => {
  const isDev = process.env.NODE_ENV === "development"
  const url = (isDev && process.env.SUBGRAPH_URL) || SUBGRAPH_URL
  const apiKey = isDev && process.env.SUBGRAPH_API_KEY

  if (apiKey) {
    return { url, headers: { "X-Api-Key": apiKey } }
  }

  const token = url === SUBGRAPH_URL ? await findVercelOidcToken() : null
  return {
    url,
    headers: token ? { Authorization: `Bearer ${token}` } : undefined,
  }
}

const findVercelOidcToken = async () => {
  try {
    return await getVercelOidcToken()
  } catch {
    return null
  }
}
