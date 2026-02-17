const vscode = require('vscode');
function ins(text) {
    const e = vscode.window.activeTextEditor; if (!e) return;
    e.edit(b => b.insert(e.selection.active, text));
}
function activate(context) {
    context.subscriptions.push(
        vscode.commands.registerCommand('mikann.tsIso', () => ins(new Date().toISOString())),
        vscode.commands.registerCommand('mikann.tsUnix', () => ins(String(Math.floor(Date.now() / 1000)))),
        vscode.commands.registerCommand('mikann.tsUnixMs', () => ins(String(Date.now()))),
        vscode.commands.registerCommand('mikann.tsUtc', () => ins(new Date().toUTCString())),
        vscode.commands.registerCommand('mikann.tsLocal', () => ins(new Date().toLocaleString()))
    );
}
module.exports = { activate };
