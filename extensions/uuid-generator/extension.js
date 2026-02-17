const vscode = require('vscode');

function uuid() {
    return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, c => {
        const r = Math.random() * 16 | 0;
        return (c === 'x' ? r : (r & 0x3 | 0x8)).toString(16);
    });
}

function activate(context) {
    context.subscriptions.push(
        vscode.commands.registerCommand('mikann.insertUuid', () => {
            const editor = vscode.window.activeTextEditor;
            if (!editor) return;
            editor.edit(b => b.insert(editor.selection.active, uuid()));
        }),
        vscode.commands.registerCommand('mikann.insertUuid5', () => {
            const editor = vscode.window.activeTextEditor;
            if (!editor) return;
            const ids = Array.from({ length: 5 }, () => uuid()).join('\n');
            editor.edit(b => b.insert(editor.selection.active, ids));
        }),
        vscode.commands.registerCommand('mikann.insertUuidNoDash', () => {
            const editor = vscode.window.activeTextEditor;
            if (!editor) return;
            editor.edit(b => b.insert(editor.selection.active, uuid().replace(/-/g, '')));
        })
    );
}

module.exports = { activate };
