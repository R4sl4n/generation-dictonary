const jwt = require('jsonwebtoken');
const formatResponse = require('../utlis/formatResponse');

function verifyAccessToken(req, res, next) {
  try {
    const accessToken = req.header.authorization?.split(' ')[1];

    if (!accessToken) {
      return res.status(401).json(formatResponse(401, 'Требуется токен доступа'));
    }

    const { user } = jwt.verify(accessToken, process.env.SECRET_ACCESS_TOKEN);
    res.locals.user = user;
    next();
  } catch (error) {
    res
      .status(403)
      .json(formatResponse(403, 'Токен не действителен', null, error.message));
  }
}
module.exports = verifyAccessToken;
