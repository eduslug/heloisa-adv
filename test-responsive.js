const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch();
  
  const viewports = [
    { name: 'mobile-375', width: 375, height: 667 },
    { name: 'mobile-480', width: 480, height: 800 },
    { name: 'tablet-768', width: 768, height: 1024 },
    { name: 'desktop-1024', width: 1024, height: 768 }
  ];

  for (const viewport of viewports) {
    const context = await browser.createContext({ viewport });
    const page = await context.newPage();
    
    console.log(`\n📱 Testando: ${viewport.name} (${viewport.width}x${viewport.height})`);
    
    await page.goto('http://localhost:3000', { waitUntil: 'networkidle' });
    
    // Verificar overflow
    const issues = await page.evaluate(() => {
      const elements = document.querySelectorAll('*');
      const overflow = [];
      
      elements.forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.width > window.innerWidth) {
          overflow.push({
            tag: el.tagName,
            class: el.className,
            width: rect.width,
            windowWidth: window.innerWidth
          });
        }
      });
      
      return overflow;
    });
    
    if (issues.length > 0) {
      console.log(`⚠️ Elementos com overflow detectados:`);
      issues.slice(0, 3).forEach(issue => {
        console.log(`  - ${issue.tag} (${issue.class || 'sem classe'}) - ${issue.width}px > ${issue.windowWidth}px`);
      });
    } else {
      console.log(`✅ Layout responsivo OK`);
    }
    
    // Tirar screenshot
    await page.screenshot({ path: `./screenshot-${viewport.name}.png` });
    console.log(`📸 Screenshot: screenshot-${viewport.name}.png`);
    
    await context.close();
  }
  
  await browser.close();
  console.log('\n✅ Testes completos!');
})();
