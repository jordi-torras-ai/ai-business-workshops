# Workshop 4 — Predicting customer churn

*Jordi Torras*

We’re a bank. We want to predict which customers are likely to leave.

[Bank Customer Churn Dataset on Kaggle](https://www.kaggle.com/datasets/gauravtopre/bank-customer-churn-dataset) · `Bank Customer Churn Prediction.csv` · 10,000 customers

## 1. Download the CSV

```text
Work in the current project folder. Use your judgment to choose
filenames and organise the files into subfolders.

Write a Python script that downloads this Kaggle dataset and
extracts the CSV.

https://www.kaggle.com/datasets/gauravtopre/bank-customer-churn-dataset

Have the script generate a standalone HTML page with the number
of customers, a short description of each column and a few sample rows.

Run the script and give me a link to the HTML page.
```

## 2. Explore the data

```text
Write a new Python script that generates a standalone HTML
exploratory data analysis (EDA) report from the CSV.

What percentage of customers left the bank? Use charts to show
how churn varies with account activity, time with the bank and
number of products. Include any other patterns you find interesting.

Run the script and give me a link to the report.
```

## 3. Compare four classification models

```text
Write a new Python script that predicts the probability of churn
using logistic regression, a decision tree, a random forest and
XGBoost.

Train and test all four models on the same split of the data.
Save the models, their preprocessing and the original test data
with the actual churn outcomes for the next steps.

Have the script generate a standalone HTML report comparing
accuracy, precision, recall and F1 score in one table. Classify
a customer as likely to leave if the probability is 50% or higher.

Show a confusion matrix for each model. Explain the measures
in plain English and what false positives and false negatives
would mean for the bank.

Run the script and give me a link to the report.
```

## 4. Which features matter most to each model?

```text
Write a new Python script that uses the four saved models and
the same test data to generate a standalone HTML report.

Show one labelled bar chart per model with the weight or
importance of every feature. For logistic regression, show the
signed coefficients and explain what they mean for churn risk.
For each tree model, show its feature importance scores and
explain how to read them.

Compare all four models on the same scale. Shuffle one original
feature at a time in the test data and show the average drop in
F1 score over several shuffles. Keep the 50% threshold. Put the
results side by side. Do the models agree on which features
matter most?

Run the script and give me a link to the report.
```

## 5. Predict churn for one customer

```text
Write a new Python script that uses the saved models to generate
a standalone HTML app I can open locally in my browser.

Let me enter a customer’s details and choose a model. Show the
probability of leaving as a percentage and whether the customer
is likely to stay or leave. Use the same 50% threshold as before.
Update the prediction whenever I change a value or switch models.

Run the script, check that the app gives the same predictions
as the four Python models and give me a link to the app.
```

<div id="simulator">

## Who should get a promotion?

This simulation uses **900 fictional customers**. All figures are classroom assumptions, independent of the Kaggle data and the models above.

<div class="retention-example">

**Effectiveness** is the percentage of customers who would have left but stay because of the offer.

The bank has **€10,000** to spend. Promotion 1 costs **€10** per customer and is **20%** effective. Promotion 2 costs **€50** and is **50%** effective. The bank pays for everyone who gets an offer.

Each cell represents **100 customers** with the same value and risk of leaving. The nine cells cover **900 customers** in total.

| Risk of leaving | Low value (€50) | Medium value (€200) | High value (€500) |
| --- | --- | --- | --- |
| Low (10%) | Do nothing | Do nothing | Do nothing |
| Medium (30%) | Do nothing | Promotion 1 | Promotion 1 |
| High (60%) | Do nothing | Promotion 1 | Promotion 2 |

**Total spend is €8,000** for 300 customers on Promotion 1 and 100 on Promotion 2. That leaves **€2,000** in the budget.

| Expected outcome | Do nothing | Selected offers |
| --- | ---: | ---: |
| Customers who leave | 300 | 246 |
| Lost profit | €75,000 | €53,400 |
| Promotion costs | €0 | €8,000 |
| **Total expected loss** | **€75,000** | **€61,400** |

The bank expects to **save €13,600** compared with doing nothing.

In the high-risk, high-value group, we expect 60 customers to leave without an offer, 48 with Promotion 1 and 30 with Promotion 2. At €500 per customer, Promotion 2 needs to keep eight more customers than Promotion 1 to cover the extra €4,000.

[Try the interactive simulator](https://jordi-torras-ai.github.io/ai-business-workshops/04-predicting-customer-churn/#simulator) with different customer values, promotion costs, effectiveness rates and budgets.

</div>

How could we tell whether an offer persuaded customers to stay? We could randomly assign customers within each group to the three options and compare the percentage who stay.

</div>
