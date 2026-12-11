window.WEEK3 = {
  number: 3,
  title: "Charts and Advanced Pandas",
  subtitle: "Turn the MRI exam log into charts a radiologist can read in ten seconds.",
  goal: "By Friday you can select, reshape, combine and chart MRI department data without opening a spreadsheet.",
  hours: "28-32 h",
  outline: "Luke Ch 1 - 28-32 + Ch 2 - 1-12",
  days: [
    {
      day: "Mon",
      title: "First figures",
      blocks: [
        "Lesson 1: First plots with Matplotlib (55 min)",
        "Lesson 2: Plot types and figure layout (55 min)",
        "Lesson 3: Titles, labels and legends (45 min)",
        "Practice: w3p1 walkthrough, w3p4 solo (60 min)",
        "Project time: 45 min - sketch your dashboard on paper"
      ]
    },
    {
      day: "Tue",
      title: "Charts from a DataFrame",
      blocks: [
        "Lesson 4: Plot straight from pandas (55 min)",
        "Practice: w3p2 walkthrough (45 min)",
        "Review yesterday: rebuild one chart from memory (30 min)",
        "Project time: 60 min - build the exam mix chart"
      ]
    },
    {
      day: "Wed",
      title: "Select and manage data",
      blocks: [
        "Lesson 5: Access rows and columns (55 min)",
        "Lesson 6: Manage columns and the index (60 min)",
        "Practice: w3p3 walkthrough (60 min)",
        "Project time: 45 min - filter to completed exams"
      ]
    },
    {
      day: "Thu",
      title: "Reshape and combine",
      blocks: [
        "Lesson 7: Pivot tables (50 min)",
        "Lesson 8: Merge and concat (55 min)",
        "Practice: w3p5 solo, w3p6 solo (75 min)",
        "Project time: 45 min - pivot chart of scanner workload"
      ]
    },
    {
      day: "Fri",
      title: "Apply, explode, export",
      blocks: [
        "Lesson 9: Apply, explode and export (60 min)",
        "Mini project: finish and save the dashboard (90 min)",
        "Self test: all six checkpoints (30 min)",
        "Write your weekly log in the project README (20 min)"
      ]
    }
  ],
  lessons: [
    {
      id: "w3l1",
      title: "First plots with Matplotlib",
      outlineRef: "Ch 1 - 28_Matplotlib_Intro",
      time: "55 min",
      objective: "You can make a line chart and a bar chart from two Python lists and save the figure as a PNG file.",
      mri: "A number in a table hides a pattern. A chart of scan minutes per day shows a backlog before it becomes a problem.",
      concepts: [
        {
          heading: "Import and first plot",
          body: "Matplotlib draws on a figure and an axes object. The pyplot module keeps the current figure for you. Call plot, then show.",
          code: `import matplotlib.pyplot as plt

days = ["Mon", "Tue", "Wed", "Thu", "Fri"]
exams = [42, 51, 47, 60, 55]

plt.plot(days, exams)
plt.show()`
        },
        {
          heading: "Bar chart for counts",
          body: "Use a bar chart when the x values are categories, such as body regions. Use a line chart when the x values are dates.",
          code: `regions = ["Brain", "Spine", "Knee", "Abdomen"]
counts = [120, 95, 62, 40]

plt.bar(regions, counts)
plt.show()`
        },
        {
          heading: "Figure size",
          body: "The defaults are small and square. Set the size at the moment you create the figure, in inches.",
          code: `plt.figure(figsize=(10, 5))
plt.bar(regions, counts)
plt.show()`
        },
        {
          heading: "Save before you show",
          body: "Save the figure to a file for your report. Call savefig before show, because show clears the figure in some editors.",
          code: `plt.figure(figsize=(10, 5))
plt.bar(regions, counts)
plt.savefig("output/regions.png", dpi=150)
plt.show()`
        },
        {
          heading: "Read the log first",
          body: "Load the exam log and check the column names before you plot. A chart uses one column for x and one for y.",
          code: `import pandas as pd

df = pd.read_csv("data/mri_exams.csv")
print(df.columns.tolist())
print(df.shape)`
        }
      ],
      example: {
        title: "Exams per day in one clinic",
        body: "We count exams per exam_date, then draw a line. Only two columns are needed, so the code stays short.",
        code: `import pandas as pd
import matplotlib.pyplot as plt

df = pd.read_csv("data/mri_exams.csv")
counts = df.groupby("exam_date").size().sort_index()

plt.figure(figsize=(10, 4))
plt.plot(counts.index, counts.values)
plt.savefig("output/exams_per_day.png", dpi=150)
plt.show()`
      },
      tryIt: {
        prompt: "Draw a bar chart of exam counts per body_region. Save it to output/body_regions.png. Print the counts first.",
        starter: `import pandas as pd
import matplotlib.pyplot as plt

df = pd.read_csv("data/mri_exams.csv")
# TODO: count exams per body_region
# TODO: sort from largest to smallest
# TODO: bar chart, save, show
`,
        hints: [
          "counts = df['body_region'].value_counts()",
          "The index of counts holds the labels and .values holds the numbers.",
          "Add figsize=(10, 5) so the labels fit."
        ],
        solution: `import pandas as pd
import matplotlib.pyplot as plt

df = pd.read_csv("data/mri_exams.csv")
counts = df["body_region"].value_counts()

plt.figure(figsize=(10, 5))
plt.bar(counts.index, counts.values)
plt.savefig("output/body_regions.png", dpi=150)
plt.show()`
      },
      checkpoint: "You can write a line chart and a bar chart from memory and save both as PNG files."
    },
    {
      id: "w3l2",
      title: "Plot types and figure layout",
      outlineRef: "Ch 1 - 29_Matplotlib_Plotting",
      time: "55 min",
      objective: "You can pick a line, bar, scatter or histogram for a question and control the figure size and layout.",
      mri: "The wrong plot type hides the message. Scan minutes need a histogram. Two measures need a scatter.",
      concepts: [
        {
          heading: "Choose the plot",
          body: "Line: change over time. Bar: compare categories. Scatter: relation between two numbers. Histogram: spread of one number.",
          code: `# line: time
# bar: categories
# scatter: two numbers
# hist: one number, many rows`
        },
        {
          heading: "Scatter for two measures",
          body: "Each point is one exam. A scatter of sequence_count against scan_minutes shows if longer protocols take longer, and which exams break the rule.",
          code: `plt.figure(figsize=(8, 5))
plt.scatter(df["sequence_count"], df["scan_minutes"])
plt.tight_layout()
plt.savefig("output/sequences_vs_minutes.png", dpi=150)
plt.show()`
        },
        {
          heading: "Histogram for spread",
          body: "A histogram groups numbers into bins. Use bins=20 to start. Look for two peaks, which often means two scanner types or two protocols.",
          code: `plt.figure(figsize=(8, 5))
plt.hist(df["scan_minutes"], bins=20)
plt.tight_layout()
plt.savefig("output/scan_minutes_hist.png", dpi=150)
plt.show()`
        },
        {
          heading: "Several plots in one figure",
          body: "subplots gives you a grid of axes. Call tight_layout at the end so labels do not overlap. The number 221 means 2 rows, 2 columns, first cell.",
          code: `fig, axes = plt.subplots(2, 2, figsize=(12, 8))

axes[0, 0].hist(df["scan_minutes"], bins=20)
axes[0, 1].hist(df["patient_age"], bins=20)

plt.tight_layout()
plt.savefig("output/grid.png", dpi=150)
plt.show()`
        },
        {
          heading: "Colour by a group",
          body: "A loop over groups puts several lines on one axes. Call label inside each plot, then call legend once.",
          code: `plt.figure(figsize=(10, 5))
for region, part in df.groupby("body_region"):
    plt.plot(part["sequence_count"], part["scan_minutes"],
             marker="o", label=region)
plt.legend()
plt.tight_layout()
plt.show()`
        }
      ],
      example: {
        title: "Three views of the same column",
        body: "One figure with three axes shows scan minutes as a histogram, patient age as a histogram, and the link between sequence count and minutes.",
        code: `import pandas as pd
import matplotlib.pyplot as plt

df = pd.read_csv("data/mri_exams.csv")
df = df[df["status"] == "Completed"]

fig, axes = plt.subplots(1, 3, figsize=(15, 4))
axes[0].hist(df["scan_minutes"], bins=20)
axes[1].hist(df["patient_age"], bins=20)
axes[2].scatter(df["sequence_count"], df["scan_minutes"])

plt.tight_layout()
plt.savefig("output/three_views.png", dpi=150)
plt.show()`
      },
      tryIt: {
        prompt: "Make a figure with two axes side by side. Left: histogram of scan_minutes for 1.5T scanners. Right: histogram for 3T scanners. Use the scanner_id column and check which values exist first.",
        starter: `import pandas as pd
import matplotlib.pyplot as plt

df = pd.read_csv("data/mri_exams.csv")
print(df["scanner_id"].unique())
# TODO: split by scanner type
# TODO: 1 row, 2 columns, tight_layout, save
`,
        hints: [
          "Check the exact scanner_id values with .unique() before you filter.",
          "Use fig, axes = plt.subplots(1, 2, figsize=(12, 4)) and axes[0], axes[1].",
          "Give both axes the same bins range so the shapes are comparable."
        ],
        solution: `import pandas as pd
import matplotlib.pyplot as plt

df = pd.read_csv("data/mri_exams.csv")
print(df["scanner_id"].unique())

one_t = df[df["scanner_id"].str.startswith("MR1")]
three_t = df[df["scanner_id"].str.startswith("MR3")]

fig, axes = plt.subplots(1, 2, figsize=(12, 4))
axes[0].hist(one_t["scan_minutes"], bins=15)
axes[0].set_title("1.5T scanners")
axes[1].hist(three_t["scan_minutes"], bins=15)
axes[1].set_title("3T scanners")

plt.tight_layout()
plt.savefig("output/scanner_hist.png", dpi=150)
plt.show()`
      },
      checkpoint: "You can name the plot type for a question and put two plots in one figure without overlap."
    },
    {
      id: "w3l3",
      title: "Titles, labels and legends",
      outlineRef: "Ch 1 - 30_Matplotlib_Labeling",
      time: "45 min",
      objective: "You can add a title, axis labels, a legend and a note to a chart so another person can read it alone.",
      mri: "A chart in a department meeting must name its unit. Minutes and counts look the same without labels.",
      concepts: [
        {
          heading: "Title and axis labels",
          body: "The title says what the chart shows. Axis labels give the measure and the unit. Keep both short.",
          code: `plt.figure(figsize=(10, 5))
plt.bar(counts.index, counts.values)
plt.title("MRI exams by body region, 2025")
plt.xlabel("Body region")
plt.ylabel("Number of exams")
plt.tight_layout()
plt.show()`
        },
        {
          heading: "Legends",
          body: "A legend needs a label for each line. Without a label, the entry shows and says nothing.",
          code: `plt.plot(one_t["exam_date"], one_t["scan_minutes"],
         label="1.5T")
plt.plot(three_t["exam_date"], three_t["scan_minutes"],
         label="3T")
plt.legend(title="Scanner")
plt.tight_layout()
plt.show()`
        },
        {
          heading: "Rotate long labels",
          body: "Body regions and skills are long words. Rotate the tick labels so they do not overlap.",
          code: `plt.xticks(rotation=45, ha="right")
plt.tight_layout()
plt.show()`
        },
        {
          heading: "Grid and note",
          body: "A light grid helps read values. A note under the title gives the source and the sample size.",
          code: `plt.grid(axis="y", alpha=0.3)
plt.title("Scan minutes by body region")
plt.figtext(0.01, 0.01,
            "Source: mri_exams.csv, n=480 exams")`
        },
        {
          heading: "Same labels in every chart",
          body: "Write one label style in your project notes and reuse it. A dashboard with mixed styles looks careless.",
          code: `TITLE_SIZE = 13
LABEL_SIZE = 10

plt.title("Exams per scanner", fontsize=TITLE_SIZE)
plt.xlabel("Scanner", fontsize=LABEL_SIZE)`
        }
      ],
      example: {
        title: "A finished chart",
        body: "This bar chart has a title, both axes labelled, a source note, sorted bars and a saved file. Nothing else is needed.",
        code: `import pandas as pd
import matplotlib.pyplot as plt

df = pd.read_csv("data/mri_exams.csv")
counts = df["body_region"].value_counts().sort_values()

plt.figure(figsize=(10, 5))
plt.barh(counts.index, counts.values)
plt.title("Exam volume by body region")
plt.xlabel("Number of exams")
plt.ylabel("")
plt.grid(axis="x", alpha=0.3)
plt.figtext(0.01, 0.01, "Source: mri_exams.csv")
plt.tight_layout()
plt.savefig("output/region_volume.png", dpi=150)
plt.show()`
      },
      tryIt: {
        prompt: "Take the scatter of sequence_count against scan_minutes. Add a title, axis labels with units and a size that fits a slide. Save it as output/scatter_labelled.png.",
        starter: `import pandas as pd
import matplotlib.pyplot as plt

df = pd.read_csv("data/mri_exams.csv")
# TODO: filter to Completed
# TODO: scatter with title, xlabel, ylabel
# TODO: tight_layout, save, show
`,
        hints: [
          "Add the unit in the label: 'Scan time (minutes)'.",
          "A wide figure of (10, 5) fits a 16:9 slide better than the default.",
          "Check the saved PNG in the output folder."
        ],
        solution: `import pandas as pd
import matplotlib.pyplot as plt

df = pd.read_csv("data/mri_exams.csv")
df = df[df["status"] == "Completed"]

plt.figure(figsize=(10, 5))
plt.scatter(df["sequence_count"], df["scan_minutes"], alpha=0.6)
plt.title("Sequences per exam and total scan time")
plt.xlabel("Sequences in the protocol")
plt.ylabel("Scan time (minutes)")
plt.grid(alpha=0.3)
plt.tight_layout()
plt.savefig("output/scatter_labelled.png", dpi=150)
plt.show()`
      },
      checkpoint: "Every chart you make now has a title, both axes labelled with units, and a saved file name that says what it shows."
    },
    {
      id: "w3l4",
      title: "Plot straight from pandas",
      outlineRef: "Ch 1 - 31_Matplotlib_Pandas_Plotting",
      time: "55 min",
      objective: "You can use DataFrame.plot to draw a bar, line or histogram from grouped data with less code.",
      mri: "Grouping and plotting is the most common task in the department. pandas.plot does both in two lines.",
      concepts: [
        {
          heading: "plot from a Series",
          body: "A Series with a meaningful index can plot itself. The index becomes the x axis and the values become the bars or the line.",
          code: `counts = df["body_region"].value_counts()
counts.plot(kind="bar", figsize=(10, 5))
plt.tight_layout()
plt.show()`
        },
        {
          heading: "plot from a DataFrame",
          body: "A DataFrame with one column and a good index plots the same way. Use kind to pick the chart.",
          code: `by_dept = df.groupby("department")["scan_minutes"].mean()
by_dept.plot(kind="barh", figsize=(10, 5))
plt.tight_layout()
plt.show()`
        },
        {
          heading: "Styles and colours",
          body: "Pass colour, linewidth and marker to plot. Keep two colours per chart at most, so the eye finds the message.",
          code: `by_dept.plot(kind="bar", color="teal", figsize=(8, 4))
plt.savefig("output/dept_mean.png", dpi=150)
plt.show()`
        },
        {
          heading: "Axes object for full control",
          body: "The plot method returns an axes. Keep it in a variable when you want to set labels and grid on that axes.",
          code: `ax = by_dept.plot(kind="bar", figsize=(8, 4))
ax.set_ylabel("Mean scan time (minutes)")
ax.set_xlabel("Department")
ax.grid(axis="y", alpha=0.3)
plt.tight_layout()
plt.show()`
        },
        {
          heading: "Histogram from a column",
          body: "Pass the column name and kind='hist' to check a distribution before you compare groups.",
          code: `df["scan_minutes"].plot(
    kind="hist", bins=20, figsize=(8, 4)
)
plt.xlabel("Scan time (minutes)")
plt.tight_layout()
plt.show()`
        }
      ],
      example: {
        title: "Mean scan time by department",
        body: "Group the completed exams by department, take the mean scan time, then plot a horizontal bar chart with a title and a unit.",
        code: `import pandas as pd
import matplotlib.pyplot as plt

df = pd.read_csv("data/mri_exams.csv")
df = df[df["status"] == "Completed"]

by_dept = df.groupby("department")["scan_minutes"].mean()
by_dept = by_dept.sort_values()

ax = by_dept.plot(kind="barh", figsize=(10, 5), color="teal")
ax.set_title("Mean scan time by department")
ax.set_xlabel("Mean scan time (minutes)")
ax.set_ylabel("")
plt.tight_layout()
plt.savefig("output/mean_by_dept.png", dpi=150)
plt.show()`
      },
      tryIt: {
        prompt: "Plot the number of exams per body_region with one line: use value_counts().plot(kind='bar'). Add a title and a y label. Save the figure.",
        starter: `import pandas as pd
import matplotlib.pyplot as plt

df = pd.read_csv("data/mri_exams.csv")
# TODO: value_counts, plot bar
# TODO: title and label
# TODO: save and show
`,
        hints: [
          "value_counts() returns a Series, so it has a plot method.",
          "Call plt.title and plt.ylabel after plot.",
          "Sort the counts if you want a clean shape."
        ],
        solution: `import pandas as pd
import matplotlib.pyplot as plt

df = pd.read_csv("data/mri_exams.csv")
counts = df["body_region"].value_counts().sort_values()

counts.plot(kind="barh", figsize=(10, 5), color="teal")
plt.title("Exams per body region")
plt.xlabel("Number of exams")
plt.tight_layout()
plt.savefig("output/region_counts.png", dpi=150)
plt.show()`
      },
      checkpoint: "You can make a grouped bar chart with two lines of pandas code and label it in three more."
    },
    {
      id: "w3l5",
      title: "Access rows and columns",
      outlineRef: "Ch 2 - 01_Pandas_Accessing_Data",
      time: "55 min",
      objective: "You can select rows and columns with loc, iloc and boolean masks, and use query for readable filters.",
      mri: "You rarely need every exam. You need the cancelled ones, or the 3T brain exams, or one month.",
      concepts: [
        {
          heading: "loc and iloc",
          body: "loc uses labels. iloc uses positions. Both take rows first, then columns, separated by a comma.",
          code: `print(df.loc[0, "body_region"])
print(df.iloc[0, 3])
print(df.loc[0:4, ["exam_id", "scan_minutes"]])
print(df.iloc[0:5, 0:3])`
        },
        {
          heading: "Boolean masks",
          body: "A comparison returns a column of True and False. Put it inside brackets to keep the True rows.",
          code: `cancelled = df[df["status"] == "Cancelled"]
print(len(cancelled))

long_3t = df[(df["scan_minutes"] > 60) &
             (df["scanner_id"].str.startswith("MR3"))]
print(len(long_3t))`
        },
        {
          heading: "query for readable filters",
          body: "query lets you write the condition as text. Use it when the mask gets long, and use backtick free plain column names.",
          code: `long = df.query("scan_minutes > 60 and patient_age < 18")
print(len(long))

brain = df.query("body_region == 'Brain' and contrast_used == True")
print(len(brain))`
        },
        {
          heading: "isin for a list of values",
          body: "isin keeps rows where the value is in your list. This is cleaner than many or conditions.",
          code: `regions = ["Brain", "Spine"]
subset = df[df["body_region"].isin(regions)]
print(subset["body_region"].value_counts())`
        },
        {
          heading: "Sort and take the top rows",
          body: "sort_values then head gives the longest exams. Use ascending=False for the largest first.",
          code: `top5 = df.sort_values("scan_minutes", ascending=False).head(5)
print(top5[["exam_id", "body_region", "scan_minutes"]])`
        }
      ],
      example: {
        title: "A filtered view you can explain",
        body: "We keep completed exams with contrast, at least 8 sequences and a patient older than 50. We print the count and the mean scan time.",
        code: `import pandas as pd

df = pd.read_csv("data/mri_exams.csv")
mask = (
    (df["status"] == "Completed") &
    (df["contrast_used"].astype(str).str.lower() == "true") &
    (df["sequence_count"] >= 8) &
    (df["patient_age"] > 50)
)
subset = df[mask]

print("rows:", len(subset))
print("mean minutes:", round(subset["scan_minutes"].mean(), 1))`
      },
      tryIt: {
        prompt: "Find all cancelled and no-show exams for Brain or Spine in one department. Count them per body_region and print the three longest exams in that group by scan_minutes.",
        starter: `import pandas as pd

df = pd.read_csv("data/mri_exams.csv")
# TODO: mask for status not Completed
# TODO: body_region in Brain, Spine
# TODO: count per region, print top 3 by scan_minutes
`,
        hints: [
          "status != 'Completed' covers both cancelled and no-show rows.",
          "Use .isin([...]) for the two regions.",
          "Chain .sort_values(...).head(3) on the subset."
        ],
        solution: `import pandas as pd

df = pd.read_csv("data/mri_exams.csv")
mask = (
    (df["status"] != "Completed") &
    (df["body_region"].isin(["Brain", "Spine"]))
)
subset = df[mask]

print(subset["body_region"].value_counts())
top3 = subset.sort_values("scan_minutes", ascending=False).head(3)
print(top3[["exam_id", "body_region", "scan_minutes"]])`
      },
      checkpoint: "You can filter rows by one condition, by two conditions, and by a list of values without help."
    },
    {
      id: "w3l6",
      title: "Manage columns and the index",
      outlineRef: "Ch 2 - 03 and 05",
      time: "60 min",
      objective: "You can rename columns, create new ones, sort, set an index and reset it for plotting.",
      mri: "The raw export has long column names and a number index. You need clean names and a date index for time charts.",
      concepts: [
        {
          heading: "Rename columns",
          body: "Rename only the columns you will use. Keep the original names in your notes so the analysis can be checked.",
          code: `df = df.rename(columns={"scan_minutes": "minutes",
                        "sequence_count": "sequences"})
print(df.columns.tolist())`
        },
        {
          heading: "Create a new column",
          body: "Assign a calculation to a new column name. pandas applies it to every row at once.",
          code: `df["minutes_per_seq"] = df["scan_minutes"] / df["sequence_count"]
df["is_long"] = df["scan_minutes"] > 60

print(df[["exam_id", "minutes_per_seq", "is_long"]].head())`
        },
        {
          heading: "Sort and reset",
          body: "sort_values reorders rows and keeps the old index. reset_index(drop=True) gives a clean number index again.",
          code: `df = df.sort_values("exam_date").reset_index(drop=True)
print(df.head(3))`
        },
        {
          heading: "Use a date index",
          body: "set_index moves a column into the index. With a date index, resample can group by month or week in one line.",
          code: `df["exam_date"] = pd.to_datetime(df["exam_date"])
monthly = df.set_index("exam_date").resample("ME").size()
print(monthly)`
        },
        {
          heading: "Reset before plotting",
          body: "A MultiIndex is hard to plot. Use reset_index when you want the index values back as normal columns.",
          code: `by_dept = df.groupby("department")["scan_minutes"].mean()
table = by_dept.reset_index()
print(table)
table.plot(x="department", y="scan_minutes", kind="bar")`
        }
      ],
      example: {
        title: "Monthly exam load",
        body: "We turn exam_date into a real date, set it as the index, count exams per month, then reset the index so the month is a column for plotting.",
        code: `import pandas as pd
import matplotlib.pyplot as plt

df = pd.read_csv("data/mri_exams.csv")
df["exam_date"] = pd.to_datetime(df["exam_date"])

monthly = df.set_index("exam_date").resample("ME").size()
monthly = monthly.reset_index(name="exams")
print(monthly.head())

monthly.plot(x="exam_date", y="exams", kind="line", figsize=(10, 4))
plt.title("Exams per month")
plt.ylabel("Number of exams")
plt.tight_layout()
plt.savefig("output/monthly_exams.png", dpi=150)
plt.show()`
      },
      tryIt: {
        prompt: "Create a column called minutes_per_seq. Set exam_date as the index, count exams per week, then reset the index and print the five busiest weeks.",
        starter: `import pandas as pd

df = pd.read_csv("data/mri_exams.csv")
# TODO: minutes_per_seq
# TODO: exam_date to datetime, set index
# TODO: resample by week, reset_index, top 5
`,
        hints: [
          "Use pd.to_datetime before set_index, or the resample will fail.",
          "resample('W').size() counts rows per week.",
          "reset_index(name='exams') gives the count column a name."
        ],
        solution: `import pandas as pd

df = pd.read_csv("data/mri_exams.csv")
df["minutes_per_seq"] = df["scan_minutes"] / df["sequence_count"]
df["exam_date"] = pd.to_datetime(df["exam_date"])

weekly = df.set_index("exam_date").resample("W").size()
weekly = weekly.reset_index(name="exams")
print(weekly.sort_values("exams", ascending=False).head())`
      },
      checkpoint: "You can add one calculated column and turn a date column into a monthly count without errors."
    },
    {
      id: "w3l7",
      title: "Pivot tables",
      outlineRef: "Ch 2 - 04_Pandas_Pivot_Tables",
      time: "50 min",
      objective: "You can build a pivot table with one row key and one column key, choose an aggregation and read the result.",
      mri: "A pivot table answers 'how many of each, split by where' in one step. This is the fastest way to compare scanners and regions.",
      concepts: [
        {
          heading: "The three arguments",
          body: "index is the row key. columns is the column key. values is the number to summarise, and aggfunc says how.",
          code: `table = df.pivot_table(
    index="body_region",
    columns="department",
    values="scan_minutes",
    aggfunc="mean"
)
print(table.round(1))`
        },
        {
          heading: "Counts with size",
          body: "To count rows, use aggfunc='size' and no values argument. This avoids a misleading mean of a text column.",
          code: `counts = df.pivot_table(
    index="scanner_id",
    columns="status",
    aggfunc="size",
    fill_value=0
)
print(counts)`
        },
        {
          heading: "Two row keys make a MultiIndex",
          body: "Pass a list to index when you need two levels. The result has a MultiIndex, which plots well after reset_index.",
          code: `table = df.pivot_table(
    index=["department", "scanner_id"],
    values="scan_minutes",
    aggfunc=["mean", "count"]
)
print(table.head())`
        },
        {
          heading: "Totals",
          body: "margins=True adds a row and a column total. Use it for counts, not for means, because a mean of means is not a mean.",
          code: `counts = df.pivot_table(
    index="department",
    columns="status",
    aggfunc="size",
    margins=True,
    fill_value=0
)
print(counts)`
        },
        {
          heading: "Plot a pivot",
          body: "A pivot table is a DataFrame, so plot works. A grouped bar chart shows each department beside each status.",
          code: `counts.T.plot(kind="bar", figsize=(10, 5))
plt.ylabel("Number of exams")
plt.tight_layout()
plt.show()`
        }
      ],
      example: {
        title: "Scanner load by region",
        body: "We count completed exams per scanner and region. The result shows which scanner carries the brain work and which one is underused.",
        code: `import pandas as pd
import matplotlib.pyplot as plt

df = pd.read_csv("data/mri_exams.csv")
done = df[df["status"] == "Completed"]

table = done.pivot_table(
    index="scanner_id",
    columns="body_region",
    aggfunc="size",
    fill_value=0
)
print(table)

table.plot(kind="bar", figsize=(12, 5), stacked=True)
plt.title("Completed exams per scanner by body region")
plt.ylabel("Number of exams")
plt.tight_layout()
plt.savefig("output/scanner_mix.png", dpi=150)
plt.show()`
      },
      tryIt: {
        prompt: "Build a pivot of mean patient_score by department (rows) and contrast_used (columns), rounded to 2 decimals. Print it and say which cell is lowest.",
        starter: `import pandas as pd

df = pd.read_csv("data/mri_exams.csv")
# TODO: pivot_table mean of patient_score
# TODO: round, print
# TODO: find the lowest cell
`,
        hints: [
          "index='department', columns='contrast_used', values='patient_score'.",
          "Round the whole table with .round(2).",
          "Use .stack().sort_values() to find the lowest pair."
        ],
        solution: `import pandas as pd

df = pd.read_csv("data/mri_exams.csv")
table = df.pivot_table(
    index="department",
    columns="contrast_used",
    values="patient_score",
    aggfunc="mean"
)
print(table.round(2))

flat = table.stack().sort_values()
print(flat.head(2))`
      },
      checkpoint: "You can build a pivot table with counts and with means, and say why margins only make sense for counts."
    },
    {
      id: "w3l8",
      title: "Merge and concat",
      outlineRef: "Ch 2 - 07 and 08",
      time: "55 min",
      objective: "You can join two tables on a shared key with merge and stack tables with concat.",
      mri: "Exam rows live in one file and scanner quality data in another. You need them side by side to compare downtime with scan time.",
      concepts: [
        {
          heading: "The join key",
          body: "merge needs a column that exists in both tables. Here it is scanner_id. Check the unique values in both before the join.",
          code: `exams = pd.read_csv("data/mri_exams.csv")
qa = pd.read_csv("data/mri_qa.csv")

print(exams["scanner_id"].unique())
print(qa["scanner_id"].unique())`
        },
        {
          heading: "One to many",
          body: "One scanner has many exams and many QA months. The merge repeats the QA rows for each exam. Check the row count before and after.",
          code: `print(len(exams))
merged = exams.merge(qa, on="scanner_id", how="left")
print(len(merged))
print(merged.columns.tolist())`
        },
        {
          heading: "How: inner, left, right",
          body: "how='inner' keeps only matches. how='left' keeps every left row. Use left when the exam log is the truth and you join extra detail.",
          code: `inner = exams.merge(qa, on="scanner_id", how="inner")
left = exams.merge(qa, on="scanner_id", how="left")
print(len(inner), len(left))`
        },
        {
          heading: "Concat stacks rows",
          body: "concat puts tables on top of each other. Use it when two months or two sites have the same columns.",
          code: `q1 = exams[exams["exam_date"] < "2025-04-01"]
q2 = exams[exams["exam_date"] >= "2025-04-01"]

both = pd.concat([q1, q2], ignore_index=True)
print(len(both))`
        },
        {
          heading: "Fix duplicate column names",
          body: "Both tables may have a date column. Use suffixes to keep them apart, and select only the columns you need.",
          code: `small_qa = qa[["scanner_id", "qa_month",
                "downtime_hours", "snr"]]
merged = exams.merge(small_qa, on="scanner_id", how="left")
print(merged.head())`
        }
      ],
      example: {
        title: "Downtime next to scan time",
        body: "We add the monthly QA values to each exam, then compare mean scan time for scanners with low and high downtime in the same month.",
        code: `import pandas as pd

exams = pd.read_csv("data/mri_exams.csv")
qa = pd.read_csv("data/mri_qa.csv")

exams["exam_date"] = pd.to_datetime(exams["exam_date"])
qa["qa_month"] = pd.to_datetime(qa["qa_month"])

merged = exams.merge(qa, on="scanner_id", how="left")
same = merged[
    merged["exam_date"].dt.to_period("M") ==
    merged["qa_month"].dt.to_period("M")
]

print(len(same))
print(same.groupby(same["downtime_hours"] > 4)["scan_minutes"].mean())`
      },
      tryIt: {
        prompt: "Merge job postings with a small table you build yourself that maps job_state to region (for example Northeast, South, Midwest, West). Then print mean salary_year_avg per region.",
        starter: `import pandas as pd

jobs = pd.read_csv("data/mri_job_postings.csv")
# TODO: build a small DataFrame with state and region
# TODO: merge on job_state, how left
# TODO: groupby region, mean salary
`,
        hints: [
          "Make the map with pd.DataFrame({'job_state': [...], 'region': [...]}).",
          "Name the merge key the same in both tables, or use left_on and right_on.",
          "Drop rows with a missing salary before the mean."
        ],
        solution: `import pandas as pd

jobs = pd.read_csv("data/mri_job_postings.csv")
regions = pd.DataFrame({
    "job_state": ["NY", "CA", "TX", "IL", "FL", "MA"],
    "region": ["Northeast", "West", "South", "Midwest",
               "South", "Northeast"]
})

merged = jobs.merge(regions, on="job_state", how="left")
print(merged["region"].value_counts(dropna=False))

out = merged.dropna(subset=["salary_year_avg"])
print(out.groupby("region")["salary_year_avg"].mean().round(0))`
      },
      checkpoint: "You can say what how='left' does, and you check the row count after every merge."
    },
    {
      id: "w3l9",
      title: "Apply, explode and export",
      outlineRef: "Ch 2 - 10, 11 and 09",
      time: "60 min",
      objective: "You can apply a function to a column, split a pipe separated column into rows, and save the result as CSV.",
      mri: "Skills in the job feed sit in one cell. Explode turns one row with five skills into five rows you can count.",
      concepts: [
        {
          heading: "apply a function",
          body: "apply runs your function on each value of a column. Use it for logic that is too long for a lambda.",
          code: `def band(minutes):
    if minutes < 30:
        return "short"
    if minutes < 60:
        return "standard"
    return "long"

df["exam_band"] = df["scan_minutes"].apply(band)
print(df["exam_band"].value_counts())`
        },
        {
          heading: "lambda for short logic",
          body: "A lambda is a one line function. Keep it short, or the next reader will need time to decode it.",
          code: `df["age_group"] = df["patient_age"].apply(
    lambda age: "child" if age < 18 else "adult"
)
print(df["age_group"].value_counts())`
        },
        {
          heading: "Split a string column",
          body: "str.split with expand=False returns a list in each cell. This is the form explode expects.",
          code: `jobs["skills"] = jobs["job_skills"].str.split("|")
print(jobs["skills"].head(3))`
        },
        {
          heading: "explode to one row per skill",
          body: "explode turns each item of a list into its own row and repeats the other columns. The row count grows.",
          code: `skills = jobs.explode("skills")
print(len(jobs), len(skills))

top = skills["skills"].value_counts().head(10)
print(top)`
        },
        {
          heading: "Export the result",
          body: "Write the table you want to keep as CSV, with index=False. Keep the output folder for generated files only.",
          code: `top.to_frame(name="postings").to_csv(
    "output/top_skills.csv", index=False
)
skills.to_csv("output/jobs_by_skill.csv", index=False)`
        }
      ],
      example: {
        title: "Top skills and mean pay",
        body: "We explode the skills column, keep the top eight skills by posting count, then compute the mean salary for each one.",
        code: `import pandas as pd
import matplotlib.pyplot as plt

jobs = pd.read_csv("data/mri_job_postings.csv")
jobs["skills"] = jobs["job_skills"].str.split("|")
skills = jobs.explode("skills")

top = skills["skills"].value_counts().head(8).index
pay = (skills[skills["skills"].isin(top)]
       .groupby("skills")["salary_year_avg"]
       .mean()
       .sort_values())

print(pay.round(0))
pay.plot(kind="barh", figsize=(10, 5), color="teal")
plt.title("Mean salary by skill")
plt.xlabel("Mean yearly salary (USD)")
plt.tight_layout()
plt.savefig("output/skill_pay.png", dpi=150)
plt.show()

pay.round(0).to_csv("output/skill_pay.csv")`
      },
      tryIt: {
        prompt: "Explode job_skills. Count postings per skill. Keep the top five, then export a table with skill and posting count to output/top5_skills.csv.",
        starter: `import pandas as pd

jobs = pd.read_csv("data/mri_job_postings.csv")
# TODO: split job_skills on the pipe
# TODO: explode
# TODO: value_counts, head(5)
# TODO: to_csv with index=False
`,
        hints: [
          "The separator is the pipe character, so .str.split('|').",
          "explode takes the column name as a string.",
          "value_counts gives a Series; rename it and use reset_index before to_csv."
        ],
        solution: `import pandas as pd

jobs = pd.read_csv("data/mri_job_postings.csv")
jobs["skills"] = jobs["job_skills"].str.split("|")
skills = jobs.explode("skills")

counts = skills["skills"].value_counts().head(5)
table = counts.reset_index()
table.columns = ["skill", "postings"]
print(table)

table.to_csv("output/top5_skills.csv", index=False)`
      },
      checkpoint: "You can turn one cell with five skills into five rows, count them, and write the result to a CSV file."
    }
  ],
  practice: [
    {
      id: "w3p1",
      level: "walkthrough",
      difficulty: "Easy",
      title: "Exam volume per department",
      prompt: "Count all exams per department and draw a horizontal bar chart. Add a title, an x label with the unit, rotate nothing, and save to output/w3p1.png.",
      starter: `import pandas as pd
import matplotlib.pyplot as plt

df = pd.read_csv("data/mri_exams.csv")
# TODO: count per department
# TODO: barh, title, xlabel
# TODO: tight_layout, savefig, show
`,
      hints: [
        "value_counts() on the department column gives the counts.",
        "Use sort_values() so the largest bar sits at the top of barh.",
        "barh needs the labels first, then the values."
      ],
      solution: `import pandas as pd
import matplotlib.pyplot as plt

df = pd.read_csv("data/mri_exams.csv")
counts = df["department"].value_counts().sort_values()

plt.figure(figsize=(9, 4))
plt.barh(counts.index, counts.values, color="teal")
plt.title("Exam volume by department")
plt.xlabel("Number of exams")
plt.tight_layout()
plt.savefig("output/w3p1.png", dpi=150)
plt.show()`,
      explain: "The busiest department sets the staffing plan. If one site is far above the others, check for a second scanner before you add staff."
    },
    {
      id: "w3p2",
      level: "walkthrough",
      difficulty: "Medium",
      title: "Cancellations by day of week",
      prompt: "Add a day of week column from exam_date. Count rows with status Cancelled and No-show per day. Plot a bar chart and save it. Print the worst day.",
      starter: `import pandas as pd
import matplotlib.pyplot as plt

df = pd.read_csv("data/mri_exams.csv")
# TODO: to_datetime, dt.day_name
# TODO: filter status not Completed
# TODO: count per day, order Mon to Fri
# TODO: bar chart, print worst day
`,
      hints: [
        "df['exam_date'].dt.day_name() gives the day name.",
        "Filter first, then count, so the denominator matches the question.",
        "Reorder with a list: counts = counts.reindex(['Monday', ...])."
      ],
      solution: `import pandas as pd
import matplotlib.pyplot as plt

df = pd.read_csv("data/mri_exams.csv")
df["exam_date"] = pd.to_datetime(df["exam_date"])
df["weekday"] = df["exam_date"].dt.day_name()

missed = df[df["status"] != "Completed"]
counts = missed["weekday"].value_counts()
order = ["Monday", "Tuesday", "Wednesday", "Thursday",
         "Friday", "Saturday", "Sunday"]
counts = counts.reindex([d for d in order if d in counts.index])

plt.figure(figsize=(9, 4))
plt.bar(counts.index, counts.values, color="coral")
plt.title("Missed exams by weekday")
plt.xlabel("Day of week")
plt.ylabel("Cancelled or no-show exams")
plt.xticks(rotation=30, ha="right")
plt.tight_layout()
plt.savefig("output/w3p2.png", dpi=150)
plt.show()

print("Worst day:", counts.idxmax(), counts.max())`,
      explain: "A spike on one weekday may be a scheduling problem, not a patient problem. Show this chart with the total exams per day before you draw a conclusion."
    },
    {
      id: "w3p3",
      level: "walkthrough",
      difficulty: "Hard",
      title: "Scanner hours and downtime",
      prompt: "Merge exams with QA on scanner_id. For each scanner, compute total scan minutes (sum) and total downtime hours (sum of unique months only). Put both in one table, print it, and save it as output/w3p3.csv.",
      starter: `import pandas as pd

exams = pd.read_csv("data/mri_exams.csv")
qa = pd.read_csv("data/mri_qa.csv")
# TODO: totals per scanner from exams
# TODO: totals per scanner from qa
# TODO: merge the two small tables
# TODO: print and to_csv
`,
      hints: [
        "Compute each side separately, then merge, so you do not count the same downtime once per exam.",
        "The QA table has one row per scanner per month, so sum downtime_hours per scanner directly.",
        "Convert scan minutes to hours by dividing by 60 before you compare."
      ],
      solution: `import pandas as pd

exams = pd.read_csv("data/mri_exams.csv")
qa = pd.read_csv("data/mri_qa.csv")

scan = exams.groupby("scanner_id").agg(
    exams=("exam_id", "count"),
    scan_minutes=("scan_minutes", "sum")
)
scan["scan_hours"] = (scan["scan_minutes"] / 60).round(1)

down = qa.groupby("scanner_id").agg(
    months=("qa_month", "nunique"),
    downtime_hours=("downtime_hours", "sum")
)

table = scan.merge(down, on="scanner_id", how="left")
table["hours_per_exam"] = (
    table["scan_minutes"] / table["exams"]
).round(1)

print(table)
table.to_csv("output/w3p3.csv")`,
      explain: "Compare downtime with exam load. A scanner with high downtime and a full schedule is a recovery plan problem, not a demand problem."
    },
    {
      id: "w3p4",
      level: "solo",
      difficulty: "Easy",
      title: "Contrast use by department",
      prompt: "Build a pivot table that counts exams per department (rows) and contrast_used (columns). Fill missing cells with 0. Print the share of exams with contrast per department, rounded to 3 decimals.",
      starter: `import pandas as pd

df = pd.read_csv("data/mri_exams.csv")
# Your code here.
`,
      hints: [
        "Check the values in contrast_used first with value_counts(dropna=False).",
        "pivot_table with aggfunc='size' and fill_value=0.",
        "Divide one column by the row total, not by the grand total."
      ],
      solution: `import pandas as pd

df = pd.read_csv("data/mri_exams.csv")
print(df["contrast_used"].value_counts(dropna=False))

table = df.pivot_table(
    index="department",
    columns="contrast_used",
    aggfunc="size",
    fill_value=0
)
print(table)

col = [c for c in table.columns if str(c).lower() in ("true", "yes")]
if col:
    share = table[col[0]] / table.sum(axis=1)
    print(share.round(3))`,
      explain: "A high contrast share needs more IV checks and more observation time. Use the share, not the raw count, to compare small and large sites."
    },
    {
      id: "w3p5",
      level: "solo",
      difficulty: "Medium",
      title: "Top skills and pay for MRI jobs",
      prompt: "Explode job_skills. Find the 10 skills with the most postings. For those skills, compute the mean salary_year_avg. Plot a bar chart of mean salary, sorted, with labels. Save it.",
      starter: `import pandas as pd
import matplotlib.pyplot as plt

jobs = pd.read_csv("data/mri_job_postings.csv")
# Your code here.
`,
      hints: [
        "Split, explode, then value_counts on the skills column.",
        "Drop rows with a missing salary before you take the mean.",
        "Keep the bar label short: the skill name is enough."
      ],
      solution: `import pandas as pd
import matplotlib.pyplot as plt

jobs = pd.read_csv("data/mri_job_postings.csv")
jobs["skills"] = jobs["job_skills"].str.split("|")
skills = jobs.explode("skills")

top = skills["skills"].value_counts().head(10).index
paid = skills.dropna(subset=["salary_year_avg"])
pay = (paid[paid["skills"].isin(top)]
       .groupby("skills")["salary_year_avg"]
       .mean()
       .sort_values())

print(pay.round(0))
pay.plot(kind="barh", figsize=(10, 5), color="teal")
plt.title("Mean salary by skill (10 most requested)")
plt.xlabel("Mean yearly salary (USD)")
plt.ylabel("")
plt.tight_layout()
plt.savefig("output/w3p5.png", dpi=150)
plt.show()`,
      explain: "A skill with high pay and many postings is worth learning first. A skill with high pay and few postings may be a niche or a data error."
    },
    {
      id: "w3p6",
      level: "solo",
      difficulty: "Hard",
      title: "Does SNR track with scan time?",
      prompt: "Merge exams with QA on scanner_id and month. Compute mean snr per scanner and month. Compute mean scan_minutes for the same scanner and month. Merge the two tables and make a scatter with a title and labels. Print the correlation. Save the figure and the table.",
      starter: `import pandas as pd
import matplotlib.pyplot as plt

exams = pd.read_csv("data/mri_exams.csv")
qa = pd.read_csv("data/mri_qa.csv")
# Your code here.
`,
      hints: [
        "Build a month column in both tables: dt.to_period('M').",
        "Group each table by scanner_id and month before you merge.",
        "Use .corr() on the two numeric columns of the merged table."
      ],
      solution: `import pandas as pd
import matplotlib.pyplot as plt

exams = pd.read_csv("data/mri_exams.csv")
qa = pd.read_csv("data/mri_qa.csv")

exams["exam_date"] = pd.to_datetime(exams["exam_date"])
qa["qa_month"] = pd.to_datetime(qa["qa_month"])
exams["month"] = exams["exam_date"].dt.to_period("M")
qa["month"] = qa["qa_month"].dt.to_period("M")

scan = exams.groupby(["scanner_id", "month"])["scan_minutes"].mean()
qa_mean = qa.groupby(["scanner_id", "month"])["snr"].mean()

table = pd.DataFrame({"scan_minutes": scan, "snr": qa_mean}).dropna()
print(len(table), round(table["scan_minutes"].corr(table["snr"]), 3))

plt.figure(figsize=(8, 5))
plt.scatter(table["snr"], table["scan_minutes"], alpha=0.7)
plt.title("Scanner SNR and mean scan time by month")
plt.xlabel("Mean SNR")
plt.ylabel("Mean scan time (minutes)")
plt.grid(alpha=0.3)
plt.tight_layout()
plt.savefig("output/w3p6.png", dpi=150)
plt.show()

table.to_csv("output/w3p6.csv")`,
      explain: "A strong link would suggest protocol or hardware effects on throughput. A weak link means the queue, not the scanner, drives scan time."
    }
  ],
  miniProject: {
    id: "w3proj",
    title: "MRI exam mix dashboard on one figure",
    walkthrough: true,
    brief: "Build one figure with four panels for the department meeting: exams per month, exams per body region, mean scan time per scanner, and contrast share per department. Every panel needs a title and a labelled unit. Save the figure at 150 dpi.",
    steps: [
      "Load data/mri_exams.csv and keep only status Completed.",
      "Convert exam_date with pd.to_datetime and make a month column.",
      "Panel 1: counts per month, line chart.",
      "Panel 2: counts per body region, horizontal bar, sorted.",
      "Panel 3: mean scan_minutes per scanner_id, bar chart.",
      "Panel 4: share of exams with contrast per department, bar chart in percent.",
      "Add titles and labels to all four, call tight_layout, save to output/week3_dashboard.png, then show."
    ],
    deliverable: "One PNG file with four labelled panels, plus a short note in README.md that states the main finding in one sentence.",
    starter: `import pandas as pd
import matplotlib.pyplot as plt

df = pd.read_csv("data/mri_exams.csv")
df = df[df["status"] == "Completed"]
df["exam_date"] = pd.to_datetime(df["exam_date"])
df["month"] = df["exam_date"].dt.to_period("M")

fig, axes = plt.subplots(2, 2, figsize=(14, 9))

# Panel 1: exams per month
# TODO

# Panel 2: exams per body region
# TODO

# Panel 3: mean scan minutes per scanner
# TODO

# Panel 4: contrast share per department
# TODO

plt.tight_layout()
plt.savefig("output/week3_dashboard.png", dpi=150)
plt.show()
`,
    solution: `import pandas as pd
import matplotlib.pyplot as plt

df = pd.read_csv("data/mri_exams.csv")
df = df[df["status"] == "Completed"]
df["exam_date"] = pd.to_datetime(df["exam_date"])
df["month"] = df["exam_date"].dt.to_period("M")

fig, axes = plt.subplots(2, 2, figsize=(14, 9))

monthly = df.groupby("month").size()
axes[0, 0].plot(monthly.index.astype(str), monthly.values,
                color="teal", marker="o")
axes[0, 0].set_title("Exams per month")
axes[0, 0].set_ylabel("Exams")
axes[0, 0].tick_params(axis="x", rotation=45)

regions = df["body_region"].value_counts().sort_values()
axes[0, 1].barh(regions.index, regions.values, color="slateblue")
axes[0, 1].set_title("Exams by body region")
axes[0, 1].set_xlabel("Exams")

by_scanner = df.groupby("scanner_id")["scan_minutes"].mean()
axes[1, 0].bar(by_scanner.index, by_scanner.values, color="darkorange")
axes[1, 0].set_title("Mean scan time per scanner")
axes[1, 0].set_ylabel("Minutes")

table = df.pivot_table(
    index="department",
    columns="contrast_used",
    aggfunc="size",
    fill_value=0
)
col = [c for c in table.columns if str(c).lower() in ("true", "yes")]
if col:
    share = (table[col[0]] / table.sum(axis=1) * 100).sort_values()
    axes[1, 1].bar(share.index, share.values, color="seagreen")
    axes[1, 1].set_title("Share of exams with contrast")
    axes[1, 1].set_ylabel("Percent of exams")
    axes[1, 1].tick_params(axis="x", rotation=20)

plt.tight_layout()
plt.savefig("output/week3_dashboard.png", dpi=150)
plt.show()`
  }
};
