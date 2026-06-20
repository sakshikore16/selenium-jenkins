package com.railway;

import org.junit.jupiter.api.Test;
import org.openqa.selenium.By;
import org.openqa.selenium.WebElement;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

public class AddConnectionsTest extends BaseTest {

    @Test
    public void testAddConnections() throws InterruptedException {
        driver.get("http://localhost:3000");
        Thread.sleep(1000);

        // Add two stations first
        WebElement stationInput = driver.findElement(By.id("stationName"));
        WebElement addBtn = driver.findElement(By.cssSelector(".inline-form button[type='submit']"));

        stationInput.sendKeys("Dadar");
        addBtn.click();
        Thread.sleep(1000); // Pause to see Dadar chip
        
        stationInput.sendKeys("Kurla");
        addBtn.click();
        Thread.sleep(1000); // Pause to see Kurla chip

        // Fill connection form
        WebElement sourceSelect = driver.findElement(By.id("source"));
        sourceSelect.sendKeys("Dadar");
        Thread.sleep(1000); // Pause to see dropdown selection

        WebElement destSelect = driver.findElement(By.id("destination"));
        destSelect.sendKeys("Kurla");
        Thread.sleep(1000); // Pause to see dropdown selection

        WebElement costInput = driver.findElement(By.id("cost"));
        costInput.sendKeys("150000000"); // ₹15 Crores
        Thread.sleep(1500); // Pause to see typed cost

        WebElement addRouteBtn = driver.findElement(By.cssSelector("form button.btn-teal"));
        addRouteBtn.click();
        Thread.sleep(2000); // Pause to see route added to the table

        // Verify connection options table shows entries
        WebElement table = driver.findElement(By.className("data-table"));
        String tableText = table.getText();
        assertTrue(tableText.contains("Dadar"));
        assertTrue(tableText.contains("Kurla"));
        assertTrue(tableText.contains("15,00,00,000"));

        // Verify metrics
        List<WebElement> metrics = driver.findElements(By.className("metric-tile"));
        String routesVal = metrics.get(1).findElement(By.className("metric-value")).getText();
        assertEquals("1", routesVal);

        String allCost = metrics.get(2).findElement(By.className("metric-value")).getText();
        assertEquals("₹15 Crores", allCost);

        System.out.println("successful");
    }
}
// successful
