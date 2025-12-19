module.exports = (sequelize, DataTypes) => {
  const Ticket = sequelize.define('Ticket', {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    event_id: {
      type: DataTypes.INTEGER,
    },
    seat_id: {
      type: DataTypes.INTEGER,
    },
    price: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    service_fee: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    status_id: {
      type: DataTypes.INTEGER,
    },
    ticket_type: {
      type: DataTypes.INTEGER,
    },
  });
  Ticket.associate = (models) => {
    Ticket.belongsTo(models.Event, {
      foreignKey: 'event_id',
      as: 'event',
    });
    Ticket.belongsTo(models.Seat, {
      foreignKey: 'seat_id',
      as: 'seat',
    });
    Ticket.belongsTo(models.Ticket_status, {
      foreignKey: 'status_id',
      as: 'status',
    });
    Ticket.hasMany(models.Cart_item, {
      foreignKey: 'ticket_id',
      as: 'cart_item_ticket',
    });
  };

  return Ticket;
};
