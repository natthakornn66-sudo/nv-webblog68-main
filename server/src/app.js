let express = require('express');
const app = express();

// Middleware to parse JSON request bodies
app.use(express.json());


require('./routes')(app)


let port = process.env.PORT || 8081;
 
app.listen(port, () => {
    console.log(`Server is running on port ${port}`);
});