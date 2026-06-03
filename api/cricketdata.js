const CRICKETDATA_URL = "https://api.cricapi.com/v1/currentMatches"

module.exports = async function handler(request, response) {
  if (request.method !== "GET") {
    response.setHeader("Allow", "GET")
    return response.status(405).json({ error: "Method not allowed" })
  }

  const apiKey = process.env.CRICKETDATA_API_KEY
  if (!apiKey) {
    return response.status(500).json({ error: "CricketData API key is not configured" })
  }

  const upstream = new URL(CRICKETDATA_URL)
  upstream.searchParams.set("apikey", apiKey)
  upstream.searchParams.set("offset", request.query.offset || "0")

  try {
    const upstreamResponse = await fetch(upstream, {
      headers: {
        accept: "application/json",
        "user-agent": "Briefly/1.0 live-scores",
      },
    })
    const body = await upstreamResponse.text()
    let safeBody = body
    let contentType = upstreamResponse.headers.get("content-type") || "application/json"

    try {
      const payload = JSON.parse(body)
      if (payload && typeof payload === "object" && !Array.isArray(payload)) {
        delete payload.apikey
      }
      safeBody = JSON.stringify(payload)
      contentType = "application/json; charset=utf-8"
    } catch {
      safeBody = body
    }

    response.setHeader("Content-Type", contentType)
    response.setHeader("Cache-Control", "s-maxage=20, stale-while-revalidate=40")
    return response.status(upstreamResponse.status).send(safeBody)
  } catch (error) {
    return response.status(502).json({
      error: error instanceof Error ? error.message : "CricketData request failed",
    })
  }
}
