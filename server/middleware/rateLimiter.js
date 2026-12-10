import rateLimit from 'express-rate-limit';

/**
 * Protects POST /api/contact from spam/abuse: max 5 submissions per 15 minutes per IP.
 */
export const contactRateLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 5,
  standardHeaders: 'draft-7',
  legacyHeaders: false,
  handler: (_req, res) => {
    res.status(429).json({
      ok: false,
      error:
        'Rate limit exceeded: maximum 5 contact inquiries every 15 minutes. Please try again later.',
    });
  },
});
