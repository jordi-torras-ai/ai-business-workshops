# Workshop 1 — Predicting hotel cancellations

*Jordi Torras*

INN Hotels Group runs several hotels in Portugal. Online booking sites made it easy for guests to find competing hotels that let them reserve a room without paying in advance. To stay competitive, INN dropped its prepayment requirement. In the months that followed, cancellations rose. When guests cancel a day or two before check-in, the hotel often has to cut the rate to fill the room.

The reservations manager wants to know how likely each guest is to cancel. We’ll use Codex to analyse past reservations, estimate the risk for a new booking and discuss how the hotel could use that information.

## The data

[INN Hotels Group on Kaggle](https://www.kaggle.com/datasets/mariyamalshatta/inn-hotels-group) · Mariyam Al Shatta · `INNHotelsGroup.csv` · 36,275 reservations

The company and the situation are fictional. The booking records come from Kaggle. Each row describes one reservation, including the room rate, length of stay, lead time and final outcome.

## 1. Download the data and build the first report

```text
Imagine INN Hotels Group, a hotel chain in Portugal, wants to use
past bookings to predict which reservations guests are likely to cancel.

Start with this empty project folder. Choose the filenames and
organise the project into subfolders as you see fit. Give each step
its own script and HTML page so we can revisit earlier results.

Write a Python script that downloads the INN Hotels Group dataset
from Kaggle, extracts the CSV and reuses it on subsequent runs.

https://www.kaggle.com/datasets/mariyamalshatta/inn-hotels-group

Have the script generate an exploratory data analysis (EDA) report
as a standalone HTML file. For example, how often do guests cancel?
Does that vary by sales channel or how far in advance they book?
Include any other statistics or patterns you think would help me
understand the data.

Run the script and give me a link to the report.
```

**Discuss** — Would you prioritise a channel with 5 cancellations in 10 bookings or one with 300 in 1,000?

## 2. Predict which bookings might cancel

```text
Write a new Python script that trains and tests an XGBoost model
to estimate the probability of cancellation for each booking.
Save the model and its preprocessing for the booking form.

Have the script generate a standalone, interactive HTML report.
Give me a slider to set the cancellation threshold from 0% to 100%,
starting at 50%. Predict a cancellation only when the estimated
probability is above the threshold.

As I move the slider, update the confusion matrix, accuracy,
precision and recall using the same test bookings and probabilities.
Plot false positives and false negatives against the threshold
on the same chart and mark the current setting.

In a separate section of the report, explain what false positives
and false negatives mean for the front desk, what each mistake
could cost the hotel and which metric matters most here.

Add a bar chart ranking every booking feature by its importance
to XGBoost. Use total gain, group categories from the same feature
and explain in plain English which details the model relies on most.

Run the script, test the slider and give me a link to the report.
```

**Discuss** — Lower the threshold from 50% until false alarms outnumber missed cancellations. How many more cancellations would you catch? How many extra false alarms would that create?

## 3. Estimate the cancellation risk for a new booking

```text
Write a new Python script that generates a standalone HTML form
where I can enter the details of a new hotel booking.

Use the model from step 2 to show the estimated probability of
cancellation as a percentage. Start with a realistic example
and update the probability as I change the booking details.

Run the script, check that the form gives the same predictions
as the model and give me a link to the form.
```

**Discuss** — What, if anything, would you do about this booking? Would your decision change if the hotel were nearly full on the arrival date?
