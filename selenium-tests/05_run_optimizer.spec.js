const { Builder, By } = require("selenium-webdriver");
const chrome = require("selenium-webdriver/chrome");
const assert = require("assert");

describe("Test Case 5: Run Kruskal Optimizer", function () {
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

  it("Runs Kruskal Optimizer and verifies MST result and savings", async function () {
    await driver.get("http://localhost:3000");

    // Click load demo button
    const loadDemoBtn = await driver.findElement(By.css(".start-card-mumbai button.btn-maroon"));
    await loadDemoBtn.click();
    await driver.sleep(500);

    // Click Run Optimizer button
    const optBtn = await driver.findElement(By.className("btn-action"));
    await optBtn.click();
    await driver.sleep(1000);

    // Verify dashboard metrics show optimized costs and savings
    const metrics = await driver.findElements(By.className("metric-tile"));
    const bestPlanCost = await metrics[3].findElement(By.className("metric-value")).getText();
    assert.strictEqual(bestPlanCost, "₹28.7 Crores");

    const savings = await metrics[4].findElement(By.className("metric-value")).getText();
    assert.strictEqual(savings, "₹123 Crores");

    // Check summary box
    const panelResult = await driver.findElement(By.className("panel-result"));
    const summaryText = await panelResult.getText();
    assert.ok(summaryText.includes("Recommended Tracks"));
    assert.ok(summaryText.includes("₹28,70,00,000"));

    // Open technical details panel
    const techToggle = await driver.findElement(By.className("tech-toggle"));
    await techToggle.click();
    await driver.sleep(500);

    // Verify technical body execution steps log is visible and contains Build track:
    const techBody = await driver.findElement(By.className("tech-body"));
    const techText = await techBody.getText();
    assert.ok(techText.includes("Build track:"));

    console.log("successful");
  });
});
// successful
