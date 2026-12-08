const GITHUB_USERNAME = 'Vedant-Git-dev';

function decodeHtmlEntities(str = '') {
  return str
    .replace(/&amp;/g, '&')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

export function parsePinnedReposFromHtml(html, username = GITHUB_USERNAME) {
  const items = [];
  const blockRegex = /<li[^>]*pinned-item-list-item[\s\S]*?<\/li>/gi;
  const escapedUser = username.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const hrefRegex = new RegExp(`href="/${escapedUser}/([^"/?#]+)"`, 'i');
  const descRegex = /<p[^>]*pinned-item-desc[^>]*>([\s\S]*?)<\/p>/i;
  const langRegex = /itemprop="programmingLanguage"[^>]*>([^<]+)</i;

  let match;
  while ((match = blockRegex.exec(html)) !== null) {
    const block = match[0];
    const nameMatch = hrefRegex.exec(block);
    if (!nameMatch) continue;
    const name = decodeHtmlEntities(nameMatch[1]);
    if (items.some((item) => item.name === name)) continue;

    const descMatch = descRegex.exec(block);
    const langMatch = langRegex.exec(block);

    items.push({
      name,
      description: descMatch ? decodeHtmlEntities(descMatch[1].replace(/<[^>]+>/g, '')) : '',
      language: langMatch ? decodeHtmlEntities(langMatch[1]) : null,
      html_url: `https://github.com/${username}/${name}`,
    });
  }

  return items;
}

export async function fetchPinnedRepos(username = GITHUB_USERNAME) {
  const headers = {
    'User-Agent': 'Vedant-Portfolio-Sync/1.0',
    Accept: 'text/html,application/xhtml+xml,application/json',
  };

  const apiHeaders = {
    'User-Agent': 'Vedant-Portfolio-Sync/1.0',
    Accept: 'application/vnd.github+json',
  };
  if (typeof process !== 'undefined' && process.env?.GITHUB_TOKEN) {
    apiHeaders.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  }

  const [profileRes, reposRes] = await Promise.all([
    fetch(`https://github.com/${username}`, { headers }),
    fetch(`https://api.github.com/users/${username}/repos?per_page=100&sort=updated`, {
      headers: apiHeaders,
    }),
  ]);

  if (!profileRes.ok) {
    throw new Error(`GitHub profile fetch failed (${profileRes.status})`);
  }

  const profileHtml = await profileRes.text();
  const pinnedBase = parsePinnedReposFromHtml(profileHtml, username);

  let repoMap = new Map();
  if (reposRes.ok) {
    const apiRepos = await reposRes.json();
    if (Array.isArray(apiRepos)) {
      repoMap = new Map(apiRepos.map((repo) => [repo.name.toLowerCase(), repo]));
    }
  }

  const repos = pinnedBase.map((pin) => {
    const apiData = repoMap.get(pin.name.toLowerCase());
    return {
      name: apiData?.name || pin.name,
      description: apiData?.description || pin.description || '',
      language: apiData?.language || pin.language || null,
      stars: typeof apiData?.stargazers_count === 'number' ? apiData.stargazers_count : null,
      forks: typeof apiData?.forks_count === 'number' ? apiData.forks_count : null,
      topics: Array.isArray(apiData?.topics) ? apiData.topics : [],
      homepage: apiData?.homepage || '',
      html_url: apiData?.html_url || pin.html_url,
      updated_at: apiData?.updated_at || null,
    };
  });

  if (repos.length === 0) {
    throw new Error('No pinned repositories parsed from profile HTML');
  }

  return {
    username,
    source: 'github-live',
    fetchedAt: new Date().toISOString(),
    repos,
  };
}

export default async function handler(req, res) {
  if (req.method !== 'GET') {
    res.setHeader('Allow', 'GET');
    return res.status(405).json({ error: 'Method not allowed' });
  }

  try {
    const payload = await fetchPinnedRepos(GITHUB_USERNAME);
    res.setHeader('Cache-Control', 's-maxage=3600, stale-while-revalidate=86400');
    return res.status(200).json(payload);
  } catch (err) {
    return res.status(502).json({
      error: 'Unable to fetch pinned repositories',
      message: err.message,
    });
  }
}
