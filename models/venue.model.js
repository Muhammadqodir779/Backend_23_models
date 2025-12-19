module.exports = (sequelize, DataTypes) => {
  const Venue = sequelize.define('Venue', {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    address: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    location: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    site: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    phone: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    schema: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    regionId: {
      type: DataTypes.INTEGER,
    },
    districtId: {
      type: DataTypes.INTEGER,
    },
  });
  Venue.associate = (models) => {
    Venue.belongsTo(models.Region, {
      foreignKey: 'regionId',
      as: 'region',
    });
    Venue.belongsTo(models.District, {
      foreignKey: 'districtId',
      as: 'district',
    });
    Venue.hasMany(models.Venue_types, {
      foreignKey: 'venueId',
      as: 'venue',
    });
    Venue.hasMany(models.Venue_photo, {
      foreignKey: 'venue_id',
      as: 'venue_photo_venue',
    });
    Venue.hasMany(models.Event, {
      foreignKey: 'venue_id',
      as: 'event_venue',
    });
    Venue.hasMany(models.Seat, {
      foreignKey: 'venue_Id',
      as: 'seat_venue',
    });
  };
  return Venue;
};
