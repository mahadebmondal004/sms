const fs = require('fs');
const path = require('path');

const dir = path.join(__dirname, 'src', 'components');
const files = fs.readdirSync(dir).filter(f => f.endsWith('.jsx'));

files.forEach(file => {
  const filePath = path.join(dir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  
  if (content.includes('purple') || content.includes('pink')) {
    // Replace Tailwind colors
    content = content.replace(/purple/g, 'amber');
    content = content.replace(/pink/g, 'yellow');
    
    // Replace hex colors (only exact matches to what was previously purple/pink if needed)
    // Actually the previous redesign mostly relied on the index.css variables now, 
    // but some inline styles had purple hexes: #7c3aed, #a78bfa, #c4b5fd, #6d28d9, #9333ea
    content = content.replace(/#7c3aed/gi, '#f59e0b');
    content = content.replace(/#a78bfa/gi, '#fbbf24');
    content = content.replace(/#c4b5fd/gi, '#fcd34d');
    content = content.replace(/#6d28d9/gi, '#d97706');
    content = content.replace(/#9333ea/gi, '#d97706');
    content = content.replace(/#db2777/gi, '#fbbf24'); // pink
    
    fs.writeFileSync(filePath, content, 'utf8');
    console.log('Updated ' + file);
  }
});
