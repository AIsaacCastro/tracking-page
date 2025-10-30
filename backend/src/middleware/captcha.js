const axios = require('axios');

/**
 * CAPTCHA verification middleware
 *
 * SECURITY NOTE: This middleware ALWAYS validates CAPTCHA in production.
 * Development bypass is ONLY available when:
 * 1. NODE_ENV is explicitly set to 'development'
 * 2. BYPASS_CAPTCHA_IN_DEV is explicitly set to 'true'
 *
 * This prevents client-side manipulation from bypassing CAPTCHA.
 */
const verifyCaptcha = async (req, res, next) => {
  const captchaToken = req.get('X-Captcha-Token');

  if (!captchaToken) {
    return res.status(400).json({
      success: false,
      message: 'CAPTCHA token is required'
    });
  }

  // DEVELOPMENT MODE BYPASS (backend only - cannot be manipulated by client)
  // This is separate from frontend mock mode and only works on the server
  const isDevelopment = process.env.NODE_ENV === 'development';
  const bypassInDev = process.env.BYPASS_CAPTCHA_IN_DEV === 'true';

  if (isDevelopment && bypassInDev && captchaToken === 'mock_token') {
    console.log('⚠️  CAPTCHA BYPASS ACTIVE - Development mode only');
    return next();
  }

  // PRODUCTION: Always validate CAPTCHA with Google
  try {
    const response = await axios.post(
      `https://www.google.com/recaptcha/api/siteverify`,
      null,
      {
        params: {
          secret: process.env.RECAPTCHA_SECRET_KEY,
          response: captchaToken
        }
      }
    );

    if (response.data.success) {
      next();
    } else {
      return res.status(400).json({
        success: false,
        message: 'CAPTCHA verification failed'
      });
    }
  } catch (error) {
    console.error('CAPTCHA verification error:', error.message);
    return res.status(500).json({
      success: false,
      message: 'Error verifying CAPTCHA'
    });
  }
};

module.exports = { verifyCaptcha };
