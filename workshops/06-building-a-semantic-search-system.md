# Workshop 6 — Building a semantic search system

*Jordi Torras*

A passenger asks, **“Can I take my dog on the plane?”** The [Ryanair Help Centre](https://help.ryanair.com/hc/en-gb) lists the question [“Does Ryanair carry animals?”](https://help.ryanair.com/hc/en-gb/articles/12890968181521-Does-Ryanair-carry-animals) The two questions have no words in common.

We’ll use [all-MiniLM-L6-v2](https://huggingface.co/sentence-transformers/all-MiniLM-L6-v2) to turn each question into a list of 384 numbers called an **embedding**. We can then compare the passenger’s question with hundreds of FAQ titles and rank them by similarity.

## 1. See the embedding of a sentence

```text
Work in the current project folder. Use your judgment to choose
filenames and organise the files into subfolders.

Write a Python script that runs a local web app. Use the model
sentence-transformers/all-MiniLM-L6-v2 from Hugging Face.

Let me type a sentence and see its full embedding vector.
Show the number of dimensions and the value of every component.
Also show the vector as a grid with one square per number.
Use blue for negative values and orange for positive ones.

Start with “Can I take my dog on the plane?”
Run the script, test the app and give me the local link.
```

## 2. Compare two sentences

```text
Write a new Python script that extends the app so I can enter
two sentences. Use the same embedding model as before.

Show both vectors side by side, with the same colour scale.
Let me inspect the same position in both vectors.

Calculate the cosine similarity between the two vectors.
Show the score from −1 to 1 and update it when I edit either
sentence.

Start with “Can I take my dog on the plane?” and
“Does Ryanair carry animals?”

Run the script, test the app and give me the local link.
```

**Try it.** Make the two sentences identical. Then replace the second one with “I want to change my seat.” How does the score change?

## 3. Search the airline’s FAQs

In a test run, we found **329 distinct questions with answers** in [Ryanair’s English help articles](https://help.ryanair.com/api/v2/help_center/en-gb/articles.json?per_page=100). The count can change as the airline updates its help centre.

```text
Write a new Python script that adds a search page to the app.

Download the English articles from the Ryanair Help Centre.
Start here and follow next_page until you have all the pages.

https://help.ryanair.com/api/v2/help_center/en-gb/articles.json?per_page=100

Keep distinct titles that end in a question mark and have an
answer. Save each question, its answer and the original link
locally and reuse them on later runs. Show how many FAQs we have.

Use the same model to embed the questions once and save the
vectors. When I type a search, embed it and use cosine similarity
to find the three closest questions.

Show the matches in order with their scores. Let me open each
one to read the original answer and visit the Ryanair page.

Run the script, test the search and give me the local link.
```

**Try these two searches.** “Can I take my dog on the plane?” and “Can I fly with my dog?”

Did the same FAQ come first? Would you show passengers the first answer automatically or let them choose from the three matches?
