// Quick script to check environment variables
import { loadEnv } from 'vite';

const env = loadEnv('production', '.', '');

console.log('=== Environment Variables Check ===');
console.log('GEMINI_API_KEY:', env.GEMINI_API_KEY ? '✅ Found' : '❌ Not found');
console.log('VITE_GOOGLE_API_KEY:', env.VITE_GOOGLE_API_KEY ? '✅ Found' : '❌ Not found');
console.log('API_KEY:', env.API_KEY ? '✅ Found' : '❌ Not found');
console.log('GOOGLE_API_KEY:', env.GOOGLE_API_KEY ? '✅ Found' : '❌ Not found');

console.log('\n=== All env keys starting with VITE_ or containing API ===');
Object.keys(env).filter(k => k.includes('API') || k.startsWith('VITE_')).forEach(key => {
    console.log(`${key}: ${env[key] ? '(has value)' : '(empty)'}`);
});
