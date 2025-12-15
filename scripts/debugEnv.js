require('dotenv').config();
console.log('CLOUDINARY_URL exists:', !!process.env.CLOUDINARY_URL);
if (process.env.CLOUDINARY_URL) {
    console.log('CLOUDINARY_URL length:', process.env.CLOUDINARY_URL.length);
    console.log('CLOUDINARY_URL starts with cloudinary://:', process.env.CLOUDINARY_URL.startsWith('cloudinary://'));
}
