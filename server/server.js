const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');
const bodyParser = require('body-parser');
global.Vocab = require('./api/models/vocabModel');
const routes = require('./api/routes/vocabRoutes');



//mongoose instance connection url connection
mongoose.Promise = global.Promise;
mongoose.connect('mongodb+srv://thiujt:0941561904chou@fgwweb2.cat4wak.mongodb.net/?retryWrites=true&w=majority&appName=FGWWeb2',
    { useNewUrlParser: true }
);

const port = process.env.PORT || 2612;
const app = express();
app.use(cors());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

routes(app); //register the route
app.listen(port);
app.use((req, res) => {
    res.status(404).send({ url: `${res.originalUrl} not found`});
});


console.log(`Server started on port ${port}`);