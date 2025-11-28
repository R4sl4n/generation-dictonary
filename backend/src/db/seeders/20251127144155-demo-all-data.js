'use strict';

const bcrypt = require('bcrypt');

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {

  try {
    await queryInterface.bulkDelete('user_words', null, {});
  } catch (err) {
    console.log('⚠️  Таблица user_words еще не существует, пропускаем...');
  }


    await queryInterface.bulkDelete('user_words', null, {});
    await queryInterface.bulkDelete('words', null, {});
    await queryInterface.bulkDelete('users', null, {});
    await queryInterface.bulkDelete('generations', null, {});

    // 2. Создаем поколения и получаем их ID автоматически
    const generationsData = await queryInterface.bulkInsert(
      'generations',
      [
        {
          name: 'Зумеры',
          description: 'Поколение Z (1997-2012)',
          color: '#EF4444',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          name: 'Миллениалы',
          description: 'Поколение Y (1981-1996)',
          color: '#10B981',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          name: 'Бумеры',
          description: 'Поколение X (1965-1980)',
          color: '#3B82F6',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ],
      { returning: true },
    );

    // 3. Получаем реальные ID из базы данных
    const [generations] = await queryInterface.sequelize.query(
      `SELECT id, name FROM generations ORDER BY id;`,
    );

    const zoomersId = generations.find((g) => g.name === 'Зумеры').id;
    const millennialsId = generations.find((g) => g.name === 'Миллениалы').id;
    const boomersId = generations.find((g) => g.name === 'Бумеры').id;

    // 4. Создаем пользователей
    const hashedPasswordAdmin = await bcrypt.hash('admin123', 10);
    const hashedPasswordUser = await bcrypt.hash('test123', 10);

    await queryInterface.bulkInsert(
      'users',
      [
        {
          name: 'Admin',
          email: 'admin@example.com',
          password: hashedPasswordAdmin,
          role: 'admin',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          name: 'Тестовый Пользователь',
          email: 'test@example.com',
          password: hashedPasswordUser,
          role: 'user',
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ],
      {},
    );

    // 5. Получаем реальные ID пользователей
    const [users] = await queryInterface.sequelize.query(
      `SELECT id, email FROM users ORDER BY id;`,
    );

    const adminId = users.find((u) => u.email === 'admin@example.com').id;
    const userId = users.find((u) => u.email === 'test@example.com').id;

    // 6. Создаем слова с реальными ID
    await queryInterface.bulkInsert(
      'words',
      [
        {
          word: 'Кринж',
          definition: 'Чувство неловкости и стыда за действия другого человека',
          example: 'Этот танец - просто кринж!',
          generationId: zoomersId,
          authorId: adminId,
          status: 'approved',
          likesCount: 15,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          word: 'Хайп',
          definition: 'Шумиха, ажиотаж вокруг чего-либо',
          example: 'Вокруг нового айфона всегда хайп',
          generationId: zoomersId,
          authorId: adminId,
          status: 'approved',
          likesCount: 12,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          word: 'Селфи',
          definition: 'Фотография самого себя',
          example: 'Сделал селфи на фоне гор',
          generationId: millennialsId,
          authorId: userId,
          status: 'approved',
          likesCount: 8,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          word: 'Флекс',
          definition: 'Показное хвастовство',
          example: 'Он постоянно флексит новыми покупками',
          generationId: zoomersId,
          authorId: adminId,
          status: 'approved',
          likesCount: 20,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          word: 'Чилить',
          definition: 'Расслабляться, отдыхать',
          example: 'Сегодня просто чилю дома',
          generationId: zoomersId,
          authorId: userId,
          status: 'approved',
          likesCount: 18,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
        {
          word: 'Токсик',
          definition: 'Токсичный человек или поведение',
          example: 'Этот чат слишком токсик',
          generationId: zoomersId,
          authorId: adminId,
          status: 'pending',
          likesCount: 5,
          createdAt: new Date(),
          updatedAt: new Date(),
        },
      ],
      {},
    );

    console.log('✅ Тестовые данные успешно добавлены!');
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.bulkDelete('user_words', null, {});
    await queryInterface.bulkDelete('words', null, {});
    await queryInterface.bulkDelete('users', null, {});
    await queryInterface.bulkDelete('generations', null, {});
  },
};
