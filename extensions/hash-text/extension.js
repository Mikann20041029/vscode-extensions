const vscode = require('vscode');
const crypto = require('crypto');
function hashCmd(algo) {
    return () => {
        const e = vscode.window.activeTextEditor; if (!e) return;
        const text = e.document.getText(e.selection);
        if (!text) { vscode.window.showWarningMessage('Select text first'); return; }
        const hash = crypto.createHash(algo).update(text, 'utf8').digest('hex');
        vscode.window.showInformationMessage(`${algo.toUpperCase()}: ${hash}`);
        vscode.env.clipboard.writeText(hash);
    };
}
function activate(context) {
    context.subscriptions.push(
        vscode.commands.registerCommand('mikann.hashSha256', hashCmd('sha256')),
        vscode.commands.registerCommand('mikann.hashSha512', hashCmd('sha512')),
        vscode.commands.registerCommand('mikann.hashMd5', hashCmd('md5')),
        vscode.commands.registerCommand('mikann.hashSha1', hashCmd('sha1'))
    );
}
module.exports = { activate };
