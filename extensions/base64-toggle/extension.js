const vscode = require('vscode');
function activate(context) {
    context.subscriptions.push(
        vscode.commands.registerCommand('mikann.base64Encode', () => {
            const editor = vscode.window.activeTextEditor;
            if (!editor) return;
            const sel = editor.selection;
            const text = editor.document.getText(sel);
            if (!text) return;
            editor.edit(b => b.replace(sel, Buffer.from(text, 'utf-8').toString('base64')));
        }),
        vscode.commands.registerCommand('mikann.base64Decode', () => {
            const editor = vscode.window.activeTextEditor;
            if (!editor) return;
            const sel = editor.selection;
            const text = editor.document.getText(sel);
            if (!text) return;
            try { editor.edit(b => b.replace(sel, Buffer.from(text, 'base64').toString('utf-8'))); }
            catch { vscode.window.showErrorMessage('Invalid Base64 string'); }
        })
    );
}
module.exports = { activate };
