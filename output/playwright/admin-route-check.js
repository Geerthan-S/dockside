async (page) => {
  const routes = [
    { route: '/admin', expects: ['Operations dashboard', 'Projects', 'Site Pages', 'Quote Requests'] },
    { route: '/admin/projects', expects: ['Project control', 'Add Project', 'Project', 'Client', 'Status', 'Actions'] },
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
    const response = await page.goto(`http://localhost:3000${item.route}`, { waitUntil: 'domcontentloaded', timeout: 30000 }).catch(error => ({ status: () => 'NAV_ERROR', ok: () => false, error }));
    await page.waitForLoadState('networkidle', { timeout: 7000 }).catch(() => {});
    const text = await page.locator('body').innerText({ timeout: 10000 }).catch(() => '');
    const title = await page.title().catch(() => '');
    results.push({
      route: item.route,
      status: response && typeof response.status === 'function' ? response.status() : null,
      ok: response && typeof response.ok === 'function' ? response.ok() : false,
      title,
      missing: item.expects.filter(label => !text.includes(label)),
      redirectedToLogin: page.url().includes('/login'),
    });
  }
  await page.goto('http://localhost:3000/admin', { waitUntil: 'domcontentloaded', timeout: 30000 });
  await page.waitForLoadState('networkidle', { timeout: 7000 }).catch(() => {});
  const visual = await page.evaluate(() => {
    const brand = document.querySelector('.admin-brand');
    const logo = document.querySelector('.admin-brand__logo');
    const img = document.querySelector('.admin-brand__logo img');
    const nav = document.querySelectorAll('.admin-nav a');
    const cards = document.querySelectorAll('.admin-card');
    const sidebar = document.querySelector('.admin-sidebar');
    const content = document.querySelector('.admin-content');
    function rect(el) {
      if (!el) return null;
      const r = el.getBoundingClientRect();
      return { x: Math.round(r.x), y: Math.round(r.y), width: Math.round(r.width), height: Math.round(r.height) };
    }
    return {
      brand: rect(brand),
      logo: rect(logo),
      img: rect(img),
      sidebar: rect(sidebar),
      content: rect(content),
      navCount: nav.length,
      cardCount: cards.length,
      logoLoaded: img ? img.complete && img.naturalWidth > 0 : false,
      logoParentPosition: logo ? getComputedStyle(logo).position : null,
      logoObjectFit: img ? getComputedStyle(img).objectFit : null,
      logoOverflowsBrand: img && brand ? (() => {
        const ir = img.getBoundingClientRect();
        const br = brand.getBoundingClientRect();
        return ir.height > br.height || ir.width > br.width;
      })() : null,
    };
  });
  return { results, visual };
}
