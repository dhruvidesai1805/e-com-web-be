const mongoose = require('mongoose');
const dotenv = require('dotenv');
const products = require('./data');
const Product = require('../models/Product');
const connectDB = require('../config/db');

dotenv.config();

const importData = async () => {
	try {
		await connectDB();
		await Product.deleteMany();
		await Product.insertMany(products);

		console.log('Data Imported!');
		process.exit();
	} catch (error) {
		console.error(`${error}`);
		process.exit(1);
	}
};

const destroyData = async () => {
	try {
		await connectDB();
		await Product.deleteMany();

		console.log('Data Destroyed!');
		process.exit();
	} catch (error) {
		console.error(`${error}`);
		process.exit(1);
	}
};

if (process.argv[2] === '-d') {
	destroyData();
} else {
	importData();
}
