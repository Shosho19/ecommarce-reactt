/* Run against an already running app. Set SMOKE_URL if different. */
const assert = require('node:assert/strict');
const origin=process.env.SMOKE_URL||'http://localhost:3000';
async function main(){
 for(const route of ['/', '/login','/register','/forgot-password','/api/auth/providers','/api/auth/session']){
  const r=await fetch(origin+route,{redirect:'manual',signal:AbortSignal.timeout(25000)});
  assert.equal(r.status,200,`${route}: HTTP ${r.status}`);
  const body=await r.text();
  if(route==='/api/auth/providers')assert.ok(JSON.parse(body).credentials,'NextAuth credentials provider missing');
  if(route==='/api/auth/session')assert.ok(!JSON.parse(body)?.user,'Unexpected signed-in session');
  if(!route.startsWith('/api/'))assert.match(body,/NIVARO/i);
  console.log('PASS',route);
 }
 for(const route of ['/cart','/wishlist','/checkout','/orders','/change-password','/account']){
  const r=await fetch(origin+route,{redirect:'manual',signal:AbortSignal.timeout(25000)});
  // Next.js may stream redirects with HTTP 200 and a NEXT_REDIRECT marker.
  const body=await r.text();const location=r.headers.get('location')||'';
  assert.ok((r.status>=300&&r.status<400&&location.includes('/login'))||(r.status===200&&body.includes('NEXT_REDIRECT')&&body.includes('/login')),`${route} must redirect guests to login`);
  console.log('PASS protected',route);
 }
 console.log('Smoke checks passed. Real account/cart/payment flows still require integration tests.');
}
main().catch(e=>{console.error(e);process.exitCode=1;});
