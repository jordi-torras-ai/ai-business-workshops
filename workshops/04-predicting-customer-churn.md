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
Save the models and their preprocessing for the next step.

Have the script generate a standalone HTML report comparing
accuracy, precision, recall and F1 score in one table. Classify
a customer as likely to leave if the probability is 50% or higher.

Show a confusion matrix for each model. Explain the measures
in plain English and what false positives and false negatives
would mean for the bank.

Run the script and give me a link to the report.
```

## 4. Predict churn for one customer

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

Each group has **100 customers**. The amount at risk is the profit the bank expects to lose if it does nothing. All figures are examples.

<div class="retention-example">

The bank has **€10,000** to spend. It can do nothing, spend **€10** per customer on **Promotion 1** or spend **€50** per customer on **Promotion 2**.

| Risk of leaving | Low value (€50) | Medium value (€200) | High value (€500) |
| --- | --- | --- | --- |
| Low (10%) | Do nothing | Do nothing | Do nothing |
| Medium (30%) | Do nothing | Promotion 1 | Promotion 1 |
| High (60%) | Do nothing | Promotion 1 | Promotion 2 |

**Total spend is €8,000** for 300 customers on Promotion 1 and 100 on Promotion 2. That leaves **€2,000** in the budget.

Look at the row with a **60% risk of leaving**. Without an offer, we expect 60 customers in each group to leave. That puts €3,000 of profit at risk in the low-value group, €12,000 in the medium-value group and €30,000 in the high-value group.

For the 100 high-value customers at high risk, Promotion 2 costs €4,000 more than Promotion 1. At €500 per customer, **eight more customers would have to stay** to cover the extra cost.

[Try the interactive simulator](https://jordi-torras-ai.github.io/ai-business-workshops/04-predicting-customer-churn/#simulator) with different customer values, promotion costs and budgets.

</div>

How could we tell whether an offer persuaded customers to stay? We could randomly assign customers within each group to the three options and compare the percentage who stay.

</div>
