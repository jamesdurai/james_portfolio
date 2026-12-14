import projectsData from '../data/projects.json';

const API_BASE_URL = (import.meta.env.VITE_API_BASE_URL || '').replace(/\/$/, '');
const USE_REMOTE_API = import.meta.env.VITE_USE_API === 'true';
const LOCAL_INQUIRIES_KEY = 'jd_digital_agency_inquiries';
const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const IS_LOCAL_JSON_MODE = !USE_REMOTE_API;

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

function getLocalProjects(category = 'all') {
  const normalized = String(category || 'all').trim().toLowerCase();
  const filtered =
    normalized === 'all'
      ? [...projectsData]
      : projectsData.filter(
          (item) => String(item.category).toLowerCase() === normalized
        );

  return filtered.sort((a, b) => {
    if (Boolean(a.featured) !== Boolean(b.featured)) {
      return a.featured ? -1 : 1;
    }
    return (a.sortOrder ?? 0) - (b.sortOrder ?? 0);
  });
}

function saveLocalInquiry(payload) {
  const name = String(payload?.name || '').trim();
  const email = String(payload?.email || '').trim().toLowerCase();
  const message = String(payload?.message || '').trim();

  if (name.length < 2) {
    throw new Error('Please enter your name (at least 2 characters).');
  }
  if (!EMAIL_REGEX.test(email)) {
    throw new Error('Please provide a valid work email address.');
  }
  if (message.length < 10) {
    throw new Error('Please include a brief description of at least 10 characters.');
  }

  const record = {
    id: `local_${Date.now().toString(36)}`,
    name,
    email,
    projectType: payload?.projectType || 'Interactive Flagship',
    budget: payload?.budget || '$15k – $30k',
    message,
    receivedAt: new Date().toISOString(),
  };

  try {
    const existing = JSON.parse(localStorage.getItem(LOCAL_INQUIRIES_KEY) || '[]');
    const next = Array.isArray(existing) ? [...existing, record] : [record];
    localStorage.setItem(LOCAL_INQUIRIES_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota / private mode restrictions
  }

  return {
    ok: true,
    id: record.id,
    receivedAt: record.receivedAt,
    emailDispatched: false,
    message: `Brief saved locally (${record.id}). Ready for backend hookup anytime.`,
  };
}

/**
 * Fetches projects from local JSON by default (no backend required),
 * or from GET /api/projects when VITE_USE_API=true.
 */
export async function fetchProjects({ category = 'all', signal } = {}) {
  if (IS_LOCAL_JSON_MODE) {
    await new Promise((resolve, reject) => {
      const timer = window.setTimeout(resolve, 180);
      signal?.addEventListener(
        'abort',
        () => {
          window.clearTimeout(timer);
          reject(new DOMException('Aborted', 'AbortError'));
        },
        { once: true }
      );
    });
    return getLocalProjects(category);
  }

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
 * Saves contact inquiry locally in JSON/localStorage mode by default,
 * or posts to POST /api/contact when VITE_USE_API=true.
 */
export async function submitContactBrief(payload, { signal } = {}) {
  if (IS_LOCAL_JSON_MODE) {
    await new Promise((resolve) => window.setTimeout(resolve, 300));
    return saveLocalInquiry(payload);
  }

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
