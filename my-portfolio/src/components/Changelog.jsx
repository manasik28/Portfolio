import { useEffect, useState } from "react";

const GITHUB_USER = "manasik28";
const GITHUB_REPO = "Portfolio";

export default function Changelog() {
  const [commits, setCommits] = useState([]);
  const [total, setTotal] = useState(null);
  const [status, setStatus] = useState("loading"); // loading | live | offline

  useEffect(() => {
    let cancelled = false;

    async function load() {
      try {
        const base = `https://api.github.com/repos/${GITHUB_USER}/${GITHUB_REPO}/commits`;

        const recentRes = await fetch(`${base}?per_page=6`);
        if (!recentRes.ok) throw new Error("repo not found or rate-limited");
        const recent = await recentRes.json();

        // GitHub has no direct "commit count" field — derive it from
        // the last-page number in the Link header of a 1-per-page request.
        const countRes = await fetch(`${base}?per_page=1`);
        const link = countRes.headers.get("Link");
        let totalCount = recent.length;
        if (link) {
          const match = link.match(/&page=(\d+)>; rel="last"/);
          if (match) totalCount = parseInt(match[1], 10);
        }

        if (!cancelled) {
          setCommits(recent);
          setTotal(totalCount);
          setStatus("live");
        }
      } catch {
        if (!cancelled) setStatus("offline");
      }
    }

    load();
    return () => { cancelled = true; };
  }, []);

  return (
    <section id="changelog" className="max-w-4xl mx-auto p-10">
      <div className="flex items-end justify-between mb-6">
        <h2 className="text-3xl font-bold">Changelog</h2>
        <div className="text-right">
          <p className="text-xs font-mono text-muted">total commits</p>
          <p className="text-xl font-bold text-accent">{total ?? "—"}</p>
        </div>
      </div>

      <div className="border border-border rounded-lg p-5 font-mono text-xs leading-6 text-muted">
        {status === "loading" && <p>Loading…</p>}
        {status === "offline" && (
          <p>Couldn't reach GitHub — set GITHUB_USER / GITHUB_REPO to a public repo, or you've hit the rate limit.</p>
        )}
        {status === "live" &&
          commits.map((c) => (
            <div key={c.sha}>
              <span>[{new Date(c.commit.author.date).toISOString().slice(0, 10)}]</span>{" "}
              <span className="text-accent">{c.sha.slice(0, 7)}</span>{" "}
              {c.commit.message.split("\n")[0]}
            </div>
          ))}
      </div>
    </section>
  );
}
