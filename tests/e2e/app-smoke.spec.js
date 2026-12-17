import { test, expect } from '@playwright/test';

test.describe('CNC-PRO-3D startup', () => {
  test('loads the CAD workspace and initializes the Three.js scene', async ({ page }) => {
    const pageErrors = [];
    page.on('pageerror', error => pageErrors.push(error.message));

    await page.goto('/index27.html');
    await expect(page.locator('#canvas-container canvas')).toBeVisible();
    await page.waitForFunction(() => Boolean(window.CNC?.THREE && window.CNC?.scene));

    const state = await page.evaluate(() => ({
      isScene: window.CNC.scene.isScene,
      isThree: Boolean(window.CNC.THREE?.REVISION),
      assemblyItems: window.CNC.assemblyItems,
      canvasCount: document.querySelectorAll('#canvas-container canvas').length
    }));

    expect(state.isScene).toBe(true);
    expect(state.isThree).toBe(true);
    expect(state.canvasCount).toBe(1);
    expect(Array.isArray(state.assemblyItems)).toBe(true);
    expect(pageErrors).toEqual([]);
  });

  test('renders the primary project and assembly controls', async ({ page }) => {
    await page.goto('/index27.html');
    await expect(page.locator('#btn-add-stella')).toBeAttached();
    await expect(page.locator('#btn-assembly-group')).toBeAttached();
    await expect(page.locator('#assembly-list')).toBeAttached();
    await expect(page.locator('#btn-export-stl')).toBeAttached();
  });
});
