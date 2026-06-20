package com.railway;

import org.junit.jupiter.api.Test;
import org.openqa.selenium.By;
import org.openqa.selenium.WebElement;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

public class AddStationsTest extends BaseTest {

    @Test
    public void testAddStations() throws InterruptedException {
        driver.get("http://localhost:3000");
        Thread.sleep(1000);

        // Add first station
        WebElement stationInput = driver.findElement(By.id("stationName"));
        stationInput.sendKeys("Mumbai Central");
        Thread.sleep(1500); // Pause to see typing

        WebElement addBtn = driver.findElement(By.cssSelector(".inline-form button[type='submit']"));
        addBtn.click();
        Thread.sleep(1500); // Pause to see station chip added

        // Verify chips contains station
        WebElement chipRow = driver.findElement(By.className("chip-row"));
        assertTrue(chipRow.getText().contains("Mumbai Central"));

        // Dashboard check
        List<WebElement> metrics = driver.findElements(By.className("metric-tile"));
        String stationsVal1 = metrics.get(0).findElement(By.className("metric-value")).getText();
        assertEquals("1", stationsVal1);

        // Add second station
        stationInput.sendKeys("Bandra");
        Thread.sleep(1500); // Pause to see typing

        addBtn.click();
        Thread.sleep(1500); // Pause to see Bandra chip added

        assertTrue(chipRow.getText().contains("Bandra"));

        String stationsVal2 = metrics.get(0).findElement(By.className("metric-value")).getText();
        assertEquals("2", stationsVal2);

        System.out.println("successful");
    }
}
// successful
