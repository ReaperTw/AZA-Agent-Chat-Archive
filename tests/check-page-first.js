const assert = require('node:assert/strict');
for (const site of ['gemini', 'grok', 'claude', 'chatgpt']) {
    const { buildIntegratedMarkdown: merge } = require('../userscripts/gyc-' + site + '.user.js');
    const row = (text, id, role = 'assistant') => ({ text, role, sourceIds: id ? [id] : [] });
    if (site !== 'chatgpt') {
        const turns = words => words.split(' ').map((t, i) => row(t, null, i % 2 ? 'assistant' : 'user'));
        const r = merge(turns('q1 A q2 B'), turns('q1 X q2 A'));
        assert.deepEqual(r.comparison.differences.map(d => [d.apiIndex, d.domIndex]), [[2,2],[4,4]]);
        assert.deepEqual(r.pending.map(p => p.apiIndex), [2,4]);
        assert.equal(merge([row('**Hello**')], [row('Hello')]).status, 'layout');
        assert.equal(merge([row('OK')], [row('OK')]).alignment, 'sequence');
        const fourteen = Array.from({length:14}, (_,i) => row(String(i), 'msg'+i, i%2 ? 'assistant':'user'));
        const changed = fourteen.map((r,i) => [3,9].includes(i) ? { ...r, text: 'changed' } : r);
        const paired = merge(fourteen, changed);
        assert.equal(paired.entries.length, 14);
        assert.equal(paired.counts.conflicts, 2);
        assert.equal(paired.counts.apiOnly + paired.counts.domOnly, 0);
        assert.deepEqual(paired.pending.map(p=>p.domIndex), [4,10]);
        const repeated = merge(turns('q1 A q2 B q3 C'), turns('q1 B q3 C'));
        assert.deepEqual(repeated.entries.map(e => e.apiIndex), [1,2,5,6],
            'a repeated answer in a missing turn cannot steal the previous question');
        assert.equal(repeated.entries[1].kind, 'text');
        const inverse = merge(turns('q1 B q3 C'), turns('q1 A q2 B q3 C'));
        assert.deepEqual(inverse.entries.map(e => e.apiIndex), [1,2,null,null,3,4]);
        const gap = merge(turns('a b c d e f'), turns('a b e f'));
        assert.deepEqual(gap.entries.map(e => e.apiIndex), [1,2,5,6]);
    }
    const conflict = merge([row('Visible text with missing tail', 'a')], [row('Visible text', 'a')]);
    assert.equal(conflict.status, 'review');
    assert(!conflict.content.includes('missing tail'));
    assert(!conflict.content.includes('待確認'));
    const large = merge([row('Page only' + 'alt'.repeat(100000), 'a')], [row('Page only', 'a')]);
    assert(large.content.includes('Page only') && large.content.length < 1000);
    assert.equal(large.pending.length, 1);
    const same = [row('same', 'a')];
    assert.equal(merge(same, same).status, 'ok');
    assert.equal(merge(same, same, { branchConfirmed: false }).status, 'incomplete');
    const other = merge(same, [row('same', 'b')]);
    assert.equal(other.pending.length, 1);
    assert.equal(other.status, 'review');
    assert.equal(merge([...same,...same], same).pending.length, 2);
    assert.equal(merge(same, [], {domAvailable:false}).entries.length, 0);
    console.log('ok page-first', site);
}
