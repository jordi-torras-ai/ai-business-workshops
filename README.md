# AI as a Strategic Business Tool

**Jordi Torras**

[Open all workshops](https://jordi-torras-ai.github.io/ai-business-workshops/)

## [Workshop 1 — Predicting hotel cancellations](https://jordi-torras-ai.github.io/ai-business-workshops/01-predicting-hotel-cancellations/)

INN Hotels Group lets guests reserve a room without paying in advance. Cancellations have risen. How could the hotel use a prediction about a new booking?

The workshop has three prompts. Each one has a **Copy** button.

1. Explore how often guests cancel and what the bookings have in common.
2. Train XGBoost, see which booking details matter most and adjust the threshold to compare false alarms with missed cancellations.
3. Enter a new booking and see how the estimated probability changes.

[Read the prompts on GitHub](workshops/01-predicting-hotel-cancellations.md) · [View the dataset on Kaggle](https://www.kaggle.com/datasets/mariyamalshatta/inn-hotels-group)

The hotel scenario is fictional. The booking data comes from Mariyam Al Shatta’s INN Hotels Group dataset on Kaggle.

## [Workshop 2 — Investing in Hollywood](https://jordi-torras-ai.github.io/ai-business-workshops/02-investing-in-hollywood/)

It’s January 1997. A film investment fund can back one of two Hollywood productions. What can earlier releases tell the partners about their options?

1. Explore film budgets and box office revenue. See how missing values and exceptional films affect the averages.
2. Compare ticket sales per dollar spent on production across budgets, genres and time periods.
3. Vote for Project A or B, compare the forecasts with actual results and see which features mattered most to the model.

[Read the prompts on GitHub](workshops/02-investing-in-hollywood.md) · [View the dataset on Kaggle](https://www.kaggle.com/datasets/tmdb/tmdb-movie-metadata)

The investment decision is fictional. Both films are real. The figures come from the TMDB 5000 Movie Dataset.

## [Workshop 3 — Predicting medical costs](https://jordi-torras-ai.github.io/ai-business-workshops/03-predicting-medical-costs/)

We’re an insurance company. We want to predict what the market will charge for medical care.

1. Download the CSV from Kaggle and review the columns.
2. Explore the data with charts.
3. Compare linear regression, a decision tree, a random forest and XGBoost.
4. Compare the features each model relies on to predict medical costs.
5. Enter a person’s details in an HTML app and choose a model to predict medical costs.

[Read the prompts on GitHub](workshops/03-predicting-medical-costs.md) · [View the dataset on Kaggle](https://www.kaggle.com/datasets/willianoliveiragibin/healthcare-insurance)

## [Workshop 4 — Predicting customer churn](https://jordi-torras-ai.github.io/ai-business-workshops/04-predicting-customer-churn/)

We’re a bank. We want to predict which customers are likely to leave.

1. Download the CSV from Kaggle and review the columns.
2. Explore how churn varies across customers.
3. Compare logistic regression, a decision tree, a random forest and XGBoost.
4. Compare the features each model relies on to predict churn.
5. Enter a customer’s details in a local HTML app and choose a model to estimate the probability of leaving.

In the [promotion simulator](https://jordi-torras-ai.github.io/ai-business-workshops/04-predicting-customer-churn/#simulator), adjust customer values, promotion costs, effectiveness and the budget. Choose an offer for each group and compare the total expected loss with what the bank would lose by doing nothing.

[Read the prompts on GitHub](workshops/04-predicting-customer-churn.md) · [View the dataset on Kaggle](https://www.kaggle.com/datasets/gauravtopre/bank-customer-churn-dataset)

## [Workshop 5 — Recognising handwritten digits](https://jordi-torras-ai.github.io/ai-business-workshops/05-recognising-handwritten-digits/)

Train three neural networks to read handwritten digits and follow a prediction from the pixels to the ten output neurons.

1. Download MNIST and explore the pixels in a handwritten digit.
2. Compare test accuracy, training time and parameter counts for networks with 20, 50 and 100 neurons.
3. Draw a digit and switch models to compare all ten probabilities.
4. Export the drawing and selected network to Excel. Edit a pixel and watch the formulas recalculate the prediction.

[Read the prompts on GitHub](workshops/05-recognising-handwritten-digits.md) · [View the dataset in Keras](https://keras.io/api/datasets/mnist/)

## [Workshop 6 — Building a semantic search system](https://jordi-torras-ai.github.io/ai-business-workshops/06-building-a-semantic-search-system/)

Passengers often use different words from the airline’s help centre. Can we still find the right FAQ?

1. Type a sentence and inspect its 384 numbers.
2. Compare two embeddings and calculate their cosine similarity.
3. Search the English Ryanair FAQs and compare the three closest matches.

[Read the prompts on GitHub](workshops/06-building-a-semantic-search-system.md) · [Ryanair Help Centre](https://help.ryanair.com/hc/en-gb) · [Embedding model](https://huggingface.co/sentence-transformers/all-MiniLM-L6-v2)

## [Workshop 7 — Building an AI assistant for hotel reception](https://jordi-torras-ai.github.io/ai-business-workshops/07-hotel-reception-assistant/)

INN Hotels wants to sort guest emails in several languages and draft replies for reception staff to review.

1. Set up an OpenAI API key with Codex and Google Chrome.
2. Analyse a guest email, draft a reply in the guest’s language and flag facts to check.
3. Process 100 fictional emails, review the results in a dashboard and estimate the API cost per email.

[Read the prompts on GitHub](workshops/07-hotel-reception-assistant.md) · [OpenAI API pricing](https://developers.openai.com/api/docs/pricing/)

## [Workshop 8 — Automating sales lead management](https://jordi-torras-ai.github.io/ai-business-workshops/08-automating-sales-lead-management/)

An AI consultancy wants to identify incoming leads and understand what each sender is asking for.

1. Use Codex in Google Chrome to connect a Gmail sales alias, verify delivery and set up an OpenAI project key that expires within six hours.
2. Build a local CRM with Laravel, Filament and PostgreSQL. Check for email every minute, research each new company once and use OpenAI to summarise and classify each message.
3. Estimate monthly costs, including OpenAI usage, and compare running the application with buying a CRM.

[Read the prompts on GitHub](workshops/08-automating-sales-lead-management.md)
