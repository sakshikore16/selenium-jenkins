package com.railway;

import org.junit.jupiter.api.Test;
import org.openqa.selenium.By;
import org.openqa.selenium.WebElement;

import java.util.List;

import static org.junit.jupiter.api.Assertions.assertEquals;
import static org.junit.jupiter.api.Assertions.assertTrue;

public class RunOptimizerTest extends BaseTest {

    @Test
    public void testRunOptimizer() throws InterruptedException {
        driver.get("http://localhost:3000");
        Thread.sleep(1500); // Pause to see initial empty dashboard

        // Load Mumbai Demo
        WebElement loadDemoBtn = driver.findElement(By.cssSelector(".start-card-mumbai button.btn-maroon"));
        Thread.sleep(1500); // Pause before loading demo
        loadDemoBtn.click();
        Thread.sleep(2000); // Pause to see demo data loaded

        // Run Optimizer
        WebElement optBtn = driver.findElement(By.className("btn-action"));
        Thread.sleep(1500); // Pause before running optimizer
        optBtn.click();
        Thread.sleep(2500); // Pause to see Kruskal algorithm results rendered

        // Verify dashboard metrics for Best Plan and Savings
        List<WebElement> metrics = driver.findElements(By.className("metric-tile"));
        String bestPlan = metrics.get(3).findElement(By.className("metric-value")).getText();
        assertEquals("₹28.7 Crores", bestPlan);

        String savings = metrics.get(4).findElement(By.className("metric-value")).getText();
        assertEquals("₹123 Crores", savings);

        // Check recommended tracks summary panel
        WebElement panelResult = driver.findElement(By.className("panel-result"));
        String resultText = panelResult.getText();
        assertTrue(resultText.contains("Recommended Tracks"));
        assertTrue(resultText.contains("₹28,70,00,000"));

        // Open technical details panel
        WebElement techToggle = driver.findElement(By.className("tech-toggle"));
        Thread.sleep(1500); // Pause before opening technical details
        techToggle.click();
        Thread.sleep(2000); // Pause to see expanded execution logs

        // Verify technical details step execution log
        WebElement techBody = driver.findElement(By.className("tech-body"));
        String techText = techBody.getText();
        assertTrue(techText.contains("Build track:"));

        System.out.println("successful");
    }
}
// successful
