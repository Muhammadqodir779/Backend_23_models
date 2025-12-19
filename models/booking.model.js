module.exports = (sequelize, DataTypes) => {
  const Booking = sequelize.define('Booking', {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    cart_id: {
      type: DataTypes.INTEGER,
    },
    createdAt: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    finishedAt: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    payment_method_id: {
      type: DataTypes.INTEGER,
    },
    delivery_method_id: {
      type: DataTypes.INTEGER,
    },
    discount_coupon_id: {
      type: DataTypes.INTEGER,
    },
    status_id: {
      type: DataTypes.INTEGER,
    },
  });

  Booking.associate = (models) => {
    Booking.belongsTo(models.Cart, {
      foreignKey: 'cart_id',
      as: 'cart',
    });
    Booking.belongsTo(models.Payment_method, {
      foreignKey: 'payment_method_id',
      as: 'payment_method',
    });
    // Booking.belongsTo(models.Delivery_method, {
    //   foreignKey: 'delivery_method_id',
    //   as: 'delivery_method',
    // });
  };

  return Booking;
};
