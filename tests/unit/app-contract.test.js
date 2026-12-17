import { describe, expect, it } from 'vitest';
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';

const appPath = resolve(process.cwd(), 'index27.html');

describe('CNC-PRO-3D application contract', () => {
  it('keeps the main application entry point available', async () => {
    const html = await readFile(appPath, 'utf8');
    expect(html).toContain('<html lang="ru">');
    expect(html).toContain('id="canvas-container"');
    expect(html).toContain('type="module"');
  });

  it('exposes the supported automation API', async () => {
    const html = await readFile(appPath, 'utf8');
    const apiStart = html.lastIndexOf('window.CNC = {');
    expect(apiStart).toBeGreaterThan(-1);

    const apiEnd = html.indexOf('\n};', apiStart);
    expect(apiEnd).toBeGreaterThan(apiStart);
    const api = html.slice(apiStart, apiEnd);

    for (const member of [
      'get THREE()', 'get scene()', 'get stellaMesh()',
      'get assemblyItems()', 'buildBaseCutGeometry',
      'createStellaBrush', 'createCutterBrush',
      'computeNormalCutZCenter', 'getStellaFullDepth',
      'getStellaHalfDepth'
    ]) {
      expect(api, `Missing automation API member: ${member}`).toContain(member);
    }
  });

  it('keeps the core assembly controls in the document', async () => {
    const html = await readFile(appPath, 'utf8');
    for (const id of [
      'btn-add-stella', 'btn-duplicate-stella', 'btn-assembly-group',
      'btn-assembly-ungroup', 'assembly-list', 'file-input',
      'btn-export-stl', 'btn-export-glb'
    ]) {
      expect(html, `Missing application control #${id}`).toContain(`id="${id}"`);
    }
  });
});
