const fs = require('fs');
const path = require('path');

// Same patterns as preview
const filesToArchive = [
  'test_*.js', 'test-*.js', 'debug*.js', 'verify*.js', 'inspect*.js',
  'check*.js', 'diagnose*.js', 'diagnostic*.js', 'simulate*.js',
  'master-test.js', 'simple-test.js', 'direct_test.js', 'ultra_diag.js',
  '*.log', '*_log.txt', '*_logs.txt', 'server_trace.log', 'slot_debug.log',
  'upload_debug.log', 'debug_output.txt', 'verify_output.txt', 'app_inspect.txt',
  'console.error(e.response', 'console.error(err.response.data))',
  'console.log(err.response', 'console.log(f', '{',
  'test.json', 'test_payload.json', 'dummy_video.txt', 'test-image.png',
  'login_error.html', '*.bat', 'seed*.js', 'fix*.js', 'kill_ports.js',
  'get_*.js', 'list-*.js', 'clean_*.js',
];

const keepFiles = [
  'index.js', 'package.json', 'package-lock.json',
  '.env', '.env.example', '*.md',
  'client_secret_*.json', 'REQUIRED_STORAGE_POLICIES.sql',
];

console.log('=== EXECUTING CLEANUP ===\n');

const backendDir = __dirname;
const archiveDir = path.join(backendDir, '_archive');

// Create archive directory
if (!fs.existsSync(archiveDir)) {
  fs.mkdirSync(archiveDir);
  console.log('✅ Created _archive folder\n');
}

const files = fs.readdirSync(backendDir);
let movedCount = 0;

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
    
    if (shouldArchive && !shouldKeep) {
      try {
        const newPath = path.join(archiveDir, file);
        fs.renameSync(filePath, newPath);
        console.log(`  📦 Moved: ${file}`);
        movedCount++;
      } catch (err) {
        console.log(`  ❌ Error moving ${file}: ${err.message}`);
      }
    }
  }
});

console.log(`\n✅ Cleanup complete! Moved ${movedCount} files to _archive/`);
console.log('\n💡 To restore files, simply move them back from _archive/ folder');
console.log('💡 To permanently delete, remove the _archive/ folder');
