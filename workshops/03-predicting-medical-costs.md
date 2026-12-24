# Workshop 3 — Predicting medical costs

*Jordi Torras*

We’re an insurance company. We want to predict what the market will charge for medical care.

[Healthcare Insurance on Kaggle](https://www.kaggle.com/datasets/willianoliveiragibin/healthcare-insurance) · `insurance.csv` · 1,338 records

## 1. Download the CSV

```text
Work in the current project folder. Use your judgment to choose
filenames and organise the files into subfolders.

Write a Python script that downloads this Kaggle dataset and
extracts insurance.csv.

https://www.kaggle.com/datasets/willianoliveiragibin/healthcare-insurance

Have the script generate a standalone HTML page with the number
of records, a short description of each column and a few sample rows.

Run the script and give me a link to the HTML page.
```

## 2. Explore the data

```text
Write a new Python script that generates a standalone HTML
exploratory data analysis (EDA) report from the CSV.

Use charts to show how medical charges vary with age, BMI and
smoking status. Include any other patterns you find interesting.

Run the script and give me a link to the report.
```

## 3. Compare four models

```text
Write a new Python script that predicts the charges column using
linear regression, a decision tree, a random forest and XGBoost.

Train and test all four models on the same split of the data.
Save the models, their preprocessing and the original test data
with the actual charges so we can reuse them in the next steps.

Generate a standalone HTML report comparing MAE, RMSE and R²
in one table. Explain each measure in plain English and show
which model performed best. Include the number of coefficients
for linear regression and the number of trees and leaves for
the other models.

Run the script and give me a link to the report.
```

## 4. Which features matter most to each model?

```text
Write a new Python script that uses the four saved models and
the same test data to generate a standalone HTML report.

Show one labelled bar chart per model with the weight or
importance of every feature. For linear regression, show the
signed coefficients and explain what they mean for medical costs.
For each tree model, show its feature importance scores and
explain how to read them.

Compare all four models on the same scale. Shuffle one original
feature at a time in the test data and show the average increase
in MAE in dollars over several shuffles. Put the results side by
side. Do the models agree on which features matter most?

Run the script and give me a link to the report.
```

## 5. Make a prediction

```text
Write a new Python script that uses the saved models to generate
a standalone HTML app.

Let me enter age, sex, BMI, number of children, smoking status
and region. Let me choose a model and see the predicted medical
cost in dollars. Update the prediction whenever I change a value.

Run the script, check that the app gives the same predictions
as the four Python models and give me a link to the app.
```
