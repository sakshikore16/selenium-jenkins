package com.railway;

import org.junit.jupiter.api.Test;
import org.openqa.selenium.By;
import org.openqa.selenium.WebElement;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;

public class LoadMumbaiDemoTest extends BaseTest {

    @Test
    public void testLoadMumbaiDemo() throws InterruptedException {
        driver.get("http://localhost:3000");
        Thread.sleep(1500); // Pause to see the initial empty dashboard

        // Load Mumbai Demo
        WebElement loadDemoBtn = driver.findElement(By.cssSelector(".start-card-mumbai button.btn-maroon"));
        Thread.sleep(1500); // Pause before clicking
        loadDemoBtn.click();

        // Wait brief moment for React state update and visual observation
        Thread.sleep(2500);

        // Verify stats: 5 stations, 8 routes, ₹151.7 Crores
        List<WebElement> metrics = driver.findElements(By.className("metric-tile"));
        
        String stationsVal = metrics.get(0).findElement(By.className("metric-value")).getText();
        assertEquals("5", stationsVal);

        String routesVal = metrics.get(1).findElement(By.className("metric-value")).getText();
        assertEquals("8", routesVal);

        String allCost = metrics.get(2).findElement(By.className("metric-value")).getText();
        assertEquals("₹151.7 Crores", allCost);

        // Verify All Track Options has 8 rows
        WebElement tableBody = driver.findElement(By.cssSelector(".data-table tbody"));
        List<WebElement> rows = tableBody.findElements(By.tagName("tr"));
        assertEquals(8, rows.size());

        System.out.println("successful");
    }
}
// successful
