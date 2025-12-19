module.exports = (sequelize, DataTypes) => {
  const Venue_photo = sequelize.define('Venue_photo', {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    url: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    venue_id: {
      type: DataTypes.INTEGER,
    },
  });
  Venue_photo.associate = (models) => {
    Venue_photo.belongsTo(models.Venue, {
      foreignKey: 'venue_id',
      as: 'venue_photo_venue',
    });
  };
  return Venue_photo;
};
