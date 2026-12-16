// @vitest-environment node
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest"

import { fetchFromSubgraph, SubgraphError } from "./subgraph"

const getVercelOidcToken = vi.hoisted(() => vi.fn())
vi.mock("@vercel/oidc", () => ({ getVercelOidcToken }))

const request = {
  query: "query RolesMod($id: ID!) { rolesModifier(id: $id) { address } }",
  variables: { id: "eth:0x16b141d0f9fc710b809c64f7b3aa4e94851910d2" },
  operationName: "RolesMod",
}

const fetchMock = vi.fn<typeof fetch>()

beforeEach(() => {
  vi.stubGlobal("fetch", fetchMock)
  getVercelOidcToken.mockResolvedValue("oidc-token")
})

afterEach(() => {
  vi.unstubAllGlobals()
  vi.unstubAllEnvs()
  vi.resetAllMocks()
})

const lastRequest = () => {
  const [url, init] = fetchMock.mock.calls.at(-1)!
  return { url, headers: init?.headers as Record<string, string> }
}

describe("fetchFromSubgraph", () => {
  it("returns the data of a successful query", async () => {
    fetchMock.mockResolvedValue(
      Response.json({ data: { rolesModifier: { address: "0x16b1" } } })
    )

    await expect(fetchFromSubgraph(request)).resolves.toEqual({
      rolesModifier: { address: "0x16b1" },
    })
  })

  it("throws with the status and an excerpt of the body when the response is not ok", async () => {
    const html = `<html>\n<head><title>404 Not Found</title></head>\n<body>${"x".repeat(500)}</body>\n</html>`
    fetchMock.mockResolvedValue(new Response(html, { status: 404 }))

    const error = await fetchFromSubgraph(request).catch((e) => e)

    expect(error).toBeInstanceOf(SubgraphError)
    expect(error.status).toBe(404)
    expect(error.message).toMatch(
      /^Indexer request failed with HTTP 404: <html> <head><title>404 Not Found<\/title><\/head>/
    )
    expect(error.message.length).toBeLessThan(260)
  })

  it("throws when a successful response is not JSON", async () => {
    fetchMock.mockResolvedValue(new Response("<html></html>", { status: 200 }))

    await expect(fetchFromSubgraph(request)).rejects.toThrow(
      "Indexer returned a response that is not JSON: <html></html>"
    )
  })

  it("throws when the gateway cannot be reached", async () => {
    fetchMock.mockRejectedValue(new TypeError("fetch failed"))

    await expect(fetchFromSubgraph(request)).rejects.toThrow(
      new SubgraphError("Indexer request failed: fetch failed")
    )
  })

  it("throws the first GraphQL error", async () => {
    fetchMock.mockResolvedValue(
      Response.json({ errors: [{ message: "Unknown field" }] })
    )

    await expect(fetchFromSubgraph(request)).rejects.toThrow("Unknown field")
  })

  it("throws when the query returns no data", async () => {
    fetchMock.mockResolvedValue(Response.json({}))

    await expect(fetchFromSubgraph(request)).rejects.toThrow(
      "Query returned no data"
    )
  })

  it("authenticates with the Vercel OIDC token at the production gateway", async () => {
    fetchMock.mockResolvedValue(Response.json({ data: {} }))

    await fetchFromSubgraph(request)

    const { url, headers } = lastRequest()
    expect(url).toBe("https://indexer.zodiac.eco/subgraph")
    expect(headers.Authorization).toBe("Bearer oidc-token")
    expect(headers["X-Api-Key"]).toBeUndefined()
  })

  it("sends no Authorization header without an OIDC token", async () => {
    getVercelOidcToken.mockRejectedValue(new Error("no token"))
    fetchMock.mockResolvedValue(Response.json({ data: {} }))

    await fetchFromSubgraph(request)

    expect(lastRequest().headers.Authorization).toBeUndefined()
  })

  it("uses the configured endpoint and API key in development", async () => {
    vi.stubEnv("NODE_ENV", "development")
    vi.stubEnv("SUBGRAPH_URL", "https://staging.example/subgraph")
    vi.stubEnv("SUBGRAPH_API_KEY", "dev-key")
    fetchMock.mockResolvedValue(Response.json({ data: {} }))

    await fetchFromSubgraph(request)

    const { url, headers } = lastRequest()
    expect(url).toBe("https://staging.example/subgraph")
    expect(headers["X-Api-Key"]).toBe("dev-key")
    expect(headers.Authorization).toBeUndefined()
  })

  it("does not send the OIDC token to a custom endpoint", async () => {
    vi.stubEnv("NODE_ENV", "development")
    vi.stubEnv("SUBGRAPH_URL", "https://staging.example/subgraph")
    fetchMock.mockResolvedValue(Response.json({ data: {} }))

    await fetchFromSubgraph(request)

    expect(lastRequest().headers.Authorization).toBeUndefined()
  })

  it("ignores the endpoint and API key outside development", async () => {
    vi.stubEnv("NODE_ENV", "production")
    vi.stubEnv("SUBGRAPH_URL", "https://staging.example/subgraph")
    vi.stubEnv("SUBGRAPH_API_KEY", "dev-key")
    fetchMock.mockResolvedValue(Response.json({ data: {} }))

    await fetchFromSubgraph(request)

    const { url, headers } = lastRequest()
    expect(url).toBe("https://indexer.zodiac.eco/subgraph")
    expect(headers["X-Api-Key"]).toBeUndefined()
    expect(headers.Authorization).toBe("Bearer oidc-token")
  })
})
