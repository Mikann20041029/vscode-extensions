const vscode = require('vscode');
function words(s) { return s.replace(/([a-z])([A-Z])/g, '$1 $2').replace(/[_\-]+/g, ' ').trim().split(/\s+/).map(w => w.toLowerCase()); }
function toCamel(s) { const w = words(s); return w[0] + w.slice(1).map(x => x[0].toUpperCase() + x.slice(1)).join(''); }
function toPascal(s) { return words(s).map(w => w[0].toUpperCase() + w.slice(1)).join(''); }
function toSnake(s) { return words(s).join('_'); }
function toScream(s) { return words(s).join('_').toUpperCase(); }
function toKebab(s) { return words(s).join('-'); }
function toTitle(s) { return words(s).map(w => w[0].toUpperCase() + w.slice(1)).join(' '); }
function convert(fn) {
    const e = vscode.window.activeTextEditor; if (!e) return;
    const sel = e.selection; const text = e.document.getText(sel);
    if (!text) return;
    e.edit(b => b.replace(sel, fn(text)));
}
function activate(context) {
    context.subscriptions.push(
        vscode.commands.registerCommand('mikann.toCamel', () => convert(toCamel)),
        vscode.commands.registerCommand('mikann.toPascal', () => convert(toPascal)),
        vscode.commands.registerCommand('mikann.toSnake', () => convert(toSnake)),
        vscode.commands.registerCommand('mikann.toScreamSnake', () => convert(toScream)),
        vscode.commands.registerCommand('mikann.toKebab', () => convert(toKebab)),
        vscode.commands.registerCommand('mikann.toTitle', () => convert(toTitle))
    );
}
module.exports = { activate };
