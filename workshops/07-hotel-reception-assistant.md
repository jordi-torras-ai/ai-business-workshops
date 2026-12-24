# Workshop 7 — Building an AI assistant for hotel reception

*Jordi Torras*

INN Hotels receives hundreds of emails a day in several languages. Reception staff decide which messages need an immediate reply and which department should handle each request.

We’ll use the OpenAI API to sort the emails and draft replies in each guest’s language. The team will review the drafts. We’ll use fictional emails throughout the workshop.

## 1. Set up an OpenAI API key

An API key lets the app make requests on your account. OpenAI [bills API usage separately from ChatGPT](https://developers.openai.com/api/docs/quickstart). If you’re sharing your screen, pause sharing before the key appears and keep it paused until you’ve stored the key and closed the dialog.

```text
Work in the current project folder. Use your judgment to organise
the files into subfolders.

Use Google Chrome to open https://platform.openai.com/api-keys
and help me create a key for this workshop. Prepare the local
setup first. Hand control back to me before the key appears.

Show me how to save it privately as OPENAI_API_KEY so the
Python app can use it. Keep it out of the chat, browser code
and Git. Verify the setup without printing or logging the key.
```

## 2. Analyse one guest email

```text
Write a Python script that runs a local web app for the
reception team at INN Hotels. Let me paste a guest email
and click Analyse.

Use the OpenAI API from Python with a low-cost model.
Ask for a structured response and display:

- The language and a short summary in English
- The category, urgency and department that should handle it
- A draft reply in the guest’s language
- Any facts the receptionist needs to check before replying

Leave prices and hotel policies unconfirmed unless we’ve
provided them. Let me edit the draft without sending it.

Show the model, input and output token counts and estimated
cost in USD using OpenAI’s current API prices.

Run the script, test it with a fictional email and give me
the local link.
```

**Try this guest email**

> Hola, somos dos adultos. ¿Podemos desayunar a las ocho? ¿Cuánto nos costaría en total?

Which parts of the reply can you verify from the email alone? Where would you look up the rest?

## 3. Estimate the cost of processing 100 emails

```text
Write a new Python script that generates 100 fictional guest
emails locally in several languages. Include booking changes,
cancellations, complaints and questions about hotel services.
Save the emails locally so we can reuse the same set.

Build a local dashboard that uses the same OpenAI analysis
as the first app. Estimate the cost before starting and let
me click a button to process the 100 emails.

Show the number of emails by category, language, urgency
and department. Let me filter the results and open any email
to compare the original with the summary and draft reply.

Use the token counts to show the estimated total API cost
and the average cost per email. Save results so reopening
the dashboard doesn’t make more API calls.

Run the script, test the dashboard with a small sample
and give me the local link. I’ll start the full run myself.
```

**For discussion**

Which messages would you ask reception to read first? If the hotel supplied its guest guide, which replies could the assistant complete?

[OpenAI API pricing](https://developers.openai.com/api/docs/pricing/) · [Keeping your API key private](https://help.openai.com/en/articles/5112595-best-practices-for-api-key-safety)
