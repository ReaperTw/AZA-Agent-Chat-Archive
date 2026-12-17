// node tests/check-export-delivery.js
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const root = path.resolve(__dirname, '..');
const shared = fs.readFileSync(path.join(root, 'userscripts/shared/export-renderer.js'), 'utf8');
const { buildExportReport } = vm.runInNewContext(shared + ';({buildExportReport})');
const longText = 'Synthetic long answer '.repeat(400) + 'END OF FULL DIFFERENCE';
const apiMessage = { role: 'assistant', text: longText, citations: [{ label: 'Manual' }], attachments: [{ name: 'input.txt' }], process: [] };
const domMessage = { role: 'assistant', text: 'Changed visible answer', citations: [], attachments: [], process: [] };
const integration = { entries: [{}], pending: [], compared: true, comparison: { match: false, differences: [
    { kind: 'text', api: apiMessage, dom: domMessage, apiIndex: 1, domIndex: 1 }
] } };
const report = buildExportReport({ site: 'Synthetic', apiMessages: [apiMessage], domMessages: [domMessage], integration,
    notes: ['Relative time advisory', 'Excluded proven preamble advisory'] });
for (const text of [longText, domMessage.text, 'API：取得成功，1 則', 'DOM：取得成功，1 則',
    '引用：API 1 項／DOM 0 項', '附件：API 1 項／DOM 0 項', 'Relative time advisory', 'Excluded proven preamble advisory']) {
    assert(report.includes(text), text.slice(0, 100));
}
const component = { apiIndex: 1, domIndex: 1, raw: '<FutureCard/>' };
const componentReport = buildExportReport({ apiMessages: [apiMessage], domMessages: [domMessage],
    integration: { ...integration, components: [component],
        comparison: { match: false, differences: [{ ...integration.comparison.differences[0], kind: 'component' }] } } });
assert(componentReport.includes('其餘正文相符，元件待確認'));
assert(componentReport.includes('API #1 · 頁面 #1\n<FutureCard/>'));
assert(!componentReport.includes(longText));
const failed = buildExportReport({ apiMessages: null, domMessages: [{ role: 'user', text: 'Visible' }],
    integration: { entries: [{}], pending: [], compared: false }, errors: { api: 'Synthetic source failure' } });
assert(failed.includes('API：取得失敗：Synthetic source failure'));
assert(failed.includes('引用：API 未知 項／DOM 未知 項'));

// Exercise the installed Gemini script from scan results through the download click.
const script = fs.readFileSync(path.join(root, 'userscripts/gyc-gemini.user.js'), 'utf8');
const downloads = [];
function element(tag) {
    return {
        tag, dataset: {}, children: [],
        append(...nodes) { this.children.push(...nodes); },
        appendChild(node) { this.append(node); },
        querySelector(tag) { return this.children.find(node => node.tag === tag); },
        get lastChild() { return this.children.at(-1); },
        setAttribute() {}, addEventListener() {}, focus() {}, remove() {},
        click() { if (tag === 'a') downloads.push(this); else this.onclick(); },
        findPrimary() {
            if (this.className === 'gyc-primary') return this;
            for (const node of this.children) {
                const button = node.findPrimary();
                if (button) return button;
            }
        }
    };
}
const document = { createElement: element, getElementById: () => null, body: element('body') };
const context = { document, URL: { createObjectURL: blob => blob, revokeObjectURL() {} }, Blob, setTimeout: fn => fn() };
vm.runInNewContext(script.replace(/const observer = new MutationObserver\([^\n]+\);/,
    'globalThis.show = showCombinedResults; return;'), context);
const source = text => ({ turns: [{ type: 'ai', text }] });
async function checkGeminiDownload() {
    const api = source('API answer'), dom = source('Page answer');
    for (const [a, d, expected] of [
        [{ ...api, exhausted: false }, dom, 'Page answer'],
        [api, null, 'API answer'], [null, dom, 'Page answer'], [api, dom, 'Page answer'], [dom, dom, 'Page answer']
    ]) {
        const before = downloads.length;
        context.show('Synthetic', a, d, {});
        document.body.lastChild.findPrimary().click();
        assert.equal(downloads.length, before + 1);
        const file = downloads.at(-1);
        assert.match(file.download, /^GEM_Synthetic_.*\.md$/);
        const content = await file.href.text();
        assert(content.includes(expected) && !content.includes('## 待確認 API'));
        if (d) assert(!content.includes('API answer'));
    }
    context.show('Synthetic', null, null, {});
    assert(!document.body.lastChild.findPrimary());
    console.log('ok Gemini dialog and Markdown downloads including incomplete scans');
}
checkGeminiDownload().catch(error => { console.error(error); process.exitCode = 1; });
console.log('ok debug delivery: full differences, source status, metadata counts and advisories; runtime tooltips covered by browser fixture');
