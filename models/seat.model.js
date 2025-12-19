module.exports = (sequelize, DataTypes) => {
  const Seat = sequelize.define('Seat', {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    sector: {
      type: DataTypes.INTEGER,
    },
    row_number: {
      type: DataTypes.INTEGER,
    },
    number: {
      type: DataTypes.INTEGER,
    },
    venue_Id: {
      type: DataTypes.INTEGER,
    },
    seat_type_id: {
      type: DataTypes.INTEGER,
    },
    location_in_schema: {
      type: DataTypes.STRING,
    },
  });
  Seat.associate = (models) => {
    Seat.belongsTo(models.Venue, {
      foreignKey: 'venue_Id',
      as: 'venueID',
    });
    Seat.belongsTo(models.Seat_type, {
      foreignKey: 'seat_type_id',
      as: 'seat_type',
    });
  };

  return Seat;
};
