
const { test, expect } = require('@playwright/test');

test('Automatically add my daily routine tasks', async ({ page }) => {

    // STEP 1: Open TodoMVC application
    await page.goto('https://demo.playwright.dev/todomvc/');

    console.log('TodoMVC application opened successfully');

    // STEP 2: Define my daily schedule
    const dailyTasks = [
        '8:00 AM - Have breakfast',

        '9:00 AM - Take follow-up from HR Manager',

        '9:00 AM - Take follow-up from Finance Manager',

        '11:00 AM - Leave for office',

        '2:00 PM - Have lunch',

        '4:00 PM - 6:00 PM - Meeting slot',

        '8:00 PM - Return home',

        '9:00 PM onwards - Family time'
    ];

    // STEP 3: Locate the input field
    const taskInput = page.getByPlaceholder(
        'What needs to be done?'
    );

    // STEP 4: Enter all daily tasks
    for (const task of dailyTasks) {

        await taskInput.fill(task);

        await taskInput.press('Enter');

        console.log(`Task added: ${task}`);

        // Verify task is successfully added
        await expect(page.getByText(task, { exact: true }))
            .toBeVisible();

    }

    // STEP 5: Verify total number of tasks
    const todoItems = page.locator('.todo-list li');

    await expect(todoItems).toHaveCount(dailyTasks.length);

    console.log('All 8 daily tasks added successfully');

    // STEP 6: Verify that all tasks remain pending
    for (const task of dailyTasks) {

        const taskItem = todoItems.filter({
            hasText: task
        });

        await expect(taskItem).not.toHaveClass(/completed/);

        await expect(taskItem.getByRole('checkbox'))
            .not.toBeChecked();

        console.log(`Pending task verified: ${task}`);
    }

    // STEP 7: Verify pending task count
    await expect(page.locator('.todo-count'))
        .toContainText('8 items left');

    console.log('All tasks are pending.');

    console.log('====================================');
    console.log('DAILY TASK AUTOMATION COMPLETED');
    console.log('Total tasks added: 8');
    console.log('Completed automatically: 0');
    console.log('Pending tasks: 8');
    console.log('====================================');

});
