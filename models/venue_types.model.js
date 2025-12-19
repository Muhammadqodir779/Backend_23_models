module.exports = (sequelize, DataTypes) => {
  const Venue_types = sequelize.define('Venue_types', {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    typesId: {
      type: DataTypes.INTEGER,
    },
    venueId: {
      type: DataTypes.INTEGER,
    },
  });
  Venue_types.associate = (models) => {
    Venue_types.belongsTo(models.Types, {
      foreignKey: 'typesId',
      as: 'types',
    });
    Venue_types.belongsTo(models.Venue, {
      foreignKey: 'venueId',
      as: 'venue',
    });
  };
  return Venue_types;
};
