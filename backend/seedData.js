/** @format */

const mongoose = require("mongoose");
const Product = require("./models/Product");
require("dotenv").config();

const products = [
	{
		name: "Monstera Deliciosa",
		price: 45,
		category: "Plants",
		image: "https://images.unsplash.com/photo-1614594975525-e45190c55d0b?w=500",
		shortDescription: "Popular indoor plant with large, glossy leaves",
		description: "The Monstera Deliciosa is a species of flowering plant native to tropical forests. Known for its large, naturally holey leaves.",
		inStock: true,
		rating: 5,
		reviews: 24,
		isFeatured: true,
		isNew: false,
	},
	{
		name: "Snake Plant",
		price: 30,
		category: "Plants",
		image: "https://images.unsplash.com/photo-1593482892290-f54927ae1bb6?w=500",
		shortDescription: "Low maintenance, perfect for beginners",
		description: "Snake plants are incredibly hardy and can survive weeks of neglect. Perfect for busy plant parents.",
		inStock: true,
		rating: 5,
		reviews: 18,
		isFeatured: true,
		isNew: false,
	},
	{
		name: "Fiddle Leaf Fig",
		price: 65,
		category: "Plants",
		image: "https://images.unsplash.com/photo-1600411833196-7c1f6b1a8b90?w=500",
		shortDescription: "Large statement plant with violin-shaped leaves",
		description: "This trendy plant features large, violin-shaped leaves and can grow up to 6 feet tall indoors.",
		inStock: true,
		rating: 4.5,
		reviews: 32,
		isFeatured: true,
		isNew: false,
	},
	{
		name: "Pothos Golden",
		price: 25,
		category: "Plants",
		image: "https://images.unsplash.com/photo-1614594895304-fe7116ac3b58?w=500",
		shortDescription: "Easy-care trailing plant",
		description: "Golden Pothos is one of the easiest houseplants to grow. Great for hanging baskets or climbing.",
		inStock: true,
		rating: 5,
		reviews: 45,
		isFeatured: false,
		isNew: true,
	},
	{
		name: "Peace Lily",
		price: 35,
		category: "Plants",
		image: "https://images.unsplash.com/photo-1593691509543-c55fb32d8de5?w=500",
		shortDescription: "Beautiful white flowers, air purifying",
		description: "Peace lilies are known for their beautiful white flowers and air-purifying qualities.",
		inStock: true,
		rating: 4.5,
		reviews: 28,
		isFeatured: false,
		isNew: false,
	},
	{
		name: "Aloe Vera",
		price: 20,
		category: "Cactus",
		image: "https://images.unsplash.com/photo-1596516109370-29001ec8ec36?w=500",
		shortDescription: "Medicinal succulent plant",
		description: "Aloe vera is a succulent plant with thick, fleshy leaves containing soothing gel.",
		inStock: true,
		rating: 5,
		reviews: 52,
		isFeatured: true,
		isNew: false,
	},
	{
		name: "Golden Barrel Cactus",
		price: 40,
		category: "Cactus",
		image: "https://images.unsplash.com/photo-1509937528035-ad76254b0356?w=500",
		shortDescription: "Round, golden-spined cactus",
		description: "This striking cactus features a round shape covered in golden spines.",
		inStock: true,
		rating: 4.5,
		reviews: 15,
		isFeatured: false,
		isNew: false,
	},
	{
		name: "Prickly Pear Cactus",
		price: 35,
		category: "Cactus",
		image: "https://images.unsplash.com/photo-1588426625944-c4bb6d5b90e0?w=500",
		shortDescription: "Flat paddles with colorful blooms",
		description: "Prickly pear cactus features flat, paddle-shaped segments and produces vibrant flowers.",
		inStock: true,
		rating: 4,
		reviews: 12,
		isFeatured: false,
		isNew: true,
	},
	{
		name: "Christmas Cactus",
		price: 28,
		category: "Cactus",
		image: "https://images.unsplash.com/photo-1615671524804-89033fbb0020?w=500",
		shortDescription: "Blooms beautiful flowers during holidays",
		description: "Christmas cactus produces stunning tubular flowers in various colors during winter months.",
		inStock: true,
		rating: 5,
		reviews: 36,
		isFeatured: true,
		isNew: false,
	},
	{
		name: "Bunny Ear Cactus",
		price: 22,
		category: "Cactus",
		image: "https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?w=500",
		shortDescription: "Cute pad-shaped cactus with soft spines",
		description: "Named for its oval pads that resemble bunny ears, this cactus is a fun addition to any collection.",
		inStock: true,
		rating: 4.5,
		reviews: 19,
		isFeatured: false,
		isNew: false,
	},
	{
		name: "Zebra Cactus",
		price: 18,
		category: "Cactus",
		image: "https://images.unsplash.com/photo-1567225591450-7a4b21b8e628?w=500",
		shortDescription: "Striped succulent with unique pattern",
		description: "This striking succulent features distinctive white stripes on dark green leaves.",
		inStock: true,
		rating: 5,
		reviews: 27,
		isFeatured: false,
		isNew: true,
	},
	{
		name: "Rubber Plant",
		price: 38,
		category: "Plants",
		image: "https://images.unsplash.com/photo-1592150621744-aca64f48394a?w=500",
		shortDescription: "Glossy dark green leaves",
		description: "Rubber plants are easy to care for and feature large, glossy leaves.",
		inStock: true,
		rating: 4.5,
		reviews: 21,
		isFeatured: false,
		isNew: false,
	},
];

async function seedDatabase() {
	try {
		await mongoose.connect(
			process.env.MONGO_URI || "mongodb://127.0.0.1:27017/majorproject"
		);
		console.log("MongoDB connected");

		// Clear existing products
		await Product.deleteMany({});
		console.log("Cleared existing products");

		// Insert new products
		await Product.insertMany(products);
		console.log("Successfully seeded database with", products.length, "products");

		mongoose.connection.close(); 
	} catch (err) {
		console.error("Error seeding database:", err);
		process.exit(1);
	}
}

seedDatabase();
