const fs = require('fs');
const path = require('path');

// Files to move (test, debug, log files)
const filesToArchive = [
  // Test files
  'test_*.js',
  'test-*.js',
  'debug*.js',
  'verify*.js',
  'inspect*.js',
  'check*.js',
  'diagnose*.js',
  'diagnostic*.js',
  'simulate*.js',
  'master-test.js',
  'simple-test.js',
  'direct_test.js',
  'ultra_diag.js',
  
  // Log files
  '*.log',
  '*_log.txt',
  '*_logs.txt',
  'server_trace.log',
  'slot_debug.log',
  'upload_debug.log',
  'debug_output.txt',
  'verify_output.txt',
  'app_inspect.txt',
  
  // Junk/temp files
  'console.error(e.response',
  'console.error(err.response.data))',
  'console.log(err.response',
  'console.log(f',
  '{',
  'test.json',
  'test_payload.json',
  'dummy_video.txt',
  'test-image.png',
  'login_error.html',
  
  // Batch files
  '*.bat',
  
  // Seed files (optional - comment out if you need them)
  'seed*.js',
  'fix*.js',
  'kill_ports.js',
  'get_*.js',
  'list-*.js',
  'clean_*.js',
];

// Files to KEEP (whitelist)
const keepFiles = [
  'index.js',
  'package.json',
  'package-lock.json',
  '.env',
  '.env.example',
  '*.md', // Keep all documentation
  'client_secret_*.json', // Keep credentials
  'REQUIRED_STORAGE_POLICIES.sql',
];

console.log('=== CLEANUP PREVIEW ===\n');
console.log('This script will show what files would be moved to _archive folder.\n');
console.log('Files that will be MOVED:\n');

const backendDir = __dirname;
const files = fs.readdirSync(backendDir);

let count = 0;
files.forEach(file => {
  const filePath = path.join(backendDir, file);
  const stat = fs.statSync(filePath);
  
  if (stat.isFile()) {
    // Check if file matches archive patterns
    const shouldArchive = filesToArchive.some(pattern => {
      if (pattern.includes('*')) {
        const regex = new RegExp('^' + pattern.replace(/\*/g, '.*') + '$');
        return regex.test(file);
      }
      return file === pattern;
    });
    
    // Check if file is in keep list
    const shouldKeep = keepFiles.some(pattern => {
      if (pattern.includes('*')) {
        const regex = new RegExp('^' + pattern.replace(/\*/g, '.*') + '$');
        return regex.test(file);
      }
      return file === pattern;
    });
    
    if (shouldArchive && !shouldKeep) {
      console.log(`  📦 ${file}`);
      count++;
    }
  }
});

console.log(`\n✅ Total files to archive: ${count}`);
console.log('\n=== FILES THAT WILL BE KEPT ===\n');

files.forEach(file => {
  const filePath = path.join(backendDir, file);
  const stat = fs.statSync(filePath);
  
  if (stat.isFile()) {
    const shouldArchive = filesToArchive.some(pattern => {
      if (pattern.includes('*')) {
        const regex = new RegExp('^' + pattern.replace(/\*/g, '.*') + '$');
        return regex.test(file);
      }
      return file === pattern;
    });
    
    const shouldKeep = keepFiles.some(pattern => {
      if (pattern.includes('*')) {
        const regex = new RegExp('^' + pattern.replace(/\*/g, '.*') + '$');
        return regex.test(file);
      }
      return file === pattern;
    });
    
    if (!shouldArchive || shouldKeep) {
      console.log(`  ✅ ${file}`);
    }
  }
});

console.log('\n📁 Directories will NOT be touched.');
console.log('\n⚠️  To proceed with cleanup, run: node cleanup-execute.js');
