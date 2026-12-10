const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');

function buildUrl(path) {
  return `${API_BASE_URL}${path}`;
}

async function parseJsonSafe(response) {
  const text = await response.text();
  if (!text) return {};
  try {
    return JSON.parse(text);
  } catch {
    return {};
  }
}

/**
 * Fetches projects from GET /api/projects with optional category filter.
 */
export async function fetchProjects({ category = 'all', signal } = {}) {
  const params = new URLSearchParams();
  if (category && category !== 'all') {
    params.set('category', category);
  }

  const query = params.toString();
  const url = buildUrl(`/api/projects${query ? `?${query}` : ''}`);

  const response = await fetch(url, {
    method: 'GET',
    headers: { Accept: 'application/json' },
    signal,
  });

  const data = await parseJsonSafe(response);

  if (!response.ok) {
    throw new Error(
      data.error || `Failed to load projects (HTTP ${response.status})`
    );
  }

  return Array.isArray(data.projects) ? data.projects : [];
}

/**
 * Submits a project inquiry to POST /api/contact.
 */
export async function submitContactBrief(payload, { signal } = {}) {
  const response = await fetch(buildUrl('/api/contact'), {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
    },
    body: JSON.stringify(payload),
    signal,
  });

  const data = await parseJsonSafe(response);

  if (!response.ok) {
    throw new Error(
      data.error || `Unable to submit inquiry (HTTP ${response.status})`
    );
  }

  return data;
}
