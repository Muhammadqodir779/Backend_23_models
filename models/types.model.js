module.exports = (sequelize, DataTypes) => {
  const Types = sequelize.define('Types', {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
  });
  Types.associate = (models) => {
    Types.hasMany(models.Venue_types, {
      foreignKey: 'typesId',
      as: 'venue_types_types',
    });
  };
  return Types;
};
