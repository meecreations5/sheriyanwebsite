import assert from 'node:assert/strict';
import {homeCurrentWorkContent,currentWorkContent} from '../lib/section-management.mjs';
const media=Array.from({length:6},(_,i)=>({src:`assets/work-${i}.jpg`,alt:`Look ${i}`}));
const home=homeCurrentWorkContent({media}).html, bespoke=currentWorkContent({media}).html;
assert.doesNotMatch(home,/<small>|\/ CURRENT WORK/);assert.match(home,/occasion-ref-arrow/);assert.match(home,/sh-home-current-overflow/);
assert.match(bespoke,/v63-section-head/);assert.match(bespoke,/v63-gallery-columns/);assert.match(bespoke,/v63-work-item/);assert.match(bespoke,/v63-work-overlay/);assert.doesNotMatch(bespoke,/occasion-ref-card/);assert.equal((bespoke.match(/data-current-src=/g)||[]).length,6);console.log('PASS V1.23.7 home captions removed and Bespoke archive styling with all media retained');
