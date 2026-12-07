import { profile } from "@/lib/profile";

type GhRepo = {
  name: string;
  html_url: string;
  description: string | null;
  fork: boolean;
};

function displayText(value: string): string {
  return value.replaceAll("\u2014", "-").replaceAll("\u2013", "-");
}

function isRepo(value: unknown): value is GhRepo {
  if (!value || typeof value !== "object") return false;
  const repo = value as GhRepo;
  return typeof repo.name === "string" && typeof repo.html_url === "string";
}

async function loadRepos(username: string): Promise<GhRepo[] | null> {
  try {
    const res = await fetch(
      `https://api.github.com/users/${encodeURIComponent(username)}/repos?sort=updated&per_page=8&type=owner`,
      {
        headers: {
          Accept: "application/vnd.github+json",
          "User-Agent": "mrbilton.com",
          "X-GitHub-Api-Version": "2022-11-28",
        },
        next: { revalidate: 3600 },
        signal: AbortSignal.timeout(4000),
      },
    );
    if (!res.ok) return null;
    const data: unknown = await res.json();
    if (!Array.isArray(data)) return null;
    return data.filter(isRepo).filter((repo) => !repo.fork).slice(0, 4);
  } catch {
    return null;
  }
}

export async function GitHubActivity() {
  const github = profile.building.github;
  const repos = await loadRepos(github.username);
  const failed = repos === null;

  return (
    <article className="panel" aria-labelledby="github-heading">
      <h3 id="github-heading" className="panel-title">
        {github.heading}
      </h3>
      <p className="panel-copy">{github.intro}</p>
      <a
        className="text-link"
        href={github.href}
        target="_blank"
        rel="me noreferrer"
      >
        {github.linkLabel}
      </a>

      {failed ? <p className="panel-note">{github.error}</p> : null}

      {!failed && repos.length === 0 ? (
        <p className="panel-note">{github.empty}</p>
      ) : null}

      {!failed && repos.length > 0 ? (
        <ul className="repo-list">
          {repos.map((repo) => (
            <li key={repo.html_url}>
              <a href={repo.html_url} target="_blank" rel="noreferrer">
                <span className="repo-name">{displayText(repo.name)}</span>
                {repo.description ? (
                  <span className="repo-desc">{displayText(repo.description)}</span>
                ) : null}
              </a>
            </li>
          ))}
        </ul>
      ) : null}
    </article>
  );
}
