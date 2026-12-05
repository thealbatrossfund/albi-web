const CONTACT_EMAIL = 'contact@albatross.fund'
const CONTACT_URL = 'https://albatross.fund/contact'

const CONTACT_HTML = `<!doctype html>
<html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Contact ALBi · Albatross Fund</title><style>
:root{color-scheme:light}body{margin:0;background:#f5f8fb;color:#17324d;font:16px/1.6 system-ui,-apple-system,BlinkMacSystemFont,"Segoe UI",sans-serif}main{box-sizing:border-box;max-width:760px;margin:0 auto;padding:28px 22px 64px}header{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:8px 0 44px}header a{color:#17324d;text-decoration:none;font-weight:800;letter-spacing:.08em;text-transform:uppercase;font-size:.82rem}.brand{color:#0f6d72;font-weight:900;letter-spacing:.12em}.card{background:#fff;border:1px solid #dce7ef;border-radius:24px;box-shadow:0 16px 45px #17324d12;padding:clamp(26px,6vw,56px)}.eyebrow{color:#d4862f;font-size:.76rem;font-weight:900;letter-spacing:.14em;text-transform:uppercase}.title{font-size:clamp(2.2rem,7vw,4.2rem);line-height:1.02;margin:12px 0 18px;color:#17324d}.intro{max-width:600px;color:#526d82;font-size:1.08rem}.details{display:grid;gap:6px;margin:32px 0 0}.label{color:#7c93a5;font-size:.73rem;font-weight:900;letter-spacing:.14em;text-transform:uppercase;margin-top:14px}.details a{color:#0f6d72;font-weight:800;overflow-wrap:anywhere}.note{border-top:1px solid #dce7ef;margin-top:32px;padding-top:24px;color:#526d82}.button{display:inline-block;background:#0f6d72;color:#fff;border-radius:999px;padding:11px 18px;text-decoration:none;font-weight:800;margin-top:24px}
</style></head><body><main><header><a class="brand" href="/">ALBi</a><a href="/">Return to ALBi</a></header><section class="card" aria-labelledby="contact-title"><div class="eyebrow">Contact ALBi</div><h1 class="title" id="contact-title">We&apos;re here to help.</h1><p class="intro">For questions about ALBi, the news feed, or the ALBi project, contact the publisher directly. This page is public and does not require an account.</p><div class="details"><div class="label">Publisher</div><div>The Albatross Fund</div><div class="label">Project</div><div>ALBi · Albatross Fund</div><div class="label">Email</div><a href="mailto:${CONTACT_EMAIL}">${CONTACT_EMAIL}</a></div><a class="button" href="mailto:${CONTACT_EMAIL}">Email ${CONTACT_EMAIL}</a><p class="note">The ALBi news feed identifies each publisher, publication date, and original source link before you open a story.</p><p>Official contact URL: <a href="${CONTACT_URL}">${CONTACT_URL}</a></p></section></main></body></html>`

const CONTACT_NAV = '<a href="/contact" style="position:fixed;top:18px;right:20px;z-index:10000;background:#0f6d72;color:#fff;border-radius:999px;padding:10px 16px;font:800 14px/1.2 system-ui,sans-serif;text-decoration:none;box-shadow:0 8px 24px #17324d33">Contact Us</a>'

export default {
  async fetch(request, env) {
    const url = new URL(request.url)
    if (url.pathname === '/contact' || url.pathname === '/contact/') {
      return new Response(CONTACT_HTML, {
        headers: {
          'Content-Type': 'text/html; charset=utf-8',
          'Cache-Control': 'public, max-age=300',
          'X-Content-Type-Options': 'nosniff',
          'Content-Security-Policy': "default-src 'none'; style-src 'unsafe-inline'; base-uri 'none'; frame-ancestors 'none'",
        },
      })
    }

    const response = await env.ASSETS.fetch(request)
    if (url.pathname === '/' && response.headers.get('content-type')?.includes('text/html')) {
      const html = await response.text()
      const headers = new Headers(response.headers)
      return new Response(html.replace('</body>', `${CONTACT_NAV}</body>`), { headers })
    }
    return response
  },
}
