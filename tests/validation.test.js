import test from'node:test';import assert from'node:assert/strict';import{validateInquiry,escapeHtml}from'../lib/validation.js';
const valid={fullName:'Jordan Lee',organization:'Example Org',title:'Director',email:'jordan@example.org',phone:'(704) 555-0188',interest:'Strategic Partnerships & Stakeholder Engagement',engagementType:'Project-Based Consulting',timeline:'1–3 months',budget:'$25,000–$50,000',projectDescription:'We need support building and executing a cross-sector stakeholder strategy.',website:'',formStartedAt:String(Date.now()-5000)};
test('accepts a complete inquiry',()=>assert.equal(validateInquiry(valid).valid,true));
test('rejects invalid email and short description',()=>{const result=validateInquiry({...valid,email:'bad\n@example',projectDescription:'Too short'});assert.equal(result.valid,false);assert.ok(result.errors.email);assert.ok(result.errors.projectDescription)});
test('detects honeypot spam',()=>assert.equal(validateInquiry({...valid,website:'https://spam.invalid'}).spam,true));
test('escapes untrusted HTML',()=>assert.equal(escapeHtml('<script>"x"</script>'),'&lt;script&gt;&quot;x&quot;&lt;/script&gt;'));
