import assert from 'node:assert/strict';
import fs from 'node:fs';
const read = path => fs.readFileSync(path,'utf8');
const ui = read('components/CookieConsent.jsx');
const helper = await import('data:text/javascript;base64,'+Buffer.from(read('lib/consent-preferences.js')).toString('base64'));
const storage = {value:null,getItem(){return this.value},setItem(key,value){assert.equal(key,helper.CONSENT_KEY);this.value=value}};
assert.equal(helper.readConsent(storage),null);
assert.match(ui,/onClick=\{\(\)=>save\(false\)\} className="sh-consent-btn sh-consent-filled">\{copy\("cookieReject","Reject All"\)\}<\/button>/);
assert.match(ui,/onClick=\{\(\)=>save\(true\)\} className="sh-consent-btn sh-consent-filled">\{copy\("cookieAccept","Accept All"\)\}<\/button>/);
assert.match(ui,/Reject All keeps optional analytics off; essential storage remains active\./);
assert.match(ui,/onClick=\{\(\)=>save\(analyticsChoice\)\}>\{copy\("cookieSave","Save choices"\)\}<\/button>/);
assert.match(ui,/onClick=\{\(\)=>save\(false\)\}>\{copy\("cookieReject","Reject All"\)\}<\/button>/);
assert.match(ui,/applyAnalyticsConsent\(choice\.analytics\)/);
for(const approved of [true,false,true]) {
  storage.setItem(helper.CONSENT_KEY,JSON.stringify(helper.buildConsent(approved)));
  const choice=helper.readConsent(storage);
  assert.equal(choice.analytics,approved);
  assert.equal(choice.necessary,true);
}
assert.doesNotMatch(ui,/>Reject optional<|>Accept analytics</);
console.log('PASS V1.21.1: consent button mappings, preferences, persistence and essential storage');
