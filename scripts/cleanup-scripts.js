const fs = require('fs');
const path = require('path');

// Files to archive from scripts folder
const filesToArchive = [
  'test_*.js',
  'test-*.js',
  'debug*.js',
  'verify_*.js',
  'check_*.js',
  'check-*.js',
  'diagnoseUpload.js',
  'generate-test-image.js',
  'testBucketUpload.js',
  'testHttp.js',
  'testRecommend.js',
  'testSupabase.js',
];

// Files to KEEP (essential scripts)
const keepFiles = [
  'seed.js',
  'createBucket.js',
  'fix_jobs.js',
  'fix_resume_urls.js',
  'fix-indexes.js',
  'list_models.js',
];

console.log('=== SCRIPTS FOLDER CLEANUP PREVIEW ===\n');
console.log('Files that will be MOVED to _archive:\n');

const scriptsDir = __dirname;
const files = fs.readdirSync(scriptsDir);

let count = 0;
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
      console.log(`  📦 ${file}`);
      count++;
    }
  }
});

console.log(`\n✅ Total files to archive: ${count}`);
console.log('\n=== FILES THAT WILL BE KEPT ===\n');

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
    
    if (!shouldArchive || shouldKeep) {
      console.log(`  ✅ ${file}`);
    }
  }
});

console.log('\n⚠️  To execute cleanup, run: node cleanup-scripts-execute.js');
