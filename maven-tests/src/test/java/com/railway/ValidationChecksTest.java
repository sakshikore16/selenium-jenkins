package com.railway;

import org.junit.jupiter.api.Test;
import org.openqa.selenium.Alert;
import org.openqa.selenium.By;
import org.openqa.selenium.WebElement;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;
import static org.junit.jupiter.api.Assertions.assertTrue;

public class ValidationChecksTest extends BaseTest {

    @Test
    public void testValidationChecks() throws InterruptedException {
        driver.get("http://localhost:3000");
        Thread.sleep(1500); // Pause to see initial empty dashboard

        // Run Optimizer button is disabled
        WebElement optBtn = driver.findElement(By.className("btn-action"));
        assertFalse(optBtn.isEnabled());

        // Add 1 station and verify Step 2 form is not showing
        WebElement stationInput = driver.findElement(By.id("stationName"));
        WebElement addBtn = driver.findElement(By.cssSelector(".inline-form button[type='submit']"));

        stationInput.sendKeys("Andheri");
        Thread.sleep(1500); // Pause to see typing "Andheri"
        addBtn.click();
        Thread.sleep(1500); // Pause to see Andheri chip added

        String bodyText = driver.findElement(By.tagName("body")).getText();
        assertTrue(bodyText.contains("Add at least 2 stations first."));

        // Add second station so form appears
        stationInput.sendKeys("Borivali");
        Thread.sleep(1500); // Pause to see typing "Borivali"
        addBtn.click();
        Thread.sleep(1500); // Pause to see Borivali chip added

        // Connect a station to itself
        WebElement sourceSelect = driver.findElement(By.id("source"));
        sourceSelect.sendKeys("Andheri");
        Thread.sleep(1000); // Pause to see source selection

        WebElement destSelect = driver.findElement(By.id("destination"));
        destSelect.sendKeys("Andheri");
        Thread.sleep(1000); // Pause to see destination selection

        WebElement costInput = driver.findElement(By.id("cost"));
        costInput.sendKeys("50000000");
        Thread.sleep(1500); // Pause to see cost input

        WebElement addRouteBtn = driver.findElement(By.cssSelector("form button.btn-teal"));
        addRouteBtn.click();
        Thread.sleep(2000); // Pause before verifying and handling the alert

        // Verify alert text
        Alert alert = driver.switchTo().alert();
        assertEquals("Please pick two different stations.", alert.getText());
        Thread.sleep(2000); // Pause to let the viewer see the alert popup
        alert.accept();
        Thread.sleep(1500); // Pause after closing the alert

        // Add valid connection
        sourceSelect.sendKeys("Andheri");
        Thread.sleep(1000);
        destSelect.sendKeys("Borivali");
        Thread.sleep(1000);
        costInput.sendKeys("100000000");
        Thread.sleep(1500);
        addRouteBtn.click();
        Thread.sleep(2000); // Pause to see the valid route added to the table

        // Attempt duplicate connection
        sourceSelect.sendKeys("Andheri");
        Thread.sleep(1000);
        destSelect.sendKeys("Borivali");
        Thread.sleep(1000);
        costInput.sendKeys("120000000");
        Thread.sleep(1500);
        addRouteBtn.click();
        Thread.sleep(2000); // Pause before verifying and handling the duplicate alert

        // Verify alert for duplicate connection
        alert = driver.switchTo().alert();
        assertEquals("This track route is already added.", alert.getText());
        Thread.sleep(2000); // Pause to let the viewer see the duplicate alert popup
        alert.accept();
        Thread.sleep(1500);

        System.out.println("successful");
    }
}
// successful
