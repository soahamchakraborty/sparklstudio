import crypto from "node:crypto";

const DEFAULT_OWNER = "soahamchakraborty";
const DEFAULT_REPO = "sparklstudio";
const DEFAULT_BRANCH = "main";
const DEFAULT_FILE_PATH = "public/studio-data.json";

function secureCompare(provided, expected) {
  const providedHash = crypto.createHash("sha256").update(String(provided)).digest();
  const expectedHash = crypto.createHash("sha256").update(String(expected)).digest();
  return crypto.timingSafeEqual(providedHash, expectedHash);
}

function validateStudioData(data) {
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    return "Data must be a JSON object.";
  }
  if (typeof data.statusBadge !== "string" || typeof data.nextSlotDate !== "string" || typeof data.lastUpdated !== "string") {
    return "Required string fields missing: statusBadge, nextSlotDate, lastUpdated.";
  }
  if (!Array.isArray(data.timeline) || !Array.isArray(data.projects) || !Array.isArray(data.offers)) {
    return "Required arrays missing: timeline, projects, offers.";
  }
  return null;
}

export default async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");

  if (req.method !== "POST") {
    return res.status(405).json({ ok: false, error: "Method not allowed. Use POST." });
  }

  const adminPasscode = process.env.ADMIN_PASSCODE;
  const githubToken = process.env.GITHUB_TOKEN;

  if (!adminPasscode || !githubToken) {
    return res.status(500).json({
      ok: false,
      error: "Server not configured. Add ADMIN_PASSCODE and GITHUB_TOKEN in Vercel Environment Variables and redeploy."
    });
  }

  let body = req.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ ok: false, error: "Invalid JSON request body." });
    }
  }

  const { action = "publish", passcode, data } = body || {};

  if (!passcode || !secureCompare(passcode, adminPasscode)) {
    return res.status(401).json({ ok: false, error: "Incorrect passcode." });
  }

  if (action === "verify") {
    return res.status(200).json({ ok: true, message: "Unlocked." });
  }

  if (action !== "publish") {
    return res.status(400).json({ ok: false, error: "Unsupported action." });
  }

  const validationError = validateStudioData(data);
  if (validationError) {
    return res.status(400).json({ ok: false, error: validationError });
  }

  const owner = process.env.GITHUB_OWNER || DEFAULT_OWNER;
  const repo = process.env.GITHUB_REPO || DEFAULT_REPO;
  const branch = process.env.GITHUB_BRANCH || DEFAULT_BRANCH;
  const filePath = process.env.STUDIO_DATA_PATH || DEFAULT_FILE_PATH;

  const encodedPath = filePath.split("/").map(encodeURIComponent).join("/");
  const apiUrl = `https://api.github.com/repos/${encodeURIComponent(owner)}/${encodeURIComponent(repo)}/contents/${encodedPath}`;
  const headers = {
    Authorization: `Bearer ${githubToken}`,
    Accept: "application/vnd.github+json",
    "X-GitHub-Api-Version": "2022-11-28",
    "User-Agent": "studiosparkl-live-editor"
  };

  try {
    // 1. Fetch existing file SHA (if present) so GitHub allows updating it
    let sha;
    const getRes = await fetch(`${apiUrl}?ref=${encodeURIComponent(branch)}`, { headers });
    if (getRes.ok) {
      const existing = await getRes.json();
      sha = existing.sha;
    } else if (getRes.status !== 404) {
      const errText = await getRes.text();
      return res.status(502).json({
        ok: false,
        error: `GitHub read failed (${getRes.status}): ${errText.slice(0, 200)}`
      });
    }

    // 2. Commit updated studio-data.json directly to main
    const content = Buffer.from(JSON.stringify(data, null, 2) + "\n", "utf8").toString("base64");
    const putBody = {
      message: `Update ${filePath} via Sparkl live editor`,
      content,
      branch,
      ...(sha ? { sha } : {})
    };

    const putRes = await fetch(apiUrl, {
      method: "PUT",
      headers: {
        ...headers,
        "Content-Type": "application/json"
      },
      body: JSON.stringify(putBody)
    });

    if (!putRes.ok) {
      const errText = await putRes.text();
      return res.status(502).json({
        ok: false,
        error: `GitHub commit failed (${putRes.status}): ${errText.slice(0, 200)}`
      });
    }

    const result = await putRes.json();
    return res.status(200).json({
      ok: true,
      commitSha: result.commit?.sha,
      commitUrl: result.commit?.html_url
    });
  } catch (err) {
    return res.status(502).json({
      ok: false,
      error: `Failed to reach GitHub API: ${err.message}`
    });
  }
}
