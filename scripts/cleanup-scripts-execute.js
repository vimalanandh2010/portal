const fs = require('fs');
const path = require('path');

const filesToArchive = [
  'test_*.js', 'test-*.js', 'debug*.js', 'verify_*.js',
  'check_*.js', 'check-*.js', 'diagnoseUpload.js',
  'generate-test-image.js', 'testBucketUpload.js',
  'testHttp.js', 'testRecommend.js', 'testSupabase.js',
];

const keepFiles = [
  'seed.js', 'createBucket.js', 'fix_jobs.js',
  'fix_resume_urls.js', 'fix-indexes.js', 'list_models.js',
];

console.log('=== EXECUTING SCRIPTS CLEANUP ===\n');

const scriptsDir = __dirname;
const archiveDir = path.join(scriptsDir, '_archive');

if (!fs.existsSync(archiveDir)) {
  fs.mkdirSync(archiveDir);
  console.log('✅ Created _archive folder\n');
}

const files = fs.readdirSync(scriptsDir);
let movedCount = 0;

files.forEach(file => {
  const filePath = path.join(scriptsDir, file);
  const stat = fs.statSync(filePath);
  
  if (stat.isFile()) {
    const shouldArchive = filesToArchive.some(pattern => {
      if (pattern.includes('*')) {
        const regex = new RegExp('^' + pattern.replace(/\*/g, '.*') + '$');
        return regex.test(file);
      }
      return file === pattern;
    });
    
    const shouldKeep = keepFiles.includes(file);
    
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
