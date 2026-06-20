package com.railway;

import org.junit.jupiter.api.Test;
import org.openqa.selenium.By;
import org.openqa.selenium.WebElement;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertFalse;

public class InitialStateTest extends BaseTest {

    @Test
    public void testInitialState() throws InterruptedException {
        driver.get("http://localhost:3000");
        Thread.sleep(2000); // Pause to let the viewer see the initial state

        // Header check
        WebElement header = driver.findElement(By.className("top-bar-title"));
        assertEquals("Railway Track Cost Reduction", header.getText());

        // Dashboard metrics list
        List<WebElement> metrics = driver.findElements(By.className("metric-tile"));
        assertEquals(5, metrics.size());

        // Stations
        String stationsVal = metrics.get(0).findElement(By.className("metric-value")).getText();
        assertEquals("0", stationsVal);

        // Track Routes
        String routesVal = metrics.get(1).findElement(By.className("metric-value")).getText();
        assertEquals("0", routesVal);

        // All Tracks Cost
        String allCostVal = metrics.get(2).findElement(By.className("metric-value")).getText();
        assertEquals("—", allCostVal);

        // Best Plan Cost
        String bestCostVal = metrics.get(3).findElement(By.className("metric-value")).getText();
        assertEquals("—", bestCostVal);

        // Savings
        String savingsVal = metrics.get(4).findElement(By.className("metric-value")).getText();
        assertEquals("—", savingsVal);

        // Run Optimizer button is disabled
        WebElement optBtn = driver.findElement(By.className("btn-action"));
        assertFalse(optBtn.isEnabled());

        System.out.println("successful");
    }
}
// successful
