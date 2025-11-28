'use strict';

module.exports = (sequelize, DataTypes) => {
  const UserWord = sequelize.define('UserWord', {
    userId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    wordId: {
      type: DataTypes.INTEGER,
      allowNull: false
    },
    liked: {
      type: DataTypes.BOOLEAN,
      defaultValue: true
    }
  }, {
    tableName: 'user_words'
  });

  UserWord.associate = function(models) {
    UserWord.belongsTo(models.User, { foreignKey: 'userId' });
    UserWord.belongsTo(models.Word, { foreignKey: 'wordId' });
  };

  return UserWord;
};