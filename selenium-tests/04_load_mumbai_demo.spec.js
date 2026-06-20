const { Builder, By } = require("selenium-webdriver");
const chrome = require("selenium-webdriver/chrome");
const assert = require("assert");

describe("Test Case 4: Load Mumbai Demo", function () {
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

  it("Loads Mumbai Western Line preloaded demo network", async function () {
    await driver.get("http://localhost:3000");

    // Click load demo button
    const loadDemoBtn = await driver.findElement(By.css(".start-card-mumbai button.btn-maroon"));
    await loadDemoBtn.click();

    // Give it a brief moment to update state
    await driver.sleep(1000);

    // Verify stats updated for 5 stations, 8 routes, ₹151.7 Crores original cost
    const metrics = await driver.findElements(By.className("metric-tile"));

    const stationsText = await metrics[0].findElement(By.className("metric-value")).getText();
    assert.strictEqual(stationsText, "5");

    const routesText = await metrics[1].findElement(By.className("metric-value")).getText();
    assert.strictEqual(routesText, "8");

    const allTracksCost = await metrics[2].findElement(By.className("metric-value")).getText();
    assert.strictEqual(allTracksCost, "₹151.7 Crores");

    // Verify the table contains 8 entries
    const tableBody = await driver.findElement(By.css(".data-table tbody"));
    const rows = await tableBody.findElements(By.tagName("tr"));
    assert.strictEqual(rows.length, 8);

    console.log("successful");
  });
});
// successful
