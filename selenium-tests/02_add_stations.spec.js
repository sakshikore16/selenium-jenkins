const { Builder, By } = require("selenium-webdriver");
const chrome = require("selenium-webdriver/chrome");
const assert = require("assert");

describe("Test Case 2: Add Stations", function () {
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

  it("Adds stations successfully and displays chips", async function () {
    await driver.get("http://localhost:3000");

    // Add first station
    const stationInput = await driver.findElement(By.id("stationName"));
    await stationInput.sendKeys("Mumbai Central");
    
    // Find the add button inside the form
    const addBtn = await driver.findElement(By.css(".inline-form button[type=\"submit\"]"));
    await addBtn.click();

    // Verify it is listed in chips
    const chipRow = await driver.findElement(By.className("chip-row"));
    const chipText = await chipRow.getText();
    assert.ok(chipText.includes("Mumbai Central"));

    // Dashboard count check
    const metrics = await driver.findElements(By.className("metric-tile"));
    const stationsText = await metrics[0].findElement(By.className("metric-value")).getText();
    assert.strictEqual(stationsText, "1");

    // Add second station
    await stationInput.sendKeys("Bandra");
    await addBtn.click();

    const chipText2 = await chipRow.getText();
    assert.ok(chipText2.includes("Bandra"));

    const stationsText2 = await metrics[0].findElement(By.className("metric-value")).getText();
    assert.strictEqual(stationsText2, "2");

    console.log("successful");
  });
});
// successful
