const vscode = require('vscode');
function sortObj(obj, reverse) {
    if (Array.isArray(obj)) return obj.map(v => sortObj(v, reverse));
    if (obj && typeof obj === 'object') {
        const keys = Object.keys(obj).sort((a, b) => reverse ? b.localeCompare(a) : a.localeCompare(b));
        const sorted = {};
        for (const k of keys) sorted[k] = sortObj(obj[k], reverse);
        return sorted;
    }
    return obj;
}
function doSort(reverse) {
    const editor = vscode.window.activeTextEditor;
    if (!editor) return;
    const doc = editor.document;
    const text = doc.getText();
    try {
        const json = JSON.parse(text);
        const sorted = sortObj(json, reverse);
        const full = new vscode.Range(doc.positionAt(0), doc.positionAt(text.length));
        editor.edit(b => b.replace(full, JSON.stringify(sorted, null, 2)));
    } catch { vscode.window.showErrorMessage('Invalid JSON'); }
}
function activate(context) {
    context.subscriptions.push(
        vscode.commands.registerCommand('mikann.jsonSort', () => doSort(false)),
        vscode.commands.registerCommand('mikann.jsonSortReverse', () => doSort(true))
    );
}
module.exports = { activate };
