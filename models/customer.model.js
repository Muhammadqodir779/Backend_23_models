module.exports = (sequelize, DataTypes) => {
  const Customer = sequelize.define('Customer', {
    id: {
      type: DataTypes.INTEGER,
      autoIncrement: true,
      primaryKey: true,
    },
    first_name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    last_name: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    phone: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    hashed_password: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    email: {
      type: DataTypes.STRING,
      unique: true,
      allowNull: false,
      validate: {
        isEmail: true,
      },
    },
    birth_date: {
      type: DataTypes.STRING,
      allowNull: false,
    },
    gender: {
      type: DataTypes.ENUM('male', 'female'),
      allowNull: false,
    },
    lang_id: {
      type: DataTypes.INTEGER,
    },
    hashed_refresh_token: {
      type: DataTypes.INTEGER,
    },
  });
  Customer.associate = (models) => {
    Customer.hasMany(models.Customer_address, {
      foreignKey: 'customer_id',
      as: 'customer_address_customer',
    });
    Customer.hasMany(models.Customer_cart, {
      foreignKey: 'customer_id',
      as: 'customer_cart_customer',
    });
    Customer.hasMany(models.Cart, {
      foreignKey: 'customer_id',
      as: 'cart_customerId',
    });
    Customer.belongsTo(models.Lang, {
      foreignKey: 'lang_id',
      as: 'lang',
    });
  };
  return Customer;
};
