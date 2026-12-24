# Workshop 5 — Recognising handwritten digits

*Jordi Torras*

We’ll train three neural networks to read handwritten digits. Then we’ll draw a digit, compare the predictions and use Excel to see how the network calculates them.

## What is MNIST?

**MNIST** stands for *Modified NIST*. The US National Institute of Standards and Technology collected handwriting samples from Census Bureau employees and high school students. The [researchers who built MNIST](https://princetonuniversity.github.io/NEU-PSY-502/_static/pdf/Class%204/LeCunn1998.pdf#page=10) combined samples from both groups so that the training and test sets included both kinds of handwriting.

[MNIST in Keras](https://keras.io/api/datasets/mnist/) contains **60,000 training images** and **10,000 test images**. Each image shows one digit from 0 to 9, with a label that tells us the correct answer.

## 1. Download MNIST and look at the digits

```text
Work in the current project folder. Use your judgment to choose
filenames and organise the files into subfolders.

Write a Python script that downloads MNIST using Keras and
generates a standalone HTML report.

Show the size of the training and test sets and several examples
of each digit. Let me pick an image and see it as a 28 × 28 grid.
Show the value of a pixel when I point to it.

Run the script and give me a link to the report.
```

## 2. Train and compare three neural networks

Each image gives the network **784 inputs**, one per pixel. The network has **ten outputs**, one for each digit. We’ll let Codex decide how to organise the neurons in between.

```text
Write a new Python script that trains three neural networks on
MNIST with 20, 50 and 100 neurons in total. Count the ten output
neurons in each total and exclude the input pixels.

For each model, choose the number of hidden layers and the
distribution of neurons you think will work best. Use the same
training data for all three models and save them for the app.

Generate a standalone HTML report showing the layout you chose
for each model and briefly explain why. Compare training time
in seconds, number of learned parameters and accuracy on the
same 10,000 test images.

Show some digits the models got wrong. Did the extra neurons
make much difference?

Run the script and give me a link to the report.
```

## 3. Draw a digit and compare the predictions

```text
Write a new Python script that runs a local web app using the
three saved models.

Let me draw a digit with a mouse or touchscreen, clear the drawing
and switch models without redrawing. Centre and resize the digit
to match MNIST. Show the 28 × 28 image the network actually sees.

Show the predicted digit and a bar chart with the percentage
from each of the ten output neurons, labelled 0 to 9. Update the
results when I draw or change models.

Let me zoom in on a neuron and see how it combines the inputs,
weights and bias to calculate its output for my drawing.

Start the app, test all three models and give me the local link.
```

## 4. Run the trained network in Excel

```text
Add an “Export to Excel spreadsheet” button to the web app.
It should download an .xlsx file for the current drawing and
the selected model.

Put the 28 × 28 pixels the model received in editable cells.
Use shades of grey so I can see the digit. Include the trained
weights and biases and show the calculations for each layer
using Excel formulas.

Show the predicted digit and all ten percentages on a summary
sheet. When I edit a pixel, Excel should recalculate the entire
prediction on its own, without macros or a running web app.

Test the export for all three models. Check that the spreadsheet
and the app give the same ten probabilities for the same drawing,
then give me the link to the updated app.
```

**Try it in Excel.** Draw a 7 and export the 20-neuron model. In the spreadsheet, erase part of the top stroke by setting a few bright pixels to zero. Watch the percentages for 7 and 1. The weights stay fixed. Excel uses them to make a new prediction from the edited pixels.
