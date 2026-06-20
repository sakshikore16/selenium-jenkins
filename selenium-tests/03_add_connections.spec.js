const { Builder, By } = require("selenium-webdriver");
const chrome = require("selenium-webdriver/chrome");
const assert = require("assert");

describe("Test Case 3: Add Connection Routes", function () {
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

  it("Adds connection routes with construction costs", async function () {
    await driver.get("http://localhost:3000");

    // Add stations Dadar and Kurla
    const stationInput = await driver.findElement(By.id("stationName"));
    const addBtn = await driver.findElement(By.css(".inline-form button[type=\"submit\"]"));
    
    await stationInput.sendKeys("Dadar");
    await addBtn.click();
    await stationInput.sendKeys("Kurla");
    await addBtn.click();

    // Fill connection form
    const sourceSelect = await driver.findElement(By.id("source"));
    await sourceSelect.sendKeys("Dadar");

    const destSelect = await driver.findElement(By.id("destination"));
    await destSelect.sendKeys("Kurla");

    const costInput = await driver.findElement(By.id("cost"));
    await costInput.sendKeys("150000000"); // ₹15 Crores

    const addRouteBtn = await driver.findElement(By.css("form button.btn-teal"));
    await addRouteBtn.click();

    // Verify connections table
    const table = await driver.findElement(By.className("data-table"));
    const tableText = await table.getText();
    assert.ok(tableText.includes("Dadar"));
    assert.ok(tableText.includes("Kurla"));
    assert.ok(tableText.includes("15,00,00,000"));

    // Verify dashboard updates
    const metrics = await driver.findElements(By.className("metric-tile"));
    const routesText = await metrics[1].findElement(By.className("metric-value")).getText();
    assert.strictEqual(routesText, "1");

    const allTracksCost = await metrics[2].findElement(By.className("metric-value")).getText();
    assert.strictEqual(allTracksCost, "₹15 Crores");

    console.log("successful");
  });
});
// successful
