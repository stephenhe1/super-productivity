import { Page, BrowserContext } from '@playwright/test';

/** localStorage keys used by the app (from storage-keys.const.ts) */
export const LS_KEYS = {
  ONBOARDING_PRESET_DONE: 'SUP_ONBOARDING_PRESET_DONE',
  ONBOARDING_HINTS_DONE: 'SUP_ONBOARDING_HINTS_DONE',
  IS_SKIP_TOUR: 'SUP_IS_SHOW_TOUR',
};

/**
 * Sets up a browser context with localStorage values that skip the onboarding
 * preset dialog and hint tour so tests can interact with the app directly.
 */
export async function skipOnboarding(context: BrowserContext): Promise<void> {
  await context.addInitScript(
    ({ keys }: { keys: typeof LS_KEYS }) => {
      localStorage.setItem(keys.ONBOARDING_PRESET_DONE, 'true');
      localStorage.setItem(keys.ONBOARDING_HINTS_DONE, 'true');
      localStorage.setItem(keys.IS_SKIP_TOUR, 'true');
    },
    { keys: LS_KEYS },
  );
}

/**
 * Waits for the Angular app to finish loading its data.
 *
 * Strategy:
 * - Waits for app-root (always present once bootstrapped)
 * - Waits for main-header .wrapper (present when data is loaded)
 *   Note: during onboarding, magic-side-nav has visibility:hidden, so we
 *   do NOT check for the side nav here — it would fail on fresh load.
 * - Waits for networkidle to let lazy route chunks render
 */
export async function waitForAppLoad(page: Page): Promise<void> {
  // Wait for the app root to be present
  await page.waitForSelector('app-root', { timeout: 15000 });
  // Wait for the main header to render (it renders once isDataLoaded() = true)
  await page.waitForSelector('main-header', { timeout: 15000 });
  // Give the lazily-loaded route component time to render
  await page.waitForLoadState('networkidle', { timeout: 10000 }).catch(() => {
    // networkidle may not be reached on all pages; continue anyway
  });
}

/**
 * Opens the add-task bar in the current work context by clicking the
 * header "add" button (.tour-addBtn).
 */
export async function openAddTaskBar(page: Page): Promise<void> {
  const addBtn = page.locator('.tour-addBtn');
  await addBtn.waitFor({ state: 'visible', timeout: 10000 });
  await addBtn.click();
  // Wait for the task input to appear
  await page.waitForSelector('add-task-bar input', { timeout: 10000 });
}

/**
 * Adds a new task by opening the add-task bar and typing the title.
 * After pressing Enter, the bar stays open (cleared) ready for another task.
 * We then press Escape to close it and return to the normal task view.
 */
export async function addTask(page: Page, title: string): Promise<void> {
  await openAddTaskBar(page);
  await page.fill('add-task-bar input', title);
  await page.keyboard.press('Enter');
  // After Enter the input is cleared but the bar stays open.
  // Wait briefly for the task to be dispatched, then close the bar.
  await page.waitForTimeout(500);
  await page.keyboard.press('Escape');
  // Wait for the add-task-bar to close
  await page.waitForSelector('add-task-bar', { state: 'hidden', timeout: 10000 });
}

/** Navigate to a hash-based route and wait for the app to settle */
export async function navigateTo(page: Page, hash: string): Promise<void> {
  await page.goto(hash, { waitUntil: 'networkidle' });
  await waitForAppLoad(page);
}
