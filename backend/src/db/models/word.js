'use strict';

module.exports = (sequelize, DataTypes) => {
  const Word = sequelize.define('Word', {
    word: {
      type: DataTypes.STRING,
      allowNull: false
    },
    definition: {
      type: DataTypes.TEXT,
      allowNull: false
    },
    example: {
      type: DataTypes.TEXT
    },
    status: {
      type: DataTypes.ENUM('pending', 'approved', 'rejected'),
      defaultValue: 'pending'
    },
    likesCount: {
      type: DataTypes.INTEGER,
      defaultValue: 0
    }
  }, {
    tableName: 'words'
  });

  Word.associate = function(models) {
    // Связь с поколением
    Word.belongsTo(models.Generation, {
      foreignKey: 'generationId',
      as: 'generation'
    });

    // Связь с автором
    Word.belongsTo(models.User, {
      foreignKey: 'authorId',
      as: 'author'
    });

    // Связь с пользователями через лайки
    Word.belongsToMany(models.User, {
      through: models.UserWord,
      foreignKey: 'wordId',
      as: 'likedByUsers'
    });
  };

  return Word;
};