# Workshop 2 — Investing in Hollywood

*Jordi Torras*

It’s January 1997. A film investment fund is considering two Hollywood productions due for release this year. It can back only one. The partners want to know whether a bigger budget, a successful director or a well-known cast gives a film a better chance at the box office.

We’ll use Codex to explore past releases. Would we back the same film if we ranked projects by total ticket sales and then by ticket sales per dollar spent on production?

## The data

[TMDB 5000 Movie Dataset on Kaggle](https://www.kaggle.com/datasets/tmdb/tmdb-movie-metadata) · 4,803 films

The investment decision is fictional. Both films are real. One file contains budgets, genres, release dates and box office revenue. The other lists the cast and crew.

## 1. What does a typical film cost?

```text
Imagine it’s January 1997. A film investment fund wants to
understand how past films performed at the box office.

Start with this empty project folder. Choose the filenames and
organise the project into subfolders as you see fit. Give each step
its own Python script and standalone HTML report.

Write a Python script that downloads the TMDB 5000 Movie Dataset
from Kaggle and links the films with their cast and crew.

https://www.kaggle.com/datasets/tmdb/tmdb-movie-metadata

Have the script generate an exploratory data analysis (EDA) report
using films released before 1997. Plot the distributions of budgets
and box office revenue. What does a typical film cost to make?
How much do a few exceptional films influence the averages?

Check for missing or implausible figures, including zeros.
For financial comparisons, use films with a production budget
of at least $1 million and positive reported revenue. Show how
many films that leaves us with.

Include any other patterns you think the partners should see.
Run the script and give me a link to the report.
```

**Discuss** — Which films might be missing from our analysis? How could that affect the advice we give the fund?

## 2. Does a bigger budget pay off?

A film that costs $50 million to make and sells $150 million in tickets has a **box office multiple of 3×**. Profit also depends on marketing costs and how much of the ticket price the studio keeps.

```text
Write a new Python script that generates a standalone, interactive
HTML report using the films we selected in step 1.

Calculate each film’s box office multiple by dividing worldwide
box office revenue by its production budget. Let me rank the films
by revenue or by multiple. Where do Jurassic Park and Four Weddings
and a Funeral appear in each ranking?

Plot budget against revenue and let me see which film each point
represents. Group films by budget using $10 million and $30 million
as the cutoffs. Compare the mean and median multiples and show how
many films are in each group.

Let me choose a range of release years and a genre. Show how results
change when I exclude the biggest outliers. Highlight any other
findings you think could influence our investment decision.

Run the script, test the controls and give me a link to the report.
```

**Discuss** — Which budget range has the highest median multiple? Now limit the analysis to 1990–1996. Does your recommendation change? Which period would you trust more, and why?

## 3. Which film would you back?

Treat the budgets, running times and release months as the studio’s estimates. The last three rows show the median box office multiple of each person’s earlier films in our sample.

| Project details | Project A | Project B |
|---|---:|---:|
| Production budget | $200M | $160M |
| Genre | Drama, romance, thriller | Action, adventure, thriller |
| Running time | 194 min | 121 min |
| Release month | November | June |
| Sequel | No | Yes |
| Director | 5.2× | 8.5× |
| Leading actor | 6.4× | 3.8× |
| Leading actress | 4.4× | 5.0× |

**Class vote** — Which project do you expect to earn more per dollar spent? Pick A or B and use one finding from your analysis to explain your choice.

```text
Write a new Python script that generates a standalone HTML report
comparing Project A (TMDB ID 597) and Project B (TMDB ID 1639).
Start with an anonymous comparison. How many films in our sample
had budgets of $160 million or more?

Train an XGBoost regression model on the films from step 1 to
estimate each project’s box office multiple. Use budget, genre,
running time, release month and sequel status. Identify sequels
from titles and keywords.

Include the median multiple for the director, leading actor and
leading actress. For every film, calculate each person’s median
using only films from earlier calendar years. For cast members,
count only roles among the first three billed.

Add two buttons to the report.

“Show predictions” displays the predicted box office multiple
and revenue for each project.

“Reveal films” shows which film is Project A and which is Project B.
Keep each project label next to its film title. Show the director,
leading actor and leading actress, and include the original
theatrical poster if available. Compare predicted and actual
box office revenue and multiples side by side.

After the reveal, show a bar chart ranking every feature by its
importance to XGBoost. Use total gain and group categories from
the same feature. Explain how much the model relied on budget
compared with the track records of the director and lead actors.

Keep both projects anonymous and the posters and actual results
hidden until I click “Reveal films”.

Run the script, test both buttons and give me a link to the report
without revealing the answers in the chat.
```

**Discuss** — Did the prediction change your vote? Looking back at the earlier films, how much evidence did we have for a decision on this scale?
