const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Admin = require('./admin.model')(sequelize, DataTypes);
const Types = require('./types.model')(sequelize, DataTypes);
const Venue_types = require('./venue_types.model')(sequelize, DataTypes);
const Venue_photo = require('./venue_photo.model')(sequelize, DataTypes);
const Lang = require('./lang.model')(sequelize, DataTypes);
const Region = require('./region.model')(sequelize, DataTypes);
const District = require('./district.model')(sequelize, DataTypes);
const Venue = require('./venue.model')(sequelize, DataTypes);
const Human_category = require('./human_category.model')(sequelize, DataTypes);
const Event_type = require('./event_type.model')(sequelize, DataTypes);
const Event = require('./event.model')(sequelize, DataTypes);
const Seat = require('./seat.model')(sequelize, DataTypes);
const Seat_type = require('./seat_type.model')(sequelize, DataTypes);
const Ticket_status = require('./ticket_status.model')(sequelize, DataTypes);
const Ticket = require('./ticket.model')(sequelize, DataTypes);
const Customer = require('./customer.model')(sequelize, DataTypes);
const Customer_address = require('./customer_adress.model')(
  sequelize,
  DataTypes
);
const Customer_cart = require('./customer_cart.model')(sequelize, DataTypes);
const Cart = require('./cart.model')(sequelize, DataTypes);
const Cart_item = require('./cart_item.model')(sequelize, DataTypes);
const Booking = require('./booking.model')(sequelize, DataTypes);
const Payment_method = require('./payment_method.model')(sequelize, DataTypes);
const Delivery_method = require('./delivery_method.model')(
  sequelize,
  DataTypes
);

Venue_types.associate(sequelize.models);
Venue_photo.associate(sequelize.models);
Types.associate(sequelize.models);
Region.associate(sequelize.models);
District.associate(sequelize.models);
Venue.associate(sequelize.models);
Human_category.associate(sequelize.models);
Event_type.associate(sequelize.models);
Lang.associate(sequelize.models);
Event.associate(sequelize.models);
Seat.associate(sequelize.models);
Seat_type.associate(sequelize.models);
Ticket_status.associate(sequelize.models);
Ticket.associate(sequelize.models);
Customer.associate(sequelize.models);
Customer_address.associate(sequelize.models);
Customer_cart.associate(sequelize.models);
Cart.associate(sequelize.models);
Cart_item.associate(sequelize.models);
Booking.associate(sequelize.models);
Payment_method.associate(sequelize.models);
Delivery_method.associate(sequelize.models);

module.exports = {
  Admin,
  Types,
  Venue_types,
  Venue_photo,
  Lang,
  Region,
  District,
  Venue,
  Human_category,
  Event_type,
  Event,
  Seat,
  Seat_type,
  Ticket_status,
  Ticket,
  Customer,
  Customer_address,
  Customer_cart,
  Cart,
  Cart_item,
  Booking,
  Payment_method,
  Delivery_method,
  sequelize,
};
