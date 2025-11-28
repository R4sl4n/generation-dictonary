'use strict';

module.exports = (sequelize, DataTypes) => {
  const Generation = sequelize.define('Generation', {
    name: {
      type: DataTypes.STRING,
      allowNull: false,
      unique: true
    },
    description: {
      type: DataTypes.TEXT
    },
    color: {
      type: DataTypes.STRING,
      defaultValue: '#3B82F6'
    }
  }, {
    tableName: 'generations'
  });

  Generation.associate = function(models) {
    Generation.hasMany(models.Word, {
      foreignKey: 'generationId',
      as: 'words'
    });
  };

  return Generation;
};