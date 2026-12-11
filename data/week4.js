window.WEEK4 = {
  number: 4,
  title: "Advanced Charts, Seaborn and the Portfolio Project",
  subtitle: "Make report-quality figures, then ship the project that proves the four weeks",
  goal: "You can build clear report figures in Matplotlib and Seaborn, and finish a portfolio project on MRI job postings with a written insight.",
  hours: "30–35 h",
  outline: "Luke Ch 2 · 13–20 + Ch 3 Project Build",
  days: [
    {
      day: "Mon",
      title: "Figures that survive a report",
      blocks: [
        "Lesson: Format charts like a report figure",
        "Lesson: Pie plots and part-to-whole",
        "Lesson: Scatter plots and relationships",
        "Practice: 1 walkthrough problem"
      ]
    },
    {
      day: "Tue",
      title: "Control every part of the figure",
      blocks: [
        "Lesson: Advanced customization",
        "Lesson: Histograms",
        "Lesson: Box plots",
        "Practice: 1 walkthrough problem"
      ]
    },
    {
      day: "Wed",
      title: "Seaborn and the exercise set",
      blocks: [
        "Lesson: Seaborn intro",
        "Practice: 1 walkthrough, 1 solo problem",
        "Project time: 90 min"
      ]
    },
    {
      day: "Thu",
      title: "Project build: questions and demand",
      blocks: [
        "Lesson: Project build 1, EDA to skill trend",
        "Practice: 1 solo problem",
        "Project time: 2 h"
      ]
    },
    {
      day: "Fri",
      title: "Pay, insight and hand-off",
      blocks: [
        "Lesson: Project build 2, pay to insight",
        "Mini project: Pay vs demand quadrant",
        "Project time: 2 h",
        "Review: week 4 checkpoint and README"
      ]
    }
  ],
  lessons: [
    {
      id: "w4l1",
      title: "Format charts like a report figure",
      outlineRef: "Ch 2 · 13_Matplotlib_Format_Charts",
      time: "55 min",
      objective: "You can set figure size, colours, labels, grid and spines, and save a figure to a PNG file.",
      mri: "A chart in a radiology meeting has one job. It must show the number and the unit without a spoken explanation. Formatting is what makes that possible.",
      concepts: [
        {
          heading: "Set the canvas first",
          body: "The figure size decides how much room the labels get. A wide figure suits long category names. Set it before you draw.",
          code: "import matplotlib.pyplot as plt\nimport pandas as pd\n\nexams = pd.read_csv('data/mri_exams.csv')\ncounts = exams['body_region'].value_counts()\n\nfig, ax = plt.subplots(figsize=(10, 6))\nax.barh(counts.index, counts.values)\n"
        },
        {
          heading: "Colour with a reason",
          body: "Use one strong colour for the main series and grey for the rest. Pick a hex code and keep it in every figure of the report.",
          code: "ax.barh(counts.index, counts.values, color='#0f766e')\n\nax.barh(counts.index[:1], counts.values[:1],\n        color='#f59e0b')\n"
        },
        {
          heading: "Remove ink you do not need",
          body: "Drop the top and right spines. Keep a light grid on the value axis only. The reader then sees the bars, not the frame.",
          code: "ax.grid(axis='x', color='#e2e8f0', linewidth=0.8)\nax.set_axisbelow(True)\nax.spines['top'].set_visible(False)\nax.spines['right'].set_visible(False)\n"
        },
        {
          heading: "Label the number and the unit",
          body: "The title says what the figure shows. The axis labels say the unit. A reader who starts at the title still learns the point.",
          code: "ax.set_title('MRI exams by body region', fontsize=14)\nax.set_xlabel('Number of exams')\nax.set_ylabel('')\n"
        },
        {
          heading: "Save before you show",
          body: "Save the figure to the output folder at 150 dots per inch. Use tight_layout so nothing is cut at the edges.",
          code: "import os\nos.makedirs('output', exist_ok=True)\n\nplt.tight_layout()\nplt.savefig('output/exams_by_region.png', dpi=150)\nplt.show()\n"
        }
      ],
      example: {
        title: "One figure, ready for a report",
        body: "This script makes a horizontal bar chart of the busiest body regions. It uses one colour, no top spine, a light grid and a saved PNG.",
        code: "import os\nimport matplotlib.pyplot as plt\nimport pandas as pd\n\nexams = pd.read_csv('data/mri_exams.csv')\ncounts = exams['body_region'].value_counts().head(8)\ncounts = counts.sort_values()\n\nos.makedirs('output', exist_ok=True)\nfig, ax = plt.subplots(figsize=(10, 6))\nax.barh(counts.index, counts.values, color='#0f766e')\nax.set_title('MRI exams by body region', fontsize=14)\nax.set_xlabel('Number of exams')\nax.set_ylabel('')\nax.grid(axis='x', color='#e2e8f0', linewidth=0.8)\nax.set_axisbelow(True)\nax.spines['top'].set_visible(False)\nax.spines['right'].set_visible(False)\nplt.tight_layout()\nplt.savefig('output/exams_by_region.png', dpi=150)\nplt.show()\n"
      },
      tryIt: {
        prompt: "Make a horizontal bar chart of the six most common exam_type values. Sort the bars so the largest sits at the top. Add a title, an x label with the unit, save to output/exam_types.png and print the top row.",
        starter: "import matplotlib.pyplot as plt\nimport pandas as pd\n\nexams = pd.read_csv('data/mri_exams.csv')\ncounts = exams['exam_type'].value_counts()\n# TODO: keep the top 6 and sort ascending\n# TODO: draw a horizontal bar chart with a light grid\n# TODO: title, x label, tight_layout, save, show\nprint(counts.head(1))\n",
        hints: [
          "value_counts() already sorts from high to low. Use .head(6), then .sort_values() so barh draws the biggest at the top.",
          "barh takes the category names first and the values second.",
          "Save with dpi=150 before plt.show(), or the file comes out empty."
        ],
        solution: "import os\nimport matplotlib.pyplot as plt\nimport pandas as pd\n\nexams = pd.read_csv('data/mri_exams.csv')\ncounts = exams['exam_type'].value_counts().head(6)\ncounts = counts.sort_values()\n\nos.makedirs('output', exist_ok=True)\nfig, ax = plt.subplots(figsize=(10, 5))\nax.barh(counts.index, counts.values, color='#0f766e')\nax.set_title('Six most common MRI exam types')\nax.set_xlabel('Number of exams')\nax.set_ylabel('')\nax.grid(axis='x', color='#e2e8f0', linewidth=0.8)\nax.set_axisbelow(True)\nax.spines['top'].set_visible(False)\nax.spines['right'].set_visible(False)\nplt.tight_layout()\nplt.savefig('output/exam_types.png', dpi=150)\nplt.show()\nprint(counts.tail(1))\n"
      },
      checkpoint: "You can make a sorted horizontal bar chart with a title, a unit and a saved PNG without looking at the notes."
    },
    {
      id: "w4l2",
      title: "Pie plots and part-to-whole",
      outlineRef: "Ch 2 · 14_Matplotlib_Pie_Plots",
      time: "40 min",
      objective: "You can build a readable pie chart and decide when a bar chart is the better choice.",
      mri: "Pie charts work for two or three slices, like contrast yes and no. You must know the limit, or a slide with eight slices tells the room nothing.",
      concepts: [
        {
          heading: "Know your slice count",
          body: "A pie shows parts of one whole. It works with two or three slices. Beyond four slices the reader compares angles and gets it wrong.",
          code: "exams = pd.read_csv('data/mri_exams.csv')\ncounts = exams['contrast_used'].value_counts()\nprint(counts)\nprint(counts.shape[0], 'slices')\n"
        },
        {
          heading: "Draw the pie",
          body: "Pass the values first. Add the labels, the percentages and a start angle of 90 so the first slice starts at the top.",
          code: "fig, ax = plt.subplots(figsize=(6, 6))\nax.pie(counts.values, labels=counts.index,\n       autopct='%1.0f%%', startangle=90)\nax.set_title('Exams with and without contrast')\nplt.tight_layout()\n"
        },
        {
          heading: "Explode one slice",
          body: "A small offset pulls one slice out. Use it for the slice you talk about. Do not explode every slice.",
          code: "fig, ax = plt.subplots(figsize=(6, 6))\nax.pie(counts.values, labels=counts.index,\n       colors=['#0f766e', '#f59e0b'],\n       explode=(0.05, 0), startangle=90,\n       autopct='%1.0f%%')\nplt.tight_layout()\n"
        },
        {
          heading: "Legend instead of labels",
          body: "Long labels crowd a pie. Move them into a legend and keep the slices clean.",
          code: "fig, ax = plt.subplots(figsize=(6, 6))\nax.pie(counts.values, startangle=90)\nax.legend(counts.index, loc='lower right',\n          title='Contrast used')\nplt.tight_layout()\n"
        },
        {
          heading: "When a bar wins",
          body: "With many categories, a horizontal bar chart ranks them for free. Prove it to yourself with the department column.",
          code: "share = exams['department'].value_counts(normalize=True)\nshare = (share * 100).round(1)\nprint(share)\n# six slices in one pie is hard to read: use barh\n"
        }
      ],
      example: {
        title: "Two-slice pie with a saved file",
        body: "This figure shows the contrast split. It uses two colours, a legend and a saved PNG.",
        code: "import os\nimport matplotlib.pyplot as plt\nimport pandas as pd\n\nexams = pd.read_csv('data/mri_exams.csv')\ncounts = exams['contrast_used'].value_counts()\n\nos.makedirs('output', exist_ok=True)\nfig, ax = plt.subplots(figsize=(6, 6))\nax.pie(counts.values, labels=counts.index,\n       colors=['#0f766e', '#f59e0b'],\n       autopct='%1.0f%%', startangle=90)\nax.set_title('Share of exams that used contrast')\nplt.tight_layout()\nplt.savefig('output/contrast_split.png', dpi=150)\nplt.show()\n"
      },
      tryIt: {
        prompt: "Make a pie chart of exams per department. Then make a horizontal bar chart of the same counts. Write one sentence in a comment that says which figure you would put in a report and why.",
        starter: "import matplotlib.pyplot as plt\nimport pandas as pd\n\nexams = pd.read_csv('data/mri_exams.csv')\ncounts = exams['department'].value_counts()\n# TODO: pie chart of the counts\n# TODO: barh of the same counts\n# TODO: comment: which one belongs in the report?\n",
        hints: [
          "Draw the pie first, call plt.tight_layout() and plt.show(). Then start the bar chart in a new figure.",
          "You need one plt.subplots() call per figure."
        ],
        solution: "import matplotlib.pyplot as plt\nimport pandas as pd\n\nexams = pd.read_csv('data/mri_exams.csv')\ncounts = exams['department'].value_counts()\n\nfig, ax = plt.subplots(figsize=(6, 6))\nax.pie(counts.values, labels=counts.index,\n       autopct='%1.0f%%', startangle=90)\nax.set_title('Exams by department')\nplt.tight_layout()\nplt.show()\n\nfig, ax = plt.subplots(figsize=(9, 4))\nax.barh(counts.index, counts.values, color='#0f766e')\nax.set_xlabel('Number of exams')\nax.set_title('Exams by department')\nplt.tight_layout()\nplt.show()\n\n# The bar chart: four slices already need a legend, and the\n# bar lengths are easier to compare than the slice angles.\n"
      },
      checkpoint: "You can pick a pie or a bar for a given number of categories and say why."
    },
    {
      id: "w4l3",
      title: "Scatter plots and relationships",
      outlineRef: "Ch 2 · 15_Matplotlib_Scatter_Plots",
      time: "50 min",
      objective: "You can plot two numeric columns, vary point size and colour, reduce overplotting, and add a trend line.",
      mri: "Scan minutes and sequence count move together. A scatter plot shows that link, the outliers, and the exams worth a second look.",
      concepts: [
        {
          heading: "Two numbers, one point",
          body: "A scatter plot puts one numeric column on each axis. Each point is one row, here one exam.",
          code: "exams = pd.read_csv('data/mri_exams.csv')\nfig, ax = plt.subplots(figsize=(9, 6))\nax.scatter(exams['sequence_count'],\n           exams['scan_minutes'])\nax.set_xlabel('Sequences per exam')\nax.set_ylabel('Scan minutes')\nplt.tight_layout()\n"
        },
        {
          heading: "Size and colour carry data",
          body: "Point size and point colour can show a third and a fourth column. Keep the mapping honest: bigger means more of something.",
          code: "ax.scatter(exams['sequence_count'],\n           exams['scan_minutes'],\n           s=exams['patient_age'], alpha=0.5,\n           c=exams['sequence_count'],\n           cmap='viridis')\n"
        },
        {
          heading: "Fight overplotting",
          body: "Hundreds of points sit on top of each other. Lower the alpha and the size until you can see the density.",
          code: "ax.scatter(exams['patient_age'],\n           exams['scan_minutes'],\n           alpha=0.3, s=20, color='#0f766e')\n"
        },
        {
          heading: "Add a straight trend line",
          body: "polyfit gives the slope and the intercept of the best straight line. Draw it across the real data range.",
          code: "import numpy as np\nx = exams['sequence_count']\ny = exams['scan_minutes']\nslope, intercept = np.polyfit(x, y, 1)\nxs = np.array([x.min(), x.max()])\nax.plot(xs, slope * xs + intercept,\n        color='#dc2626', linewidth=2)\n"
        },
        {
          heading: "Name the outlier",
          body: "Find the row you want to talk about and label it. An arrow and four words do more than a paragraph.",
          code: "longest = exams.loc[exams['scan_minutes'].idxmax()]\nax.annotate('longest exam',\n            xy=(longest['sequence_count'],\n                longest['scan_minutes']),\n            xytext=(longest['sequence_count'] - 4,\n                    longest['scan_minutes']),\n            arrowprops={'arrowstyle': '->'})\n"
        }
      ],
      example: {
        title: "Scan time against sequence count",
        body: "The figure shows the link, a trend line and the longest exam. It saves the PNG for the report.",
        code: "import os\nimport numpy as np\nimport matplotlib.pyplot as plt\nimport pandas as pd\n\nexams = pd.read_csv('data/mri_exams.csv')\nx = exams['sequence_count']\ny = exams['scan_minutes']\n\nos.makedirs('output', exist_ok=True)\nfig, ax = plt.subplots(figsize=(9, 6))\nax.scatter(x, y, alpha=0.35, s=25, color='#0f766e')\nslope, intercept = np.polyfit(x, y, 1)\nxs = np.array([x.min(), x.max()])\nax.plot(xs, slope * xs + intercept, color='#dc2626')\nlongest = exams.loc[y.idxmax()]\nax.annotate('longest exam', xy=(longest['sequence_count'],\n                                longest['scan_minutes']),\n            xytext=(longest['sequence_count'] - 5,\n                    longest['scan_minutes'] - 5),\n            arrowprops={'arrowstyle': '->'})\nax.set_title('More sequences, longer scans')\nax.set_xlabel('Sequences per exam')\nax.set_ylabel('Scan minutes')\nax.grid(color='#e2e8f0', linewidth=0.8)\nax.set_axisbelow(True)\nplt.tight_layout()\nplt.savefig('output/sequences_vs_minutes.png', dpi=150)\nplt.show()\nprint('slope', round(slope, 2), 'minutes per sequence')\n"
      },
      tryIt: {
        prompt: "Plot patient_age against scan_minutes. Use alpha, add a trend line and label the point with the highest patient age. Save the figure to output/age_vs_minutes.png.",
        starter: "import matplotlib.pyplot as plt\nimport numpy as np\nimport pandas as pd\n\nexams = pd.read_csv('data/mri_exams.csv')\n# TODO: scatter age against scan minutes with alpha\ny = exams['scan_minutes']\n# TODO: trend line with polyfit\n# TODO: annotate the oldest patient\n# TODO: labels, save, show\n",
        hints: [
          "x is exams['patient_age'] and y is exams['scan_minutes'].",
          "The oldest patient is exams['patient_age'].idxmax(). Use .loc with that index.",
          "polyfit needs numeric input. Drop missing ages first with dropna on the two columns."
        ],
        solution: "import os\nimport matplotlib.pyplot as plt\nimport numpy as np\nimport pandas as pd\n\nexams = pd.read_csv('data/mri_exams.csv')\nplot = exams.dropna(subset=['patient_age', 'scan_minutes'])\nx = plot['patient_age']\ny = plot['scan_minutes']\n\nos.makedirs('output', exist_ok=True)\nfig, ax = plt.subplots(figsize=(9, 6))\nax.scatter(x, y, alpha=0.3, s=20, color='#0f766e')\nslope, intercept = np.polyfit(x, y, 1)\nxs = np.array([x.min(), x.max()])\nax.plot(xs, slope * xs + intercept, color='#dc2626')\noldest = plot.loc[x.idxmax()]\nax.annotate('oldest patient', xy=(oldest['patient_age'],\n                                  oldest['scan_minutes']),\n            xytext=(oldest['patient_age'] - 15,\n                    oldest['scan_minutes'] + 5),\n            arrowprops={'arrowstyle': '->'})\nax.set_title('Patient age and scan minutes')\nax.set_xlabel('Patient age in years')\nax.set_ylabel('Scan minutes')\nplt.tight_layout()\nplt.savefig('output/age_vs_minutes.png', dpi=150)\nplt.show()\n"
      },
      checkpoint: "You can read the slope of a trend line and say what one more sequence costs in minutes."
    },
    {
      id: "w4l4",
      title: "Advanced customization",
      outlineRef: "Ch 2 · 16_Matplotlib_Advanced_Customization",
      time: "60 min",
      objective: "You can build a two-panel figure and a two-axis figure, and control legends, ticks and reference lines.",
      mri: "One slide often needs the volume and the time together. A dual axis chart shows both without a second slide.",
      concepts: [
        {
          heading: "Work with axes objects",
          body: "Prefer fig, ax = plt.subplots(). With two panels you get a list of axes and set each one by name.",
          code: "fig, ax = plt.subplots(1, 2, figsize=(12, 5))\ncounts = exams['department'].value_counts()\nax[0].bar(counts.index, counts.values)\nax[0].set_title('Exams by site')\nax[1].hist(exams['scan_minutes'], bins=20)\nax[1].set_title('Scan minutes')\nplt.tight_layout()\n"
        },
        {
          heading: "Two axes, one figure",
          body: "twinx gives a second y axis on the right. Use it when two series share an x axis but not a unit.",
          code: "exams['exam_date'] = pd.to_datetime(exams['exam_date'])\nexams['month'] = exams['exam_date'].dt.to_period('M')\nmonthly = exams.groupby('month')['scan_minutes'].mean()\n\nfig, ax1 = plt.subplots(figsize=(10, 5))\nax1.plot(monthly.index.astype(str),\n         monthly.values, color='#0f766e')\nax1.set_ylabel('Mean scan minutes')\nax1.tick_params(axis='x', rotation=45)\n"
        },
        {
          heading: "Legends that do not lie",
          body: "Label each series in the plot call, then call legend on the matching axis. Two axes need two legends.",
          code: "ax2 = ax1.twinx()\nax2.bar(monthly.index.astype(str),\n        exams.groupby('month').size(),\n        alpha=0.2, label='Exam count')\nax1.legend(['Mean minutes'], loc='upper left')\nax2.legend(loc='upper right')\n"
        },
        {
          heading: "Reference lines",
          body: "A dashed line at a target makes a slow month obvious. Label the line so the reader knows what it marks.",
          code: "ax1.axhline(40, color='#dc2626', linestyle='--')\nax1.text(0, 41, 'Target 40 min', color='#dc2626')\n"
        },
        {
          heading: "Ticks and titles last",
          body: "Set the x label, the title and the grid after the data. Then tight_layout fixes the crowded month labels.",
          code: "ax1.set_xlabel('Month')\nax1.set_title('Mean scan minutes per month')\nax1.grid(axis='y', color='#e2e8f0', linewidth=0.8)\nax1.set_axisbelow(True)\nplt.tight_layout()\n"
        }
      ],
      example: {
        title: "Volume and time on one figure",
        body: "This figure puts mean scan minutes and exam count on the same month axis. A target line marks the department goal.",
        code: "import os\nimport matplotlib.pyplot as plt\nimport pandas as pd\n\nexams = pd.read_csv('data/mri_exams.csv')\nexams['exam_date'] = pd.to_datetime(exams['exam_date'])\nexams['month'] = exams['exam_date'].dt.to_period('M')\nmonthly = exams.groupby('month')['scan_minutes'].mean()\nvolume = exams.groupby('month').size()\n\nos.makedirs('output', exist_ok=True)\nfig, ax1 = plt.subplots(figsize=(11, 5))\nax1.plot(monthly.index.astype(str), monthly.values,\n         color='#0f766e', label='Mean minutes')\nax1.set_ylabel('Mean scan minutes')\nax1.axhline(40, color='#dc2626', linestyle='--')\nax1.text(0, 41, 'Target 40 min', color='#dc2626')\n\nax2 = ax1.twinx()\nax2.bar(volume.index.astype(str), volume.values,\n        alpha=0.15, color='#64748b', label='Exam count')\nax2.set_ylabel('Exam count')\nax1.set_xlabel('Month')\nax1.set_title('Scan minutes and exam volume by month')\nax1.tick_params(axis='x', rotation=45)\nax1.legend(loc='upper left')\nax2.legend(loc='upper right')\nplt.tight_layout()\nplt.savefig('output/monthly_minutes.png', dpi=150)\nplt.show()\n"
      },
      tryIt: {
        prompt: "Build one figure with two panels. Panel one: exams per department as a bar chart. Panel two: patient_score as a histogram. Give each panel its own title and save to output/two_panels.png.",
        starter: "import matplotlib.pyplot as plt\nimport pandas as pd\n\nexams = pd.read_csv('data/mri_exams.csv')\n# TODO: fig, ax = plt.subplots(1, 2, ...)\n# TODO: bar chart in ax[0]\n# TODO: histogram in ax[1]\n# TODO: tight_layout, save, show\n",
        hints: [
          "plt.subplots(1, 2, figsize=(12, 5)) returns one figure and a list of two axes.",
          "Set the y label on the histogram, not only the x label.",
          "patient_score has missing values. The histogram skips them for you."
        ],
        solution: "import os\nimport matplotlib.pyplot as plt\nimport pandas as pd\n\nexams = pd.read_csv('data/mri_exams.csv')\ncounts = exams['department'].value_counts()\n\nos.makedirs('output', exist_ok=True)\nfig, ax = plt.subplots(1, 2, figsize=(12, 5))\nax[0].bar(counts.index, counts.values, color='#0f766e')\nax[0].set_title('Exams by department')\nax[0].set_xlabel('Department')\nax[0].set_ylabel('Number of exams')\nax[0].tick_params(axis='x', rotation=30)\nax[1].hist(exams['patient_score'].dropna(), bins=10,\n           color='#0f766e', edgecolor='white')\nax[1].set_title('Patient score')\nax[1].set_xlabel('Score from 1 to 5')\nax[1].set_ylabel('Number of exams')\nplt.tight_layout()\nplt.savefig('output/two_panels.png', dpi=150)\nplt.show()\n"
      },
      checkpoint: "You can add a second y axis and explain to a colleague why both units are on the figure."
    },
    {
      id: "w4l5",
      title: "Histograms",
      outlineRef: "Ch 2 · 17_Matplotlib_Histograms",
      time: "45 min",
      objective: "You can build a histogram, choose a sensible bin count and compare two groups.",
      mri: "Scan minutes form a spread, not one number. A histogram shows the usual exam, the long tail and the target line.",
      concepts: [
        {
          heading: "Count values in bins",
          body: "A histogram groups numbers into bins and counts the rows in each bin. Pass bins=20 to start.",
          code: "fig, ax = plt.subplots(figsize=(9, 5))\nax.hist(exams['scan_minutes'], bins=20,\n        color='#0f766e', edgecolor='white')\nax.set_xlabel('Scan minutes')\nax.set_ylabel('Exams')\nplt.tight_layout()\n"
        },
        {
          heading: "Bin count changes the story",
          body: "Few bins hide the shape. Too many bins look like noise. Draw the same data with two bin counts and compare.",
          code: "for bins in [10, 30]:\n    plt.hist(exams['scan_minutes'], bins=bins,\n             alpha=0.5, label=f'{bins} bins')\nplt.legend()\nplt.xlabel('Scan minutes')\nplt.show()\n"
        },
        {
          heading: "Compare two groups",
          body: "Loop over a groupby and draw one histogram per group with the same bins. Use alpha so the overlap shows.",
          code: "groups = exams.groupby('contrast_used')['scan_minutes']\nfig, ax = plt.subplots(figsize=(9, 5))\nfor name, values in groups:\n    ax.hist(values, bins=20, alpha=0.6, label=name)\nax.legend(title='Contrast used')\nax.set_xlabel('Scan minutes')\nplt.tight_layout()\n"
        },
        {
          heading: "Mark the median",
          body: "A dashed line at the median gives the reader one number to carry away. Add the value as text.",
          code: "median = exams['scan_minutes'].median()\nax.axvline(median, color='#dc2626', linestyle='--')\nax.text(median + 1, 5, f'median {median:.0f} min')\n"
        },
        {
          heading: "Density instead of counts",
          body: "density=True turns the y axis into a share per minute. Use it when two groups have different row counts.",
          code: "ax.hist(exams['scan_minutes'], bins=20, density=True)\nax.set_ylabel('Share of exams per minute')\n"
        }
      ],
      example: {
        title: "Where do exam lengths cluster?",
        body: "This figure shows the spread of scan minutes with the median marked and the file saved.",
        code: "import os\nimport matplotlib.pyplot as plt\nimport pandas as pd\n\nexams = pd.read_csv('data/mri_exams.csv')\nminutes = exams['scan_minutes'].dropna()\nmedian = minutes.median()\n\nos.makedirs('output', exist_ok=True)\nfig, ax = plt.subplots(figsize=(9, 5))\nax.hist(minutes, bins=24, color='#0f766e',\n        edgecolor='white')\nax.axvline(median, color='#dc2626', linestyle='--')\nax.text(median + 1, ax.get_ylim()[1] * 0.9,\n        f'median {median:.0f} min', color='#dc2626')\nax.set_title('Distribution of MRI scan minutes')\nax.set_xlabel('Scan minutes')\nax.set_ylabel('Number of exams')\nax.grid(axis='y', color='#e2e8f0', linewidth=0.8)\nax.set_axisbelow(True)\nplt.tight_layout()\nplt.savefig('output/scan_minutes_hist.png', dpi=150)\nplt.show()\n"
      },
      tryIt: {
        prompt: "Draw two histograms on one axis: exams with contrast and exams without. Use the same bins, add a legend and print the median of each group. Save the figure to output/contrast_hist.png.",
        starter: "import matplotlib.pyplot as plt\nimport pandas as pd\n\nexams = pd.read_csv('data/mri_exams.csv')\ngroups = exams.groupby('contrast_used')['scan_minutes']\n# TODO: loop over groups and draw two histograms\n# TODO: legend, labels, save, show\n# TODO: print the median per group\n",
        hints: [
          "The groupby loop gives you name and values for each group.",
          "Use bins=20 in both calls so the bars line up.",
          "print(groups.median()) gives both medians in one line."
        ],
        solution: "import os\nimport matplotlib.pyplot as plt\nimport pandas as pd\n\nexams = pd.read_csv('data/mri_exams.csv')\ngroups = exams.groupby('contrast_used')['scan_minutes']\n\nos.makedirs('output', exist_ok=True)\nfig, ax = plt.subplots(figsize=(9, 5))\nfor name, values in groups:\n    ax.hist(values.dropna(), bins=20, alpha=0.6,\n            label=name, edgecolor='white')\nax.set_title('Scan minutes with and without contrast')\nax.set_xlabel('Scan minutes')\nax.set_ylabel('Number of exams')\nax.legend(title='Contrast used')\nplt.tight_layout()\nplt.savefig('output/contrast_hist.png', dpi=150)\nplt.show()\nprint(groups.median())\n"
      },
      checkpoint: "You can say what one bin of your histogram contains, in exams and in minutes."
    },
    {
      id: "w4l6",
      title: "Box plots",
      outlineRef: "Ch 2 · 18_Matplotlib_Box_Plots",
      time: "50 min",
      objective: "You can read the quartiles of a box plot, draw one per category and explain the outliers.",
      mri: "Each body region has its own usual scan time. A box plot compares their spread on one axis, so a slow protocol stands out.",
      concepts: [
        {
          heading: "What the box holds",
          body: "The box runs from the 25th to the 75th percentile. The line inside is the median. The whiskers reach the rest of the normal range.",
          code: "stats = exams['scan_minutes'].describe()\nprint(stats[['25%', '50%', '75%']])\n"
        },
        {
          heading: "One box per category",
          body: "Build one list of values per group, then pass the list of lists to boxplot. Set the tick labels after.",
          code: "labels = sorted(exams['body_region'].dropna().unique())\ndata = [exams.loc[exams['body_region'] == name,\n                  'scan_minutes'].dropna()\n        for name in labels]\nfig, ax = plt.subplots(figsize=(10, 5))\nax.boxplot(data)\nax.set_xticklabels(labels, rotation=45, ha='right')\n"
        },
        {
          heading: "Go horizontal for many groups",
          body: "Long category names fit better on the y axis. vert=False turns the boxes on their side.",
          code: "ax.boxplot(data, vert=False)\nax.set_yticklabels(labels, fontsize=9)\nax.set_xlabel('Scan minutes')\n"
        },
        {
          heading: "Outliers are questions",
          body: "A point past the whisker is more than 1.5 times the box length from the box. Count them before you explain them.",
          code: "q1 = exams['scan_minutes'].quantile(0.25)\nq3 = exams['scan_minutes'].quantile(0.75)\niqr = q3 - q1\nupper = q3 + 1.5 * iqr\nprint(exams[exams['scan_minutes'] > upper].shape[0])\n"
        },
        {
          heading: "Order by the median",
          body: "Unsorted boxes are hard to read. Sort the categories by median scan time so the eye follows a slope.",
          code: "medians = exams.groupby('body_region')['scan_minutes'].median()\norder = list(medians.sort_values().index)\ndata = [exams.loc[exams['body_region'] == name,\n                  'scan_minutes'].dropna()\n        for name in order]\n"
        }
      ],
      example: {
        title: "Scan minutes by body region",
        body: "The boxes are ordered by median. One protocol sits higher than the rest and becomes the talking point.",
        code: "import os\nimport matplotlib.pyplot as plt\nimport pandas as pd\n\nexams = pd.read_csv('data/mri_exams.csv')\nmedians = exams.groupby('body_region')['scan_minutes'].median()\norder = list(medians.sort_values().index)\ndata = [exams.loc[exams['body_region'] == name,\n                  'scan_minutes'].dropna()\n        for name in order]\n\nos.makedirs('output', exist_ok=True)\nfig, ax = plt.subplots(figsize=(10, 5))\nax.boxplot(data)\nax.set_xticklabels(order, rotation=45, ha='right')\nax.set_title('Scan minutes by body region')\nax.set_ylabel('Scan minutes')\nax.grid(axis='y', color='#e2e8f0', linewidth=0.8)\nax.set_axisbelow(True)\nplt.tight_layout()\nplt.savefig('output/minutes_by_region.png', dpi=150)\nplt.show()\nprint(medians.sort_values(ascending=False).head(3))\n"
      },
      tryIt: {
        prompt: "Make a horizontal box plot of scan_minutes by department, ordered by median. Print the department with the widest box, measured as the interquartile range. Save to output/minutes_by_dept.png.",
        starter: "import matplotlib.pyplot as plt\nimport pandas as pd\n\nexams = pd.read_csv('data/mri_exams.csv')\n# TODO: build one list of values per department\n# TODO: draw a horizontal box plot, ordered by median\n# TODO: print the widest spread\n# TODO: labels, save, show\n",
        hints: [
          "Group by department and keep the medians. Sort them to get the order.",
          "For the spread, group by department and use quantile(0.75) minus quantile(0.25).",
          "vert=False puts the categories on the y axis."
        ],
        solution: "import os\nimport matplotlib.pyplot as plt\nimport pandas as pd\n\nexams = pd.read_csv('data/mri_exams.csv')\nmedians = exams.groupby('department')['scan_minutes'].median()\norder = list(medians.sort_values().index)\ndata = [exams.loc[exams['department'] == name,\n                  'scan_minutes'].dropna()\n        for name in order]\n\nq1 = exams.groupby('department')['scan_minutes'].quantile(0.25)\nq3 = exams.groupby('department')['scan_minutes'].quantile(0.75)\nspread = (q3 - q1).sort_values(ascending=False)\n\nos.makedirs('output', exist_ok=True)\nfig, ax = plt.subplots(figsize=(10, 5))\nax.boxplot(data, vert=False)\nax.set_yticklabels(order, fontsize=10)\nax.set_title('Scan minutes by department')\nax.set_xlabel('Scan minutes')\nax.grid(axis='x', color='#e2e8f0', linewidth=0.8)\nax.set_axisbelow(True)\nplt.tight_layout()\nplt.savefig('output/minutes_by_dept.png', dpi=150)\nplt.show()\nprint(spread.head(1))\n"
      },
      checkpoint: "You can read the median, the box and the whiskers of a box plot to a colleague in one sentence."
    },
    {
      id: "w4l7",
      title: "Seaborn intro",
      outlineRef: "Ch 2 · 20_Seaborn_Intro",
      time: "55 min",
      objective: "You can build a grouped bar plot, a box plot and a regression plot in Seaborn with one or two lines of code.",
      mri: "Seaborn draws group comparisons with error bars and legends already handled. You spend your time on the question, not the layout.",
      concepts: [
        {
          heading: "Set the theme once",
          body: "Seaborn is built on Matplotlib. set_theme gives every figure a clean grid and larger fonts.",
          code: "import seaborn as sns\nimport matplotlib.pyplot as plt\nimport pandas as pd\n\nsns.set_theme(style='whitegrid')\nexams = pd.read_csv('data/mri_exams.csv')\n"
        },
        {
          heading: "Bars from a table",
          body: "Pass the DataFrame and the column names. Seaborn does the grouping and draws the mean with a confidence band.",
          code: "ax = sns.barplot(data=exams, x='body_region',\n                 y='scan_minutes')\nplt.xticks(rotation=45, ha='right')\nplt.title('Mean scan minutes by body region')\nplt.tight_layout()\n"
        },
        {
          heading: "Split with hue",
          body: "hue adds a second category inside each bar group. The legend comes for free.",
          code: "ax = sns.barplot(data=exams, x='body_region',\n                 y='scan_minutes',\n                 hue='contrast_used')\nax.legend(title='Contrast used')\nplt.xticks(rotation=45, ha='right')\nplt.tight_layout()\n"
        },
        {
          heading: "Median and no error bars",
          body: "Pass estimator='median' and errorbar=None when the spread is wide. Say in the caption that the bar is a median.",
          code: "ax = sns.barplot(data=exams, x='tech_level',\n                 y='scan_minutes',\n                 estimator='median', errorbar=None)\nax.set_ylabel('Median scan minutes')\nplt.tight_layout()\n"
        },
        {
          heading: "Regression in one call",
          body: "regplot draws the points, a fitted line and a confidence band. Use it instead of hand coding polyfit.",
          code: "ax = sns.regplot(data=exams, x='sequence_count',\n                 y='scan_minutes',\n                 scatter_kws={'alpha': 0.4, 's': 15})\nplt.tight_layout()\n"
        }
      ],
      example: {
        title: "One line per question",
        body: "This figure compares mean scan minutes by department and contrast use. Seaborn adds the legend and the error bars.",
        code: "import os\nimport seaborn as sns\nimport matplotlib.pyplot as plt\nimport pandas as pd\n\nsns.set_theme(style='whitegrid')\nexams = pd.read_csv('data/mri_exams.csv')\n\nos.makedirs('output', exist_ok=True)\nfig, ax = plt.subplots(figsize=(10, 5))\nsns.barplot(data=exams, x='department', y='scan_minutes',\n            hue='contrast_used', ax=ax)\nax.set_title('Mean scan minutes by department')\nax.set_ylabel('Mean scan minutes')\nax.set_xlabel('')\nax.legend(title='Contrast used')\nplt.xticks(rotation=20)\nplt.tight_layout()\nplt.savefig('output/seaborn_departments.png', dpi=150)\nplt.show()\n"
      },
      tryIt: {
        prompt: "Use Seaborn to plot patient_score by department as a box plot. Rotate the labels. Save to output/score_by_dept.png. Then print the mean score per department.",
        starter: "import seaborn as sns\nimport matplotlib.pyplot as plt\nimport pandas as pd\n\nsns.set_theme(style='whitegrid')\nexams = pd.read_csv('data/mri_exams.csv')\n# TODO: sns.boxplot with x department, y patient_score\n# TODO: rotate labels, title, save, show\n# TODO: print the mean score per department\n",
        hints: [
          "sns.boxplot takes data, x and y just like barplot.",
          "Use plt.xticks(rotation=20) to stop the labels overlapping.",
          "exams.groupby('department')['patient_score'].mean() gives the numbers."
        ],
        solution: "import os\nimport seaborn as sns\nimport matplotlib.pyplot as plt\nimport pandas as pd\n\nsns.set_theme(style='whitegrid')\nexams = pd.read_csv('data/mri_exams.csv')\n\nos.makedirs('output', exist_ok=True)\nfig, ax = plt.subplots(figsize=(9, 5))\nsns.boxplot(data=exams, x='department', y='patient_score',\n            ax=ax)\nax.set_title('Patient score by department')\nax.set_xlabel('')\nax.set_ylabel('Score from 1 to 5')\nplt.xticks(rotation=20)\nplt.tight_layout()\nplt.savefig('output/score_by_dept.png', dpi=150)\nplt.show()\nprint(exams.groupby('department')['patient_score'].mean())\n"
      },
      checkpoint: "You can choose between a Matplotlib call and a Seaborn call and say why."
    },
    {
      id: "w4l8",
      title: "Project build 1: EDA to skill trend",
      outlineRef: "Ch 3 · 1_EDA_Intro, 2_Skill_Demand, 3_Skills_Trend",
      time: "70 min",
      objective: "You can run an EDA pass on the job postings, split the skill strings and answer two demand questions with one table and one chart.",
      mri: "The portfolio project asks what the market wants from an MRI technologist. You answer it with the same steps every time: ask, load, clean, answer, write.",
      concepts: [
        {
          heading: "Notebook order",
          body: "A project notebook has a fixed order. Write this list at the top and never skip step three.",
          code: "# 1 Ask the question\n# 2 Load the data\n# 3 Inspect shape, dtypes, missing values\n# 4 Clean and derive columns\n# 5 Answer with one table and one chart\n# 6 Write the insight in one sentence\n"
        },
        {
          heading: "The EDA pass",
          body: "Five calls give you the shape of the data. Do them before any question, so a bad column does not waste an hour.",
          code: "jobs = pd.read_csv('data/mri_job_postings.csv')\nprint(jobs.shape)\nprint(jobs.dtypes)\nprint(jobs.isna().sum().sort_values(ascending=False))\nprint(jobs['job_title'].value_counts().head(10))\nprint(jobs['job_posted_date'].min(), jobs['job_posted_date'].max())\n"
        },
        {
          heading: "Split the skill strings",
          body: "job_skills holds several skills in one cell. Split on the pipe, then explode to get one skill per row.",
          code: "jobs['skills'] = jobs['job_skills'].str.split('|')\njobs_ex = jobs.explode('skills')\njobs_ex['skills'] = jobs_ex['skills'].str.strip()\nprint(jobs_ex['skills'].value_counts().head(10))\n"
        },
        {
          heading: "Demand as a share",
          body: "Count unique job ids per skill, then divide by the number of postings. The share stays readable when new postings arrive.",
          code: "total = jobs['job_id'].nunique()\ndemand = (jobs_ex.groupby('skills')['job_id'].nunique()\n          / total * 100).round(1)\nprint(demand.sort_values(ascending=False).head(10))\n"
        },
        {
          heading: "Trend over time",
          body: "Pull the month from the posting date, keep the top skills and unstack into one column per skill. A line chart follows.",
          code: "jobs_ex['job_posted_date'] = pd.to_datetime(\n    jobs_ex['job_posted_date'])\njobs_ex['month'] = jobs_ex['job_posted_date'].dt.to_period('M')\ntop = jobs_ex['skills'].value_counts().head(3).index\ntrend = (jobs_ex[jobs_ex['skills'].isin(top)]\n         .groupby(['month', 'skills'])['job_id'].nunique()\n         .unstack(fill_value=0))\ntrend.plot(figsize=(10, 5))\n"
        }
      ],
      example: {
        title: "Demand table and trend line",
        body: "This script answers two questions: which skills appear most, and how the top three move by month. It saves the trend figure.",
        code: "import os\nimport matplotlib.pyplot as plt\nimport pandas as pd\n\njobs = pd.read_csv('data/mri_job_postings.csv')\njobs['skills'] = jobs['job_skills'].str.split('|')\njobs_ex = jobs.explode('skills')\njobs_ex['skills'] = jobs_ex['skills'].str.strip()\n\ntotal = jobs['job_id'].nunique()\ndemand = (jobs_ex.groupby('skills')['job_id'].nunique()\n          / total * 100).round(1)\nprint(demand.sort_values(ascending=False).head(10))\n\njobs_ex['job_posted_date'] = pd.to_datetime(\n    jobs_ex['job_posted_date'])\njobs_ex['month'] = jobs_ex['job_posted_date'].dt.to_period('M')\ntop = jobs_ex['skills'].value_counts().head(3).index\ntrend = (jobs_ex[jobs_ex['skills'].isin(top)]\n         .groupby(['month', 'skills'])['job_id'].nunique()\n         .unstack(fill_value=0))\n\nos.makedirs('output', exist_ok=True)\nfig, ax = plt.subplots(figsize=(10, 5))\ntrend.plot(ax=ax, marker='o')\nax.set_title('Postings for the top three skills')\nax.set_ylabel('Postings')\nax.set_xlabel('Month')\nplt.tight_layout()\nplt.savefig('output/skill_trend.png', dpi=150)\nplt.show()\n"
      },
      tryIt: {
        prompt: "Answer one demand question of your own. Example: which three states list MRI Safety most often? Build one table, one figure and save the figure to output/state_demand.png.",
        starter: "import pandas as pd\nimport matplotlib.pyplot as plt\n\njobs = pd.read_csv('data/mri_job_postings.csv')\njobs['skills'] = jobs['job_skills'].str.split('|')\njobs_ex = jobs.explode('skills')\njobs_ex['skills'] = jobs_ex['skills'].str.strip()\n# TODO: filter one skill\n# TODO: count postings per state\n# TODO: draw a bar chart and save it\n",
        hints: [
          "Filter with jobs_ex['skills'] == 'MRI Safety', but check the real value first with value_counts().",
          "Use groupby('job_state')['job_id'].nunique() to avoid double counting one posting.",
          "Sort the result before you plot it."
        ],
        solution: "import os\nimport pandas as pd\nimport matplotlib.pyplot as plt\n\njobs = pd.read_csv('data/mri_job_postings.csv')\njobs['skills'] = jobs['job_skills'].str.split('|')\njobs_ex = jobs.explode('skills')\njobs_ex['skills'] = jobs_ex['skills'].str.strip()\n\nskill = jobs_ex['skills'].value_counts().index[0]\nsubset = jobs_ex[jobs_ex['skills'] == skill]\ncounts = (subset.groupby('job_state')['job_id'].nunique()\n          .sort_values(ascending=False).head(10))\n\nos.makedirs('output', exist_ok=True)\nfig, ax = plt.subplots(figsize=(10, 5))\nax.barh(counts.index[::-1], counts.values[::-1],\n        color='#0f766e')\nax.set_title(f'Postings that ask for {skill}, top states')\nax.set_xlabel('Postings')\nplt.tight_layout()\nplt.savefig('output/state_demand.png', dpi=150)\nplt.show()\nprint(counts.head(3))\n"
      },
      checkpoint: "You can start a fresh project notebook and reach a demand answer without a tutorial open."
    },
    {
      id: "w4l9",
      title: "Project build 2: pay, optimal skills and the insight",
      outlineRef: "Ch 3 · 4_Salary_Analysis, 5_Optimal_Skills",
      time: "70 min",
      objective: "You can compare pay by skill, plot pay against demand, and write a one-sentence insight a manager can act on.",
      mri: "Demand alone does not pay the bills and pay alone does not get you hired. Plot both, then say what a technologist should learn next.",
      concepts: [
        {
          heading: "Median before mean",
          body: "Salaries have a long right tail. Report the median. Keep the count next to it so a single posting cannot lead the table.",
          code: "jobs = pd.read_csv('data/mri_job_postings.csv')\nsal = jobs['salary_year_avg'].dropna()\nprint('count', len(sal))\nprint('median', round(sal.median()))\nprint('mean', round(sal.mean()))\n"
        },
        {
          heading: "Pay per skill",
          body: "Explode the skills, then aggregate salary twice: median and count. Drop skills with few postings before you trust the number.",
          code: "jobs['skills'] = jobs['job_skills'].str.split('|')\njobs_ex = jobs.explode('skills')\njobs_ex['skills'] = jobs_ex['skills'].str.strip()\npay = jobs_ex.groupby('skills')['salary_year_avg'].agg(\n    median='median', postings='count')\npay = pay[pay['postings'] >= 10]\nprint(pay.sort_values('median', ascending=False).head(10))\n"
        },
        {
          heading: "Join pay and demand",
          body: "Both tables share the skill index, so join them. Fill any missing posting count with zero before the chart.",
          code: "demand = jobs_ex['skills'].value_counts()\ndemand.index.name = 'skills'\npay = pay.join(demand)\npay = pay.rename(columns={'skills': 'all_postings'})\nprint(pay.head())\n"
        },
        {
          heading: "The quadrant chart",
          body: "Plot postings on x and median pay on y. Two grey lines at the medians split the skills into four groups: high pay and high demand, and the other three.",
          code: "fig, ax = plt.subplots(figsize=(10, 6))\nax.scatter(pay['postings'], pay['median'], alpha=0.6)\nax.axvline(pay['postings'].median(), color='grey', ls='--')\nax.axhline(pay['median'].median(), color='grey', ls='--')\nax.set_xlabel('Postings that ask for the skill')\nax.set_ylabel('Median yearly salary')\nplt.tight_layout()\n"
        },
        {
          heading: "One sentence of insight",
          body: "An insight has three parts: the number, what it means, and what to do. Write it under the chart, not in your head.",
          code: "top = pay.sort_values('median', ascending=False).head(3)\nfor skill, row in top.iterrows():\n    med = round(row['median'])\n    posts = int(row['postings'])\n    print(skill, med, posts)\n"
        }
      ],
      example: {
        title: "Pay against demand, saved and captioned",
        body: "This script builds the quadrant chart for MRI skills and prints the top paying rows. The insight line goes under the figure in your notebook.",
        code: "import os\nimport matplotlib.pyplot as plt\nimport pandas as pd\n\njobs = pd.read_csv('data/mri_job_postings.csv')\njobs['skills'] = jobs['job_skills'].str.split('|')\njobs_ex = jobs.explode('skills')\njobs_ex['skills'] = jobs_ex['skills'].str.strip()\n\npay = jobs_ex.groupby('skills')['salary_year_avg'].agg(\n    median='median', postings='count')\npay = pay[pay['postings'] >= 10]\ndemand = jobs_ex['skills'].value_counts()\ndemand.index.name = 'skills'\npay = pay.join(demand)\npay = pay.rename(columns={'skills': 'all_postings'})\n\nos.makedirs('output', exist_ok=True)\nfig, ax = plt.subplots(figsize=(10, 6))\nax.scatter(pay['postings'], pay['median'],\n           alpha=0.6, color='#0f766e')\nax.axvline(pay['postings'].median(), color='grey', ls='--')\nax.axhline(pay['median'].median(), color='grey', ls='--')\nfor skill in pay.sort_values('median').tail(3).index:\n    row = pay.loc[skill]\n    ax.annotate(skill, (row['postings'], row['median']))\nax.set_title('Pay against demand for MRI skills')\nax.set_xlabel('Postings that ask for the skill')\nax.set_ylabel('Median yearly salary')\nplt.tight_layout()\nplt.savefig('output/pay_vs_demand.png', dpi=150)\nplt.show()\nprint(pay.sort_values('median', ascending=False).head(5))\n"
      },
      tryIt: {
        prompt: "Find the top five skills by median salary with at least 15 postings. Print the skill, the median and the count. Then write the insight as one comment line with a number and an action.",
        starter: "import pandas as pd\n\njobs = pd.read_csv('data/mri_job_postings.csv')\njobs['skills'] = jobs['job_skills'].str.split('|')\njobs_ex = jobs.explode('skills')\njobs_ex['skills'] = jobs_ex['skills'].str.strip()\n# TODO: group salary by skill, get median and count\n# TODO: keep skills with 15 or more postings\n# TODO: print the top five by median\n# TODO: one comment line with the insight\n",
        hints: [
          "Use .agg(median='median', postings='count') in one groupby call.",
          "Filter with pay['postings'] >= 15 before you sort.",
          "Round the salary in the print line so the reader sees 98000 not 98000.0."
        ],
        solution: "import pandas as pd\n\njobs = pd.read_csv('data/mri_job_postings.csv')\njobs['skills'] = jobs['job_skills'].str.split('|')\njobs_ex = jobs.explode('skills')\njobs_ex['skills'] = jobs_ex['skills'].str.strip()\n\npay = jobs_ex.groupby('skills')['salary_year_avg'].agg(\n    median='median', postings='count')\npay = pay[pay['postings'] >= 15]\ntop = pay.sort_values('median', ascending=False).head(5)\n\nfor skill, row in top.iterrows():\n    med = round(row['median'])\n    posts = int(row['postings'])\n    print(skill, med, posts)\n\n# One skill pays best among skills with real demand: learn it\n# first if you want the next pay band, not just the next job.\n"
      },
      checkpoint: "You can read a quadrant chart and name the skill in the high pay, high demand corner."
    }
  ],
  practice: [
    {
      id: "w4p1",
      level: "walkthrough",
      difficulty: "Easy",
      title: "Top exam types as a clean bar chart",
      prompt: "Load data/mri_exams.csv. Count exam_type, keep the top 6 and draw a sorted horizontal bar chart. Add a title, an x label and save to output/exam_mix.png. Print the top row.",
      starter: "import matplotlib.pyplot as plt\nimport pandas as pd\n\nexams = pd.read_csv('data/mri_exams.csv')\n# TODO: count exam_type and keep the top 6\n# TODO: sorted horizontal bar chart\n# TODO: labels, save, show\n",
      hints: [
        "value_counts() sorts from high to low. head(6) keeps the top six.",
        "barh draws the first value at the bottom. Sort ascending so the biggest bar sits on top.",
        "Call tight_layout, then savefig with dpi=150, then show."
      ],
      solution: "import os\nimport matplotlib.pyplot as plt\nimport pandas as pd\n\nexams = pd.read_csv('data/mri_exams.csv')\ncounts = exams['exam_type'].value_counts().head(6)\ncounts = counts.sort_values()\n\nos.makedirs('output', exist_ok=True)\nfig, ax = plt.subplots(figsize=(10, 5))\nax.barh(counts.index, counts.values, color='#0f766e')\nax.set_title('Six most common MRI exam types')\nax.set_xlabel('Number of exams')\nax.set_ylabel('')\nplt.tight_layout()\nplt.savefig('output/exam_mix.png', dpi=150)\nplt.show()\nprint(counts.tail(1))\n",
      explain: "The top exam type is where time savings pay first. If one protocol holds a large share of exams, a five minute cut moves the whole schedule."
    },
    {
      id: "w4p2",
      level: "walkthrough",
      difficulty: "Medium",
      title: "Do contrast exams run longer?",
      prompt: "Compare scan_minutes for exams with and without contrast. Draw both histograms on one axis with a legend, mark the median of each group, save to output/contrast_compare.png and print both medians.",
      starter: "import matplotlib.pyplot as plt\nimport pandas as pd\n\nexams = pd.read_csv('data/mri_exams.csv')\ngroups = exams.groupby('contrast_used')['scan_minutes']\n# TODO: two histograms with the same bins\n# TODO: one median line per group\n# TODO: legend, save, show, print medians\n",
      hints: [
        "Loop over the groupby to get name and values. Use bins=20 in both calls.",
        "Call axvline after the histograms so the lines sit on top.",
        "Put the group name in the legend, not in the figure title."
      ],
      solution: "import os\nimport matplotlib.pyplot as plt\nimport pandas as pd\n\nexams = pd.read_csv('data/mri_exams.csv')\ngroups = exams.groupby('contrast_used')['scan_minutes']\n\nos.makedirs('output', exist_ok=True)\nfig, ax = plt.subplots(figsize=(9, 5))\nfor name, values in groups:\n    values = values.dropna()\n    ax.hist(values, bins=20, alpha=0.6, label=name,\n            edgecolor='white')\n    ax.axvline(values.median(), linestyle='--',\n               label=f'median {name}')\nax.set_title('Scan minutes with and without contrast')\nax.set_xlabel('Scan minutes')\nax.set_ylabel('Number of exams')\nax.legend()\nplt.tight_layout()\nplt.savefig('output/contrast_compare.png', dpi=150)\nplt.show()\nprint(groups.median())\n\n# The contrast group sits further to the right. The gap is\n# the extra time the contrast preparation adds to the slot.\n",
      explain: "If contrast exams run longer by a clear margin, the scheduler needs a longer slot for them. Booking both types at 30 minutes builds delay into every contrast exam."
    },
    {
      id: "w4p3",
      level: "walkthrough",
      difficulty: "Hard",
      title: "Which skills pay most?",
      prompt: "Use data/mri_job_postings.csv. Split the skills, compute the median salary and the count per skill, keep skills with 10 or more postings, then draw a horizontal bar chart of the top 8. Put the posting count next to each bar. Save to output/pay_by_skill.png.",
      starter: "import matplotlib.pyplot as plt\nimport pandas as pd\n\njobs = pd.read_csv('data/mri_job_postings.csv')\njobs['skills'] = jobs['job_skills'].str.split('|')\njobs_ex = jobs.explode('skills')\njobs_ex['skills'] = jobs_ex['skills'].str.strip()\n# TODO: median salary and count per skill\n# TODO: keep skills with count >= 10, take the top 8\n# TODO: horizontal bars, annotate the counts, save\n",
      hints: [
        "One groupby call with .agg(median='median', postings='count') gives both numbers.",
        "After filtering, sort by median and take the last 8 so barh draws the top bar at the top.",
        "ax.text(value, position, text) writes the count at the end of each bar."
      ],
      solution: "import os\nimport matplotlib.pyplot as plt\nimport pandas as pd\n\njobs = pd.read_csv('data/mri_job_postings.csv')\njobs['skills'] = jobs['job_skills'].str.split('|')\njobs_ex = jobs.explode('skills')\njobs_ex['skills'] = jobs_ex['skills'].str.strip()\n\npay = jobs_ex.groupby('skills')['salary_year_avg'].agg(\n    median='median', postings='count')\npay = pay[pay['postings'] >= 10]\ntop = pay.sort_values('median').tail(8)\n\nos.makedirs('output', exist_ok=True)\nfig, ax = plt.subplots(figsize=(10, 6))\nax.barh(top.index, top['median'], color='#0f766e')\nfor i, (skill, row) in enumerate(top.iterrows()):\n    ax.text(row['median'], i, '  ' + str(int(row['postings'])),\n            va='center')\nax.set_title('Median salary by skill, 10 or more postings')\nax.set_xlabel('Median yearly salary')\nplt.tight_layout()\nplt.savefig('output/pay_by_skill.png', dpi=150)\nplt.show()\nprint(top.sort_values('median', ascending=False))\n",
      explain: "A pay premium only counts if enough postings ask for the skill. The count next to each bar keeps a single high posting from setting the story."
    },
    {
      id: "w4p4",
      level: "solo",
      difficulty: "Easy",
      title: "Department share, pie or bar",
      prompt: "Draw a pie chart of exams per department and a horizontal bar chart of the same counts. Save both to output/. Add a comment that says which one you would present and why.",
      starter: "import matplotlib.pyplot as plt\nimport pandas as pd\n\nexams = pd.read_csv('data/mri_exams.csv')\ncounts = exams['department'].value_counts()\n# your code here\n",
      hints: [
        "Use one plt.subplots() call per figure. Show the first before you start the second.",
        "The label count is what decides pie or bar, not the colours."
      ],
      solution: "import os\nimport matplotlib.pyplot as plt\nimport pandas as pd\n\nexams = pd.read_csv('data/mri_exams.csv')\ncounts = exams['department'].value_counts()\n\nos.makedirs('output', exist_ok=True)\nfig, ax = plt.subplots(figsize=(6, 6))\nax.pie(counts.values, labels=counts.index,\n       autopct='%1.0f%%', startangle=90)\nax.set_title('Exams by department')\nplt.tight_layout()\nplt.savefig('output/dept_pie.png', dpi=150)\nplt.show()\n\nfig, ax = plt.subplots(figsize=(9, 4))\nax.barh(counts.index, counts.values, color='#0f766e')\nax.set_xlabel('Number of exams')\nax.set_title('Exams by department')\nplt.tight_layout()\nplt.savefig('output/dept_bar.png', dpi=150)\nplt.show()\n\n# Use the bar chart: four slices need a legend and the bar\n# lengths are easier to compare than slice angles.\n",
      explain: "A pie hides small differences between similar slices. When two sites are close in volume, a bar chart shows the gap and a pie does not."
    },
    {
      id: "w4p5",
      level: "solo",
      difficulty: "Medium",
      title: "Signal quality: SNR against ghosting",
      prompt: "Use data/mri_qa.csv. Plot uniformity_pct against snr, one point per QA record, with alpha. Add a trend line from polyfit. Label the scanner with the lowest SNR. Save to output/snr_uniformity.png and print the scanner with the lowest mean SNR.",
      starter: "import matplotlib.pyplot as plt\nimport numpy as np\nimport pandas as pd\n\nqa = pd.read_csv('data/mri_qa.csv')\n# your code here\n",
      hints: [
        "polyfit needs numbers. Drop missing rows in the two columns first.",
        "groupby('scanner_id')['snr'].mean() gives the scanner ranking.",
        "Use xytext to move the label away from the point."
      ],
      solution: "import os\nimport matplotlib.pyplot as plt\nimport numpy as np\nimport pandas as pd\n\nqa = pd.read_csv('data/mri_qa.csv')\nqa['snr'] = pd.to_numeric(qa['snr'], errors='coerce')\nplot = qa.dropna(subset=['uniformity_pct', 'snr'])\nx = plot['uniformity_pct']\ny = plot['snr']\n\nos.makedirs('output', exist_ok=True)\nfig, ax = plt.subplots(figsize=(9, 6))\nax.scatter(x, y, alpha=0.5, s=30, color='#0f766e')\nslope, intercept = np.polyfit(x, y, 1)\nxs = np.array([x.min(), x.max()])\nax.plot(xs, slope * xs + intercept, color='#dc2626')\nworst = plot.loc[y.idxmin()]\nax.annotate(worst['scanner_id'],\n            xy=(worst['uniformity_pct'], worst['snr']),\n            xytext=(worst['uniformity_pct'], worst['snr'] - 20),\n            arrowprops={'arrowstyle': '->'})\nax.set_title('SNR against uniformity across QA records')\nax.set_xlabel('Uniformity in percent')\nax.set_ylabel('Signal to noise ratio')\nplt.tight_layout()\nplt.savefig('output/snr_uniformity.png', dpi=150)\nplt.show()\nprint(qa.groupby('scanner_id')['snr'].mean().sort_values().head(1))\n",
      explain: "A scanner with low SNR and poor uniformity needs a service check before it costs you repeat scans. The plot puts both service numbers on one page."
    },
    {
      id: "w4p6",
      level: "solo",
      difficulty: "Hard",
      title: "Which site finishes faster?",
      prompt: "Use Seaborn to plot median scan_minutes by department, split by contrast_used, with no error bars. Sort the departments by median scan time. Save to output/seaborn_sites.png and print the median minutes per department.",
      starter: "import seaborn as sns\nimport matplotlib.pyplot as plt\nimport pandas as pd\n\nsns.set_theme(style='whitegrid')\nexams = pd.read_csv('data/mri_exams.csv')\n# your code here\n",
      hints: [
        "Set estimator='median' and errorbar=None in sns.barplot.",
        "Pass order= a list of departments sorted by median to control the bar order.",
        "Rotate the labels or they overlap."
      ],
      solution: "import os\nimport seaborn as sns\nimport matplotlib.pyplot as plt\nimport pandas as pd\n\nsns.set_theme(style='whitegrid')\nexams = pd.read_csv('data/mri_exams.csv')\nmedians = exams.groupby('department')['scan_minutes'].median()\norder = list(medians.sort_values().index)\n\nos.makedirs('output', exist_ok=True)\nfig, ax = plt.subplots(figsize=(10, 5))\nsns.barplot(data=exams, x='department', y='scan_minutes',\n            hue='contrast_used', estimator='median',\n            errorbar=None, order=order, ax=ax)\nax.set_title('Median scan minutes by department')\nax.set_ylabel('Median scan minutes')\nax.set_xlabel('')\nax.legend(title='Contrast used')\nplt.xticks(rotation=20)\nplt.tight_layout()\nplt.savefig('output/seaborn_sites.png', dpi=150)\nplt.show()\nprint(medians.sort_values())\n",
      explain: "Two sites with the same median can still differ inside a contrast day. The split bars show whether the difference sits in the protocol or in the site."
    }
  ],
  miniProject: {
    id: "w4proj",
    title: "Pay vs demand quadrant for MRI skills",
    walkthrough: false,
    brief: "Build the second chart of your portfolio project on your own. Take data/mri_job_postings.csv, split the skill strings, compute median salary and posting count per skill, keep skills with 10 or more postings and plot pay against demand. Mark the four quadrants with two grey median lines, label the high pay and high demand corner, and write the insight as one line under the figure. Save the figure to output/portfolio_quadrant.png and put the table in a CSV.",
    steps: [
      "Load the postings and keep only rows with a salary and a skill string.",
      "Split job_skills on the pipe, explode, then strip spaces.",
      "Group by skill and get the median salary and the count in one agg call.",
      "Keep skills with 10 or more postings so one posting cannot lead the chart.",
      "Join the posting count for all postings, including rows with no salary.",
      "Scatter postings on x and median salary on y, then draw both median lines.",
      "Label the skills in the high pay, high demand corner and write one insight sentence.",
      "Save the figure at 150 dpi and write the table to output/pay_demand.csv."
    ],
    deliverable: "One PNG figure, one CSV table and one written insight sentence that names a skill and an action.",
    starter: "import os\nimport matplotlib.pyplot as plt\nimport pandas as pd\n\njobs = pd.read_csv('data/mri_job_postings.csv')\n# TODO: split and explode job_skills\n# TODO: median salary and count per skill\n# TODO: keep skills with 10 or more postings\n# TODO: join the posting count\n# TODO: scatter with two median lines\n# TODO: label the best corner and write the insight\nos.makedirs('output', exist_ok=True)\n",
    solution: ""
  }
};
