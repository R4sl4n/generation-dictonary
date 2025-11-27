const jwt = require('jsonwebtoken');
const formatResponse = require('../utlis/formatResponse');

function verifyRefreshToken(req, res, next) {
  try {
    const { refreshToken } = req.cookies;

    if (!refreshToken) {
      return res.status(401).json(formatResponse(401, 'Требуется refresh токен'));
    }

    const { user } = jwt.verify(refreshToken, process.env.SECRET_REFRESH_TOKEN);
    res.locals.user = user;
    next();
  } catch (error) {
    res
      .status(401)
      .clearCookie('refreshToken')
      .json(formatResponse(401, 'Недействительный refresh токен', null, error.message));
  }
}
module.exports = verifyRefreshToken;
