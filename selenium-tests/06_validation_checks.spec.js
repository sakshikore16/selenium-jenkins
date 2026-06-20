const { Builder, By } = require("selenium-webdriver");
const chrome = require("selenium-webdriver/chrome");
const assert = require("assert");

describe("Test Case 6: Validation Checks", function () {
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

  it("Handles validation and edge case errors gracefully", async function () {
    await driver.get("http://localhost:3000");

    // Optimizer button should be disabled
    const optBtn = await driver.findElement(By.className("btn-action"));
    const isEnabled = await optBtn.isEnabled();
    assert.strictEqual(isEnabled, false);

    // Add only 1 station and verify Step 2 form is not showing
    const stationInput = await driver.findElement(By.id("stationName"));
    const addBtn = await driver.findElement(By.css(".inline-form button[type=\"submit\"]"));
    
    await stationInput.sendKeys("Andheri");
    await addBtn.click();
    await driver.sleep(500);

    const bodyText = await driver.findElement(By.tagName("body")).getText();
    assert.ok(bodyText.includes("Add at least 2 stations first."));

    // Add another station so the form appears
    await stationInput.sendKeys("Borivali");
    await addBtn.click();
    await driver.sleep(500);

    // Attempt to connect a station to itself
    const sourceSelect = await driver.findElement(By.id("source"));
    await sourceSelect.sendKeys("Andheri");

    const destSelect = await driver.findElement(By.id("destination"));
    await destSelect.sendKeys("Andheri");

    const costInput = await driver.findElement(By.id("cost"));
    await costInput.sendKeys("50000000");

    const addRouteBtn = await driver.findElement(By.css("form button.btn-teal"));
    await addRouteBtn.click();

    // Check alert message
    let alert = await driver.switchTo().alert();
    let alertText = await alert.getText();
    assert.strictEqual(alertText, "Please pick two different stations.");
    await alert.accept();
    await driver.sleep(500);

    // Add a valid route
    await sourceSelect.sendKeys("Andheri");
    await destSelect.sendKeys("Borivali");
    await costInput.sendKeys("100000000");
    await addRouteBtn.click();
    await driver.sleep(500);

    // Try adding the duplicate route
    await sourceSelect.sendKeys("Andheri");
    await destSelect.sendKeys("Borivali");
    await costInput.sendKeys("120000000");
    await addRouteBtn.click();
    await driver.sleep(500);

    // Check duplicate alert message
    alert = await driver.switchTo().alert();
    alertText = await alert.getText();
    assert.strictEqual(alertText, "This track route is already added.");
    await alert.accept();

    console.log("successful");
  });
});
// successful
