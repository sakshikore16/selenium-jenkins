const { Builder, By } = require("selenium-webdriver");
const chrome = require("selenium-webdriver/chrome");
const assert = require("assert");

describe("Test Case 1: Initial State Checks", function () {
  let driver;

  before(async function () {
    let options = new chrome.Options();
    options.addArguments("--headless");
    options.addArguments("--no-sandbox");
    options.addArguments("--disable-dev-shm-usage");
    options.addArguments("--window-size=1280,800");

    driver = await new Builder()
      .forBrowser("chrome")
      .setChromeOptions(options)
      .build();
  });

  after(async function () {
    if (driver) {
      await driver.quit();
    }
  });

  it("Verifies initial dashboard and empty state", async function () {
    await driver.get("http://localhost:3000");

    // Header check
    const header = await driver.findElement(By.className("top-bar-title"));
    const headerText = await header.getText();
    assert.strictEqual(headerText, "Railway Track Cost Reduction");

    // Dashboard metrics
    const metrics = await driver.findElements(By.className("metric-tile"));
    
    // Stations is index 0
    const stationsText = await metrics[0].findElement(By.className("metric-value")).getText();
    assert.strictEqual(stationsText, "0");

    // Track Routes is index 1
    const routesText = await metrics[1].findElement(By.className("metric-value")).getText();
    assert.strictEqual(routesText, "0");

    // All Tracks Cost is index 2
    const allTracksCost = await metrics[2].findElement(By.className("metric-value")).getText();
    assert.strictEqual(allTracksCost, "—");

    // Best Plan Cost is index 3
    const bestPlanCost = await metrics[3].findElement(By.className("metric-value")).getText();
    assert.strictEqual(bestPlanCost, "—");

    // You Save is index 4
    const savings = await metrics[4].findElement(By.className("metric-value")).getText();
    assert.strictEqual(savings, "—");

    // Optimizer button should be disabled
    const optBtn = await driver.findElement(By.className("btn-action"));
    const isEnabled = await optBtn.isEnabled();
    assert.strictEqual(isEnabled, false);

    console.log("successful");
  });
});
// successful
