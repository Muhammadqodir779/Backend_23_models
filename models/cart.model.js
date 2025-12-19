module.exports = (sequelize, DataTypes) => {
  const Cart = sequelize.define('Cart', {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    customer_id: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    createdAt: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    finishedAt: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    status_id: {
      type: DataTypes.INTEGER,
    },
  });

  Cart.associate = (models) => {
    Cart.belongsTo(models.Customer, {
      foreignKey: 'customer_id',
      as: 'customer',
    });
    Cart.hasMany(models.Cart_item, {
      foreignKey: 'cart_id',
      as: 'cart_item_cart',
    });
    // Cart.hasMany(models.Booking, {
    //   foreignKey: 'cart_id',
    //   as: 'booking_cart',
    // });
  };

  return Cart;
};
