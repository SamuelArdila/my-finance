require('dotenv').config({ path: '.env.local' });
const { exec } = require('child_process');

console.log('Running prisma generate...');
exec('npx prisma generate', (err, stdout, stderr) => {
  if (err) {
    console.error('Prisma generate failed:', err);
    process.exit(1);
  }
  console.log('Prisma generated successfully');
  
  const env = { 
    ...process.env,
    MOCK_AUTH: process.env.MOCK_AUTH || '',
  };
  
  const child = exec('npm run dev', { env });
  child.stdout.pipe(process.stdout);
  child.stderr.pipe(process.stderr);
});
