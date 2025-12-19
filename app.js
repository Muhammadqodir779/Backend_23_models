const express = require('express');
const dotenv = require('dotenv');
const { sequelize } = require('./models');
const adminRoutes = require('./routes/admin.route');
const typeRoutes = require('./routes/type.route');
const venue_typesRoutes = require('./routes/venue_types.route');
const venue_photoRoutes = require('./routes/venue_photo.route');
const langRoutes = require('./routes/lang.route');
const regionRoutes = require('./routes/region.route');
const districtRoutes = require('./routes/district.routes');
const venueRoutes = require('./routes/venue.route');
const human_categoryRoutes = require('./routes/human_category.route');
const event_typeRoutes = require('./routes/event_type.route');
const eventRoutes = require('./routes/event.route');
const seatRoutes = require('./routes/seat.route');
const seat_typeRoutes = require('./routes/seat_type.route');
const ticket_statusRoutes = require('./routes/ticket_status.route');
const ticketRoutes = require('./routes/ticket.route');
const customerRoutes = require('./routes/customer.route');
const customer_addressRoutes = require('./routes/customer_address.route');
const customer_cartRoutes = require('./routes/customer_cart.route');
const cartRoutes = require('./routes/cart.route');
const cart_itemRoutes = require('./routes/cart_item.route');
const bookingRoutes = require('./routes/booking.route');
const payment_methodRoutes = require('./routes/payment_method.route');
const delivery_methodRoutes = require('./routes/delivery_method.route');
const setupSwagger = require('./swagger/swagger');
const cors = require('cors');
dotenv.config();

const app = express();

app.use(express.json());
app.use(
  cors({
    origin: '*',
  })
);

setupSwagger(app);

// adminRoutes --------<

app.use('/api', adminRoutes);

// typeRoutes ---------<

app.use('/api', typeRoutes);

// venue_typesRoutes --<

app.use('/api', venue_typesRoutes);

// venue_photoRoutes --<

app.use('/api', venue_photoRoutes);

// langRoutes ---------<

app.use('/api', langRoutes);

// regionRoutes -------<

app.use('/api', regionRoutes);

// districtRoutes -----<

app.use('/api', districtRoutes);

// venueRoutes --------<

app.use('/api', venueRoutes);

// human_categoryRoutes<

app.use('/api', human_categoryRoutes);

// event_typeRoutes ---<

app.use('/api', event_typeRoutes);

// eventRoutes --------<

app.use('/api', eventRoutes);

// seatRoutes ---------<

app.use('/api', seatRoutes);

// seat_typeRoutes ----<

app.use('/api', seat_typeRoutes);

// ticket_statusRoutes <

app.use('/api', ticket_statusRoutes);

// ticketRoutes ------<

app.use('/api', ticketRoutes);

// customerRoutes ----<

app.use('/api', customerRoutes);

// customer_addressRoutes<

app.use('/api', customer_addressRoutes);

// customer_cartRoutes<

app.use('/api', customer_cartRoutes);

// cartRoutes --------<

app.use('/api', cartRoutes);

// cart_itemRoutes ---<

app.use('/api', cart_itemRoutes);

// bookingRoutes -----<

app.use('/api', bookingRoutes);

// payment_methodRoutes<

app.use('/api', payment_methodRoutes);

// delivery_methodRoutes<

app.use('/api', delivery_methodRoutes);

const PORT = process.env.PORT || 4004;

sequelize.sync().then(() => {
  app.listen(PORT, () => {
    console.log(`Server is running on ${PORT}`);
  });
});
