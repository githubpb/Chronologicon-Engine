require('dotenv').config();
const express = require('express');
const bodyParser = require('body-parser');

const ingestRoutes = require('./routes/ingest');
const timelineRoutes = require('./routes/timeline');
const eventsRoutes = require('./routes/events');
const insightsRoutes = require('./routes/insights');


const app = express();
app.use(bodyParser.json());

app.use('/api/events', ingestRoutes);
app.use('/api/timeline', timelineRoutes);
app.use('/api/events', eventsRoutes);
app.use('/api/insights', insightsRoutes);

app.get('/', (req, res) => res.send('Kelp Chronologicon API'));

module.exports = app;
