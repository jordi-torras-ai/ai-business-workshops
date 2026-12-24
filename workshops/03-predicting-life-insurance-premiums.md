# Workshop 3 — Predicting life insurance premiums

*Jordi Torras*

An Ohio insurer has quoted **$47 a month** for $10,000 of whole life insurance. The applicant is a 68-year-old woman who doesn’t use tobacco. Her broker thinks United of Omaha would charge less and asks for a discount.

Imagine we work for the insurer and have only part of United of Omaha’s rate table. Can we estimate the missing price accurately enough to decide whether to lower our offer?

## The data

[Nectar’s Ohio life insurance comparison](https://nectarinsure.com/articles/life-insurance-data-and-underwriting) · [Download the CSV](https://nectarinsure.com/assets/data/ohio-level-vs-guaranteed-whole-life.csv)

The broker and our offer are fictional. On 4 December 2026, Nectar compared published rates for **248 combinations** of age, sex, tobacco use and coverage. Each row gives two monthly premiums in US dollars for the same example profile.

We’ll use **United of Omaha’s Living Promise level benefit** as the competing product. Assume the applicant qualifies for it. The other product, Gerber Guaranteed Life, has different eligibility and benefit rules. Combining their prices would make the comparison harder to interpret.

## 1. Download the rate table

```text
Imagine we work for a life insurer in Ohio. We want to estimate
a competitor’s monthly premium from a partial rate table.

Work in the current project folder. Use your judgment to choose
clear filenames and organise the files into subfolders. Give each
step its own Python script and standalone HTML page.

Write a Python script that downloads this CSV and saves it locally.

https://nectarinsure.com/assets/data/ohio-level-vs-guaranteed-whole-life.csv

Set aside every row for ages 53, 58, 63, 68, 73 and 78 for testing.
Save the training and test rows separately for the next steps.
Generate an HTML overview of the columns, the number of profiles
in each group and a few examples from the training data.

Run the script and give me a link to the page. Keep the prices for
the test ages hidden until the final exercise.
```

**Discuss** — Why would we want to hide every price for age 68, even the prices for other coverage amounts?

## 2. Explore what drives the premium

```text
Write a new Python script that generates a standalone HTML
exploratory data analysis (EDA) report using the training rows.

Focus on United of Omaha’s monthly premium, level_monthly_usd.
How does the price change with age? Compare $10,000 and $25,000
of coverage. Does the dollar difference between tobacco users
and non-users stay the same as applicants get older?

Use charts that let me compare otherwise similar profiles.
Include any other patterns or data quality issues that would
help me understand the prices.

Run the script and give me a link to the report.
```

**Discuss** — If a model adds the same dollar amount for every extra year of age, where would you expect it to make the largest mistakes?

## 3. Compare four regression models

```text
Write a new Python script that trains linear regression, a decision
tree, a random forest and XGBoost to predict level_monthly_usd.

Use only issue_age, sex_in_rate_table, tobacco and coverage_usd
as inputs. Train on the same 200 profiles and evaluate all four
models on the same 48 test profiles from step 1. Save the fitted
models and their preprocessing for the next step.

Generate a standalone HTML report with a comparison table.
Show test MAE and RMSE in dollars per month, R² and the number
of fitted parameters for each model. Explain each metric in plain
English and show how you counted the parameters.

For linear regression, count the coefficients and intercept.
For tree models, count the split thresholds and leaf values
across all trees. Show the total, the number of trees and any
fitted base score separately.
Distinguish these counts from the four inputs and settings such
as maximum depth. Explain why the counts aren’t directly comparable.

Which model has the smallest average dollar error? Show where
each model struggles, including any impossible predictions.
Keep the individual test prices hidden.

Run the script and give me a link to the report.
```

**Discuss** — If two models give similar results on the test profiles, what would justify choosing the more complex one?

## 4. Would you lower the $47 quote?

```text
Write a new Python script that uses the four saved models to
generate a standalone HTML form that works offline.

Let me enter an age from 50 to 80, select sex as listed in the
rate table, tobacco use and $10,000 or $25,000 of coverage.
Let me choose any of the four models and edit our monthly quote.

Start with a 68-year-old woman who doesn’t use tobacco, $10,000
of coverage and our offer of $47 a month.

As I change the inputs or model, show the competitor’s estimated
monthly premium, how far our offer is above or below it and the
model’s test MAE. Flag any negative estimate as an invalid price.
Indicate whether the profile was in the training or test group.

Add a “Reveal published premium” button. Only when I click it,
show United of Omaha’s price for that profile, the model’s error
and the actual gap between the two offers. Hide the answer again
when I change the applicant or coverage.

Run the script, check the form against the Python predictions for
all four models, test the reveal and give me a link to the form.
Don’t give away the published premium in the chat.
```

**Class vote** — Try all four models for the same applicant. Would you keep the $47 offer, lower it or ask the broker for the competing quote? Vote before revealing the price.

**After the reveal** — Which model came closest for this applicant? Was it the model with the lowest average error across all 48 test profiles?
