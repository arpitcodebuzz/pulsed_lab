const express = require('express')
const dotenv = require('dotenv')
const connectDB = require('./config/db')
const adminRoutes = require('./routers/adminRoutes')
const apiRoutes = require('./routers/apiRoutes')
const path = require('path')
dotenv.config()
const cors = require('cors')

connectDB()

const app = express()


app.use(cors({ origin: '*' }));
// app.use(cors({
//   origin: 'http://localhost:5173',
//   credentials: true
// }));
// app.use(cors());

const PORT = process.env.PORT

app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use('/uploads', express.static(path.join(__dirname, '../public/uploads')));
app.use('/admin', adminRoutes)
app.use('/api', apiRoutes)

app.listen(PORT, () => {
  console.log(`Server running on http://${PORT}`);
});
