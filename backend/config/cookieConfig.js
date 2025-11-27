// Настройки для куков
module.exports = {
    httpOnly: true, // Защита от XSS атак
    maxAge: 1000 * 60 * 60 * 24, // 24 часа
};