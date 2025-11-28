'use strict';
const bcrypt = require('bcrypt');

module.exports = (sequelize, DataTypes) => {
  const User = sequelize.define('User', {
    name: {
      type: DataTypes.STRING,
      allowNull: false
    },
    email: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
    },
    password: {
      type: DataTypes.STRING,
      allowNull: false
    },
    role: {
      type: DataTypes.ENUM('user', 'admin'),
      defaultValue: 'user'
    }
  }, {
    tableName: 'users',
    hooks: {
      beforeCreate: async (user) => {
        if (user.password) {
          user.password = await bcrypt.hash(user.password, 10);
        }
      }
    }
  });

  User.associate = function(models) {
    // Связь с Word через UserWord (лайки)
    User.belongsToMany(models.Word, {
      through: models.UserWord,
      foreignKey: 'userId',
      as: 'likedWords'
    });

    // Связь с созданными словами
    User.hasMany(models.Word, {
      foreignKey: 'authorId',
      as: 'createdWords'
    });
  };

  return User;
};