// After a build, the finished single-file site becomes the root index.html (what GitHub Pages and double-click use).
import { copyFileSync } from 'node:fs'
copyFileSync('dist/app.html', 'index.html')
console.log('Published dist/app.html -> index.html')
