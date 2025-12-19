module.exports = (sequelize, DataTypes) => {
  const Region = sequelize.define('Region', {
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
  Region.associate = (models) => {
    Region.hasMany(models.District, {
      foreignKey: 'regionId',
      as: 'district_region',
    });
    Region.hasMany(models.Venue, {
      foreignKey: 'regionId',
      as: 'venue_region',
    });
    Region.hasMany(models.Customer_address, {
      foreignKey: 'region_id',
      as: 'customer_address_region',
    });
  };
  return Region;
};
