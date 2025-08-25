import mongoose from 'mongoose'
const DBURL = 'mongodb://127.0.0.1:27017/finance-forge'

const connectDB = () => {
    mongoose.connect(DBURL)
    .then(() => { console.log('connected to database') })
    .catch((error) => {
        console.error('Error connecting to database:', error);
    });
}

export default connectDB;
