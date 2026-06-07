async (page) => {
  const routes = [
    { route: '/admin', expects: ['Operations dashboard', 'Projects', 'Site Pages', 'Quote Requests'] },
    { route: '/admin/site-content', expects: ['Site content', 'Sync Default Content', 'Page', 'Route', 'Sections', 'Actions'] },
    { route: '/admin/clients', expects: ['Clients', 'Add Client', 'Name', 'Industry', 'Featured', 'Actions'] },
    { route: '/admin/testimonials', expects: ['Testimonials CMS', 'Add testimonial', 'Quote', 'Person name', 'Company'] },
    { route: '/admin/blog', expects: ['Articles CMS', 'Title', 'Slug', 'Category', 'Create Post'] },
    { route: '/admin/media', expects: ['Media Uploads', 'Image file', 'Alt text', 'Upload to Cloudinary'] },
    { route: '/admin/seo', expects: ['SEO Metadata Editor', 'Path', 'Title', 'Description', 'Save Metadata'] },
    { route: '/admin/analytics', expects: ['Analytics Overview', 'Project portfolio', 'Content assets', 'Quote pipeline'] },
    { route: '/admin/projects/new', expects: ['Project', 'Title', 'Slug', 'Client', 'Featured image'] },
    { route: '/admin/clients/new', expects: ['Client', 'Name', 'Slug', 'Industry'] }
  ];
  const results = [];
  for (const item of routes) {
    let status = null;
    let ok = false;
    let error = null;
    try {
      const response = await page.goto(`http://localhost:3000${item.route}`, { waitUntil: 'domcontentloaded', timeout: 15000 });
      status = response ? response.status() : null;
      ok = response ? response.ok() : false;
    } catch (e) {
      error = String(e.message || e).split('\n')[0];
    }
    await page.waitForTimeout(500);
    const text = await page.locator('body').innerText({ timeout: 5000 }).catch(() => '');
    const title = await page.title().catch(() => '');
    results.push({ route: item.route, status, ok, title, missing: item.expects.filter(label => !text.includes(label)), redirectedToLogin: page.url().includes('/login'), error });
  }
  await page.goto('http://localhost:3000/admin', { waitUntil: 'domcontentloaded', timeout: 15000 });
  const visual = await page.evaluate(() => {
    const brand = document.querySelector('.admin-brand');
    const logo = document.querySelector('.admin-brand__logo');
    const img = document.querySelector('.admin-brand__logo img');
    function rect(el) {
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return { x: Math.round(r.x), y: Math.round(r.y), width: Math.round(r.width), height: Math.round(r.height) };
    }
    return {
      brand: rect(brand),
      logo: rect(logo),
      img: rect(img),
      logoLoaded: img ? img.complete && img.naturalWidth > 0 : false,
      logoParentPosition: logo ? getComputedStyle(logo).position : null,
      logoOverflowsBrand: img && brand ? (() => {
        const ir = img.getBoundingClientRect();
        const br = brand.getBoundingClientRect();
        return ir.height > br.height || ir.width > br.width;
      })() : null,
      navCount: document.querySelectorAll('.admin-nav a').length,
      metricCards: document.querySelectorAll('.admin-card').length
    };
  });
  return { results, visual };
}
