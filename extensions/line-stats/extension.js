const vscode = require('vscode');
let statusBar;
function updateStats() {
    const e = vscode.window.activeTextEditor;
    if (!e || !statusBar) return;
    const sel = e.selection;
    const text = sel.isEmpty ? e.document.getText() : e.document.getText(sel);
    const lines = text.split('\n').length;
    const words = text.trim() ? text.trim().split(/\s+/).length : 0;
    const chars = text.length;
    const prefix = sel.isEmpty ? '' : 'Sel: ';
    statusBar.text = `${prefix}${lines} lines | ${words} words | ${chars} chars`;
    statusBar.show();
}
function activate(context) {
    statusBar = vscode.window.createStatusBarItem(vscode.StatusBarAlignment.Right, 100);
    statusBar.command = 'mikann.showStats';
    context.subscriptions.push(statusBar);
    context.subscriptions.push(
        vscode.window.onDidChangeActiveTextEditor(updateStats),
        vscode.window.onDidChangeTextEditorSelection(updateStats),
        vscode.workspace.onDidChangeTextDocument(updateStats),
        vscode.commands.registerCommand('mikann.showStats', () => {
            const e = vscode.window.activeTextEditor; if (!e) return;
            const text = e.document.getText();
            const lines = text.split('\n').length;
            const words = text.trim() ? text.trim().split(/\s+/).length : 0;
            const chars = text.length;
            const blanks = text.split('\n').filter(l => !l.trim()).length;
            vscode.window.showInformationMessage(`Lines: ${lines} | Words: ${words} | Chars: ${chars} | Blank Lines: ${blanks}`);
        })
    );
    updateStats();
}
module.exports = { activate };
