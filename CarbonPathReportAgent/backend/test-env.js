require('dotenv').config();
console.log('GOOGLE_API_KEY from env:', process.env.GOOGLE_API_KEY);
console.log('Key length:', process.env.GOOGLE_API_KEY ? process.env.GOOGLE_API_KEY.length : 'undefined');
