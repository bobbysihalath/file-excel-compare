async function compare() {
    document.getElementById('progress').classList.remove('hidden');

    const fd = new FormData();
    fd.append('fileA', document.getElementById('fileA').files[0]);
    fd.append('fileB', document.getElementById('fileB').files[0]);

    fd.append('sheetA', 'Sheet1');
    fd.append('sheetB', 'Sheet1');
    fd.append('keyColumn', document.getElementById('key').value);

    fd.append('ignoreCase', document.getElementById('ignoreCase').checked);
    fd.append('ignoreSpace', document.getElementById('ignoreSpace').checked);

    const res = await fetch('/api/compare', {
        method: 'POST',
        body: fd
    });

    const data = await res.json();
    document.getElementById('progress').classList.add('hidden');
    renderResult(data);
}


function renderResult(data) {
    result.innerHTML = `
    <div class="text-green-600">Same: ${data.same.length}</div>
    <div class="text-red-600">Diff: ${data.diff.length}</div>
    <div class="text-yellow-600">Only A: ${data.onlyA.length}</div>
    <div class="text-yellow-600">Only B: ${data.onlyB.length}</div>
  `;

    let html = `
    <h2 class="text-xl font-bold mb-2">Result Summary</h2>
    <div class="flex gap-4 mb-4">
      <span class="text-green-600">Same: ${data.same.length}</span>
      <span class="text-red-600">Diff: ${data.diff.length}</span>
      <span class="text-yellow-600">Only A: ${data.onlyA.length}</span>
      <span class="text-yellow-600">Only B: ${data.onlyB.length}</span>
    </div>
  `;

    html += renderSameTable(data.same);
    html += renderDiffTable(data.diff);
    html += renderMissingTable(data.onlyA, 'Only in File A');
    html += renderMissingTable(data.onlyB, 'Only in File B');

    document.getElementById('result').innerHTML = html;
}


function renderDiffTable(rows) {
    if (!rows.length) return '';

    const cols = Object.keys(rows[0].rowA);

    let html = `<h3 class="font-bold mt-6 mb-2 text-red-700">Different Data</h3>`;
    html += `<table class="table-auto w-full border diff"><thead><tr>`;

    cols.forEach(c => html += `<th class="border p-2">${c}</th>`);
    html += `</tr></thead><tbody>`;

    rows.forEach(r => {
        html += `<tr>`;
        cols.forEach(c => {
            const isDiff = r.changes[c];
            html += `
        <td class="border p-2 ${isDiff ? 'cell-diff' : ''}">
          ${r.rowA[c]}
          ${isDiff ? `<div class="text-xs text-gray-600">B: ${r.rowB[c]}</div>` : ''}
        </td>`;
        });
        html += `</tr>`;
    });

    html += `</tbody></table>`;
    return html;
}


function renderSameTable(rows) {
    if (!rows.length) return '';

    const cols = Object.keys(rows[0]);

    let html = `<h3 class="font-bold mt-6 mb-2 text-green-700">Same Data</h3>`;
    html += `<table class="table-auto w-full border same"><thead><tr>`;

    cols.forEach(c => html += `<th class="border p-2">${c}</th>`);
    html += `</tr></thead><tbody>`;

    rows.forEach(r => {
        html += `<tr>`;
        cols.forEach(c => {
            html += `<td class="border p-2">${r[c]}</td>`;
        });
        html += `</tr>`;
    });

    html += `</tbody></table>`;
    return html;
}


function renderMissingTable(rows, title) {
    if (!rows.length) return '';

    const cols = Object.keys(rows[0]);

    let html = `<h3 class="font-bold mt-6 mb-2 text-yellow-700">${title}</h3>`;
    html += `<table class="table-auto w-full border missing"><thead><tr>`;

    cols.forEach(c => html += `<th class="border p-2">${c}</th>`);
    html += `</tr></thead><tbody>`;

    rows.forEach(r => {
        html += `<tr>`;
        cols.forEach(c => {
            html += `<td class="border p-2">${r[c]}</td>`;
        });
        html += `</tr>`;
    });

    html += `</tbody></table>`;
    return html;
}

