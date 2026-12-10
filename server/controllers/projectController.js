import Project from '../models/Project.js';
import AppError from '../utils/AppError.js';

const VALID_CATEGORIES = new Set(['fullstack', 'creative', 'systems']);

/**
 * GET /api/projects
 * Supports optional ?category=fullstack|creative|systems and ?featured=true|false.
 * Returns projects sorted with featured items first, then sortOrder ascending.
 */
export async function getProjects(req, res, next) {
  try {
    const filter = {};

    if (req.query.category && req.query.category !== 'all') {
      const normalizedCategory = String(req.query.category).trim().toLowerCase();
      if (!VALID_CATEGORIES.has(normalizedCategory)) {
        throw new AppError(
          `Unsupported category "${req.query.category}". Expected one of: fullstack, creative, systems.`,
          400
        );
      }
      filter.category = normalizedCategory;
    }

    if (req.query.featured !== undefined) {
      filter.featured = req.query.featured === 'true';
    }

    const projects = await Project.find(filter)
      .sort({ featured: -1, sortOrder: 1, createdAt: -1 })
      .lean();

    res.status(200).json({
      ok: true,
      count: projects.length,
      projects,
    });
  } catch (error) {
    next(error);
  }
}
