// Only read the public repository. Never pass visitor credentials to GitHub.
export default async function handler(_req, res) {
  let stars = null
  try {
    const upstream = await fetch("https://api.github.com/repos/minh-kendo25/Fragma-UI", {
      headers: { "User-Agent": "Fragma-UI" },
      signal: AbortSignal.timeout(4000),
    })
    if (upstream.ok) {
      const info = await upstream.json()
      if (info.private === false && Number.isSafeInteger(info.stargazers_count)) {
        stars = info.stargazers_count
      }
    }
  } catch {
    // The gallery remains usable when the public GitHub API is unavailable.
  }
  res.setHeader("Cache-Control", "public, max-age=60, s-maxage=600, stale-while-revalidate=900")
  res.status(200).json({ stars })
}
