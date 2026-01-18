const fs = require('fs');
const mongoose = require('mongoose');
const dotenv = require('dotenv');

// Load env vars
dotenv.config({ path: './.env' });

// Load models
const Blog = require('./models/Blog');
const User = require('./models/User');

// Connect to DB
mongoose.connect(process.env.MONGO_URI);

// Read JSON files
const blogs = JSON.parse(fs.readFileSync(`${__dirname}/../db.json`, 'utf-8')).blogs;

// Import into DB
const importData = async () => {
    try {
        // Create a default admin user
        const admin = await User.create({
            name: 'Admin User',
            email: 'admin@camonk.com',
            password: 'password123',
            role: 'admin'
        });

        const blogsWithAuthor = blogs.map(blog => {
            const { id, ...rest } = blog;
            // Convert \n\n to <p> tags for HTML rendering compatibility
            const htmlContent = rest.content.split('\n\n').map(p => `<p>${p}</p>`).join('');
            return {
                ...rest,
                content: htmlContent,
                author: admin._id
            };
        });

        await Blog.create(blogsWithAuthor);
        console.log('Data Imported...');
        process.exit();
    } catch (err) {
        console.error(err);
    }
};

// Delete data
const deleteData = async () => {
    try {
        await Blog.deleteMany();
        await User.deleteMany();
        console.log('Data Destroyed...');
        process.exit();
    } catch (err) {
        console.error(err);
    }
};

if (process.argv[2] === '-i') {
    importData();
} else if (process.argv[2] === '-d') {
    deleteData();
}
