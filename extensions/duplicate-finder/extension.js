const vscode = require('vscode');
function activate(context) {
    context.subscriptions.push(
        vscode.commands.registerCommand('mikann.removeDuplicates', () => {
            const e = vscode.window.activeTextEditor; if (!e) return;
            const lines = e.document.getText().split('\n');
            const unique = [...new Set(lines)];
            const full = new vscode.Range(e.document.positionAt(0), e.document.positionAt(e.document.getText().length));
            e.edit(b => b.replace(full, unique.join('\n')));
            vscode.window.showInformationMessage(`Removed ${lines.length - unique.length} duplicate lines`);
        }),
        vscode.commands.registerCommand('mikann.removeDuplicatesKeepOrder', () => {
            const e = vscode.window.activeTextEditor; if (!e) return;
            const lines = e.document.getText().split('\n');
            const seen = new Set(); const result = [];
            for (const l of lines) { if (!seen.has(l)) { seen.add(l); result.push(l); } }
            const full = new vscode.Range(e.document.positionAt(0), e.document.positionAt(e.document.getText().length));
            e.edit(b => b.replace(full, result.join('\n')));
            vscode.window.showInformationMessage(`Removed ${lines.length - result.length} duplicate lines`);
        }),
        vscode.commands.registerCommand('mikann.countDuplicates', () => {
            const e = vscode.window.activeTextEditor; if (!e) return;
            const lines = e.document.getText().split('\n');
            const counts = {};
            for (const l of lines) counts[l] = (counts[l] || 0) + 1;
            const dups = Object.entries(counts).filter(([, c]) => c > 1);
            vscode.window.showInformationMessage(`Found ${dups.length} lines with duplicates (${lines.length - new Set(lines).size} extra copies)`);
        })
    );
}
module.exports = { activate };
