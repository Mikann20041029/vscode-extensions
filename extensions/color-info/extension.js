const vscode = require('vscode');
function hexToRgb(hex) {
    const m = hex.replace('#', '').match(/.{2}/g);
    if (!m || m.length < 3) return null;
    return m.slice(0, 3).map(x => parseInt(x, 16));
}
function rgbToHex(r, g, b) { return '#' + [r, g, b].map(x => x.toString(16).padStart(2, '0')).join(''); }
function rgbToHsl(r, g, b) {
    r /= 255; g /= 255; b /= 255;
    const max = Math.max(r, g, b), min = Math.min(r, g, b), d = max - min;
    let h = 0, s = 0, l = (max + min) / 2;
    if (d) {
        s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
        if (max === r) h = ((g - b) / d + (g < b ? 6 : 0)) / 6;
        else if (max === g) h = ((b - r) / d + 2) / 6;
        else h = ((r - g) / d + 4) / 6;
    }
    return [Math.round(h * 360), Math.round(s * 100), Math.round(l * 100)];
}
function parseColor(text) {
    text = text.trim();
    const hexM = text.match(/^#?([0-9a-fA-F]{6})$/);
    if (hexM) { const rgb = hexToRgb(hexM[1]); return rgb ? { r: rgb[0], g: rgb[1], b: rgb[2] } : null; }
    const rgbM = text.match(/rgb\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)/i);
    if (rgbM) return { r: +rgbM[1], g: +rgbM[2], b: +rgbM[3] };
    return null;
}
function convert(format) {
    const e = vscode.window.activeTextEditor; if (!e) return;
    const text = e.document.getText(e.selection);
    const c = parseColor(text);
    if (!c) { vscode.window.showErrorMessage('Select a valid color (e.g. #ff5733 or rgb(255,87,51))'); return; }
    let result;
    if (format === 'hex') result = rgbToHex(c.r, c.g, c.b);
    else if (format === 'rgb') result = `rgb(${c.r}, ${c.g}, ${c.b})`;
    else { const [h, s, l] = rgbToHsl(c.r, c.g, c.b); result = `hsl(${h}, ${s}%, ${l}%)`; }
    e.edit(b => b.replace(e.selection, result));
}
function activate(context) {
    context.subscriptions.push(
        vscode.commands.registerCommand('mikann.colorToHex', () => convert('hex')),
        vscode.commands.registerCommand('mikann.colorToRgb', () => convert('rgb')),
        vscode.commands.registerCommand('mikann.colorToHsl', () => convert('hsl'))
    );
}
module.exports = { activate };
