const vscode = require('vscode');
const WORDS = 'lorem ipsum dolor sit amet consectetur adipiscing elit sed do eiusmod tempor incididunt ut labore et dolore magna aliqua ut enim ad minim veniam quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur excepteur sint occaecat cupidatat non proident sunt in culpa qui officia deserunt mollit anim id est laborum'.split(' ');
function sentence() {
    const len = 8 + Math.floor(Math.random() * 12);
    const s = Array.from({ length: len }, () => WORDS[Math.floor(Math.random() * WORDS.length)]).join(' ');
    return s.charAt(0).toUpperCase() + s.slice(1) + '.';
}
function paragraph() { return Array.from({ length: 4 + Math.floor(Math.random() * 4) }, sentence).join(' '); }
function activate(context) {
    context.subscriptions.push(
        vscode.commands.registerCommand('mikann.loremParagraph', () => {
            const e = vscode.window.activeTextEditor; if (!e) return;
            e.edit(b => b.insert(e.selection.active, paragraph()));
        }),
        vscode.commands.registerCommand('mikann.lorem3', () => {
            const e = vscode.window.activeTextEditor; if (!e) return;
            e.edit(b => b.insert(e.selection.active, [paragraph(), paragraph(), paragraph()].join('\n\n')));
        }),
        vscode.commands.registerCommand('mikann.loremSentence', () => {
            const e = vscode.window.activeTextEditor; if (!e) return;
            e.edit(b => b.insert(e.selection.active, sentence()));
        })
    );
}
module.exports = { activate };
