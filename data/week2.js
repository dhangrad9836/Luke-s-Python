window.WEEK2 = {
  number: 2,
  title: "Functions, Libraries and Pandas",
  subtitle: "Turn scan math into reusable code and load your first real tables",
  goal: "You can wrap scan math in functions, use NumPy and Pandas, and clean an MRI exam table before you report on it.",
  hours: "25–30 h",
  outline: "Luke Ch 1 · Lessons 16–27",
  days: [
    {
      day: "Mon",
      title: "Functions you can trust",
      blocks: [
        "Lesson: Functions",
        "Lesson: Lambda and sorting",
        "Practice: 1 walkthrough problem",
        "Project time: 45 min"
      ]
    },
    {
      day: "Tue",
      title: "Modules, classes and NumPy",
      blocks: [
        "Lesson: Modules and libraries",
        "Lesson: Classes",
        "Lesson: NumPy arrays",
        "Practice: 1 walkthrough problem"
      ]
    },
    {
      day: "Wed",
      title: "Your first DataFrames",
      blocks: [
        "Lesson: Pandas intro",
        "Lesson: Pandas inspection",
        "Practice: 1 walkthrough, 1 solo problem",
        "Project time: 1 h"
      ]
    },
    {
      day: "Thu",
      title: "Cleaning the exam log",
      blocks: [
        "Lesson: Pandas cleaning",
        "Practice: 1 solo problem",
        "Project time: 1 h"
      ]
    },
    {
      day: "Fri",
      title: "Analysis and review",
      blocks: [
        "Lesson: Pandas analysis",
        "Practice: 1 solo problem",
        "Mini project: Scanner QA scorecard",
        "Review: Week 2 checkpoint list"
      ]
    }
  ],
  lessons: [
    {
      id: "w2l1",
      title: "Functions: bundles of work you reuse",
      outlineRef: "Ch 1 · 16_Functions",
      time: "50 min",
      objective: "You can write a function with parameters, a default value, a return value and a docstring.",
      mri: "Scan time math repeats every day. Put the math in one function and every protocol, poster and report uses the same numbers. One change fixes every place that calls it.",
      concepts: [
        {
          heading: "Define once, call many",
          body: "A function is a name for a block of work. The def line gives the name and the inputs. The return line gives the answer back to the caller.",
          code: "def minutes_per_sequence(scan_minutes, sequences):\n    return scan_minutes / sequences\n\nprint(minutes_per_sequence(45, 9))  # 5.0"
        },
        {
          heading: "Default values",
          body: "A default value makes an input optional. Use it when one value is normal for your department.",
          code: "def effective_dose(weight_kg, factor=0.1):\n    return round(weight_kg * factor, 2)\n\nprint(effective_dose(70))       # uses 0.1\nprint(effective_dose(70, 0.15))  # overrides it"
        },
        {
          heading: "Return more than one value",
          body: "A function can return a tuple. The caller unpacks it into named parts, so the result stays readable.",
          code: "def exam_summary(minutes, sequences):\n    per_seq = minutes / sequences\n    long_exam = minutes > 45\n    return per_seq, long_exam\n\nrate, is_long = exam_summary(60, 10)\nprint(rate, is_long)  # 6.0 True"
        },
        {
          heading: "Docstrings and type hints",
          body: "A docstring is the first line inside the function. Type hints show what goes in and what comes out. They help your editor and the next technologist.",
          code: "def exam_rate(scan_minutes: int, sequences: int) -> float:\n    \"\"\"Return minutes per sequence for one exam.\"\"\"\n    return scan_minutes / sequences"
        },
        {
          heading: "Keep functions small",
          body: "One function should do one job. A function that cleans, prints and saves is hard to test. Split it into small parts and call them in order.",
          code: "def clean_rate(value, sequences):\n    if sequences <= 0:\n        return 0\n    return round(value / sequences, 2)\n\nprint(clean_rate(60, 0))  # 0, no crash"
        }
      ],
      example: {
        title: "Add minutes per sequence to the exam log",
        body: "Load the exam table, then use one function to build a new column. The guard clause stops a divide by zero on cancelled exams.",
        code: "import pandas as pd\n\nexams = pd.read_csv('data/mri_exams.csv')\n\ndef exam_rate(minutes, sequences):\n    if sequences == 0:\n        return 0\n    return round(minutes / sequences, 2)\n\nexams['min_per_seq'] = [\n    exam_rate(m, s)\n    for m, s in zip(exams['scan_minutes'], exams['sequence_count'])\n]\n\nprint(exams[['exam_type', 'scan_minutes',\n             'sequence_count', 'min_per_seq']].head())"
      },
      tryIt: {
        prompt: "Write a function mean_scan(minutes_list) that returns the mean of a list of scan minutes. Return 0 for an empty list. Test it on first_scan = [40, 55, 30].",
        starter: "first_scan = [40, 55, 30]\n\n# TODO: define mean_scan with one parameter\n# TODO: return 0 when the list is empty\n# TODO: print the result",
        hints: [
          "Use len() to get the count.",
          "Check the empty case before you divide.",
          "round() keeps the output short."
        ],
        solution: "first_scan = [40, 55, 30]\n\ndef mean_scan(minutes_list):\n    if len(minutes_list) == 0:\n        return 0\n    return round(sum(minutes_list) / len(minutes_list), 1)\n\nprint(mean_scan(first_scan))  # 41.7\nprint(mean_scan([]))          # 0"
      },
      checkpoint: "You can write a function that returns minutes per sequence and handles a zero count without notes."
    },
    {
      id: "w2l2",
      title: "Lambda: short functions for sorting and filtering",
      outlineRef: "Ch 1 · 17_Lambda",
      time: "40 min",
      objective: "You can use a lambda inside sorted, filter and max to sort and filter MRI records by one field.",
      mri: "You often need the slowest exam type or the longest ten exams. A lambda tells the sort or filter which number to use, in one line.",
      concepts: [
        {
          heading: "A function with no name",
          body: "A lambda is a small function written on one line. It takes inputs before the colon and returns one expression after it.",
          code: "square = lambda n: n * n\nprint(square(4))  # 16\n\nrate = lambda minutes, seq: minutes / seq\nprint(rate(45, 9))  # 5.0"
        },
        {
          heading: "Sort records with a key",
          body: "sorted() takes key=. The key is a function that returns the value to sort on. Use a lambda so you do not need a second function.",
          code: "scans = [\n    {'scanner': 'MR-1', 'minutes': 52},\n    {'scanner': 'MR-2', 'minutes': 38},\n    {'scanner': 'MR-3', 'minutes': 61}\n]\n\nfast_first = sorted(scans, key=lambda row: row['minutes'])\nprint(fast_first[0]['scanner'])  # MR-2"
        },
        {
          heading: "Reverse sort and top N",
          body: "Set reverse=True for the largest first. Take a slice to keep only the top N records.",
          code: "slowest = sorted(scans, key=lambda r: r['minutes'],\n                reverse=True)\nfor row in slowest[:2]:\n    print(row['scanner'], row['minutes'])"
        },
        {
          heading: "Filter and max",
          body: "filter() keeps the items where the lambda is True. max() with a key finds the record with the highest value, not the highest value alone.",
          code: "long_exams = list(filter(lambda m: m > 45, [52, 38, 61]))\nprint(long_exams)  # [52, 61]\n\nbusiest = max(scans, key=lambda r: r['minutes'])\nprint(busiest['scanner'])  # MR-3"
        },
        {
          heading: "When to use a def instead",
          body: "Use a lambda for one short line. If the logic needs a loop, a guard clause or a docstring, write a normal def. Readable code beats short code.",
          code: "def label_rate(minutes, sequences):\n    if sequences == 0:\n        return 'no data'\n    rate = minutes / sequences\n    return 'slow' if rate > 8 else 'normal'"
      }
    ],
      example: {
        title: "Which body region runs longest?",
        body: "Group mean scan minutes by body region, then sort the result with a lambda. The key reads the minutes value from each row.",
        code: "import pandas as pd\n\nexams = pd.read_csv('data/mri_exams.csv')\n\nby_region = exams.groupby('body_region')['scan_minutes'].mean()\nrows = [\n    {'region': name, 'minutes': value}\n    for name, value in by_region.items()\n]\n\nranking = sorted(rows, key=lambda r: r['minutes'], reverse=True)\nfor row in ranking[:5]:\n    print(row['region'], round(row['minutes'], 1))"
      },
      tryIt: {
        prompt: "Start with scan_times = [52, 38, 61, 29, 74, 45]. Use filter and a lambda to keep exams longer than 45 minutes. Print the list, then print the longest exam with max and a lambda.",
        starter: "scan_times = [52, 38, 61, 29, 74, 45]\n\n# TODO: filter values above 45 with a lambda\n# TODO: print the new list\n# TODO: print the longest exam",
        hints: [
          "filter(lambda m: ..., scan_times) returns an iterator.",
          "Wrap it in list() to see the values.",
          "max() without a key is enough for plain numbers."
        ],
        solution: "scan_times = [52, 38, 61, 29, 74, 45]\n\nlong_exams = list(filter(lambda m: m > 45, scan_times))\nprint(long_exams)  # [52, 61, 74]\nprint(max(scan_times))  # 74"
      },
      checkpoint: "You can sort a list of exam records by scan minutes, largest first, with a one-line key."
    },
    {
      id: "w2l3",
      title: "Modules and libraries: stop writing the same code",
      outlineRef: "Ch 1 · 18_Modules + 20_Library",
      time: "45 min",
      objective: "You can import a standard module and a third-party library with an alias, and you can record the packages your project needs.",
      mri: "Dates, workdays and random samples come from the standard library. Table work comes from Pandas. Imports are how you take working code from other people.",
      concepts: [
        {
          heading: "Import a whole module",
          body: "import gives you the module name, and you use a dot to reach its tools. The standard library is already installed with Python.",
          code: "import math\nimport datetime\n\nprint(math.sqrt(16))  # 4.0\ntoday = datetime.date(2026, 12, 11)\nprint(today.strftime('%A'))  # Friday"
        },
        {
          heading: "Import one name",
          body: "from module import name brings one tool into your file. It keeps calls short, but two modules can collide, so use it with care.",
          code: "from datetime import date, timedelta\n\nstart = date(2026, 12, 1)\nprint(start + timedelta(days=7))  # 2026-12-08"
        },
        {
          heading: "Aliases for data libraries",
          body: "The data world uses two standard aliases. Almost every example and tutorial uses them, so follow the crowd.",
          code: "import pandas as pd\nimport numpy as np\n\nexams = pd.read_csv('data/mri_exams.csv')\nprint(np.mean(exams['scan_minutes']))"
        },
        {
          heading: "Workday math with datetime",
          body: "Convert text to real dates before you do date math. Then you can count weekdays, group by month and find gaps in the schedule.",
          code: "import pandas as pd\n\nexams = pd.read_csv('data/mri_exams.csv')\nexams['exam_date'] = pd.to_datetime(exams['exam_date'])\n\nexams['weekday'] = exams['exam_date'].dt.day_name()\nprint(exams['weekday'].value_counts())"
        },
        {
          heading: "Pin your packages",
          body: "A requirements file lists the packages a project needs. Another technologist can then build the same setup with one command.",
          code: "# requirements.txt\n# pandas==2.2.2\n# numpy==1.26.4\n\n# in the terminal:\n# pip install -r requirements.txt"
        }
      ],
      example: {
        title: "Count exams by weekday",
        body: "The scanner is busiest on some weekdays. Read the dates as dates, pull the weekday name with .dt, and count with value_counts.",
        code: "import pandas as pd\n\nexams = pd.read_csv('data/mri_exams.csv')\nexams['exam_date'] = pd.to_datetime(exams['exam_date'])\n\ncounts = exams['exam_date'].dt.day_name().value_counts()\nprint(counts)\n\nbusiest = counts.idxmax()\nprint('Busiest day:', busiest)"
      },
      tryIt: {
        prompt: "Use the random module with a fixed seed. Sample 5 scan minutes from the exam table and print them. Then print the mean of the sample rounded to one decimal. A fixed seed keeps your result repeatable.",
        starter: "import pandas as pd\nimport random\n\nexams = pd.read_csv('data/mri_exams.csv')\nminutes = exams['scan_minutes'].tolist()\n\n# TODO: set a seed of 42\n# TODO: sample 5 values with random.sample\n# TODO: print the sample and its mean",
        hints: [
          "random.seed(42) makes the sample repeatable.",
          "random.sample(minutes, 5) returns a list.",
          "Use sum() and len() for the mean."
        ],
        solution: "import pandas as pd\nimport random\n\nexams = pd.read_csv('data/mri_exams.csv')\nminutes = exams['scan_minutes'].tolist()\n\nrandom.seed(42)\nsample = random.sample(minutes, 5)\nprint(sample)\nprint(round(sum(sample) / len(sample), 1))"
      },
      checkpoint: "You can add a new column from a date with .dt and count values, with no documentation open."
    },
    {
      id: "w2l4",
      title: "Classes: an exam that knows its own math",
      outlineRef: "Ch 1 · 21_Classes",
      time: "50 min",
      objective: "You can write a class with __init__, two methods and a readable printout.",
      mri: "One exam has data and rules that belong together. A class keeps the numbers and the checks in one place. Use it when several functions share the same fields.",
      concepts: [
        {
          heading: "A blueprint for one thing",
          body: "A class is a blueprint. An object made from it holds its own data. Here one object holds one exam record.",
          code: "class Exam:\n    def __init__(self, exam_type, minutes, sequences):\n        self.exam_type = exam_type\n        self.minutes = minutes\n        self.sequences = sequences"
        },
        {
          heading: "Methods compute from the fields",
          body: "A method is a function inside the class. It takes self, so it can read the object data. Call it with a dot.",
          code: "class Exam:\n    def __init__(self, minutes, sequences):\n        self.minutes = minutes\n        self.sequences = sequences\n\n    def min_per_seq(self):\n        if self.sequences == 0:\n            return 0\n        return round(self.minutes / self.sequences, 2)"
        },
        {
          heading: "Make objects print well",
          body: "__repr__ returns the text you see in a list or a debugger. Good output saves time on the scanner console.",
          code: "class Exam:\n    def __init__(self, minutes, sequences):\n        self.minutes = minutes\n        self.sequences = sequences\n\n    def __repr__(self):\n        return f'Exam({self.minutes} min, {self.sequences} seq)'\n\nbrain = Exam(45, 9)\nprint(brain)  # Exam(45 min, 9 seq)"
        },
        {
          heading: "Build a list of objects",
          body: "A loop turns table rows into objects. Then you can call the same method on every exam and keep the answers.",
          code: "class Exam:\n    def __init__(self, minutes, sequences):\n        self.minutes = minutes\n        self.sequences = sequences\n\n    def label(self):\n        rate = self.minutes / max(self.sequences, 1)\n        return 'long' if rate > 7 else 'short'\n\nlabels = [Exam(45, 9).label(), Exam(80, 8).label()]\nprint(labels)  # ['short', 'long']"
        },
        {
          heading: "Do not use a class for everything",
          body: "If you only need one calculation, a function is simpler. A class pays off when the data and the checks travel together.",
          code: "# prefer this for one calculation\ndef exam_rate(minutes, sequences):\n    return round(minutes / max(sequences, 1), 2)\n\n# prefer a class for a scanner with QA history,\n# thresholds and a pass or fail rule"
        }
      ],
      example: {
        title: "A Scanner class with a pass mark",
        body: "A scanner object keeps its SNR values and a threshold. The method decides the pass or fail, so the rule lives in one place.",
        code: "class Scanner:\n    def __init__(self, scanner_id, snr_values, floor=100):\n        self.scanner_id = scanner_id\n        self.snr_values = snr_values\n        self.floor = floor\n\n    def mean_snr(self):\n        if len(self.snr_values) == 0:\n            return 0\n        return round(sum(self.snr_values) / len(self.snr_values), 1)\n\n    def status(self):\n        return 'PASS' if self.mean_snr() >= self.floor else 'FAIL'\n\n    def __repr__(self):\n        return f'{self.scanner_id}: {self.status()}'\n\nmr1 = Scanner('MR-1', [112, 118, 109])\nmr2 = Scanner('MR-2', [95, 88, 91])\nprint(mr1, mr2)  # MR-1: PASS MR-2: FAIL"
      },
      tryIt: {
        prompt: "Write a class Protocol with fields name and minutes. Add a method is_long() that returns True when minutes is more than 45. Create two protocols and print both.",
        starter: "class Protocol:\n    def __init__(self, name, minutes):\n        # TODO: store the two fields\n        pass\n\n    def is_long(self):\n        # TODO: return True above 45 minutes\n        pass\n\n# TODO: build two objects and print them",
        hints: [
          "Use self.name = name inside __init__.",
          "is_long returns a True or False expression.",
          "Add __repr__ so the print output is readable."
        ],
        solution: "class Protocol:\n    def __init__(self, name, minutes):\n        self.name = name\n        self.minutes = minutes\n\n    def is_long(self):\n        return self.minutes > 45\n\n    def __repr__(self):\n        return f'{self.name} ({self.minutes} min)'\n\nbrain = Protocol('MRI Brain w/o', 40)\nspine = Protocol('MRI L-Spine', 75)\nprint(brain, brain.is_long())   # False\nprint(spine, spine.is_long())   # True"
      },
      checkpoint: "You can build a class with __init__, one method that uses self, and a __repr__ that prints a clear line."
    },
    {
      id: "w2l5",
      title: "NumPy: fast math on columns of numbers",
      outlineRef: "Ch 1 · 22_NumPy",
      time: "55 min",
      objective: "You can turn a column into a NumPy array, run vector math on it, and use a boolean mask to count values.",
      mri: "QA logs and scan minutes are long lists of numbers. NumPy does the math on the whole list at once, with no loop, and gives you exact percentiles.",
      concepts: [
        {
          heading: "Arrays, not lists",
          body: "An array holds one type of number and supports math on the whole set. A list needs a loop for the same work.",
          code: "import numpy as np\n\nminutes = np.array([45, 60, 38, 52])\nprint(minutes * 2)  # [ 90 120  76 104]\nprint(minutes.mean())  # 48.75"
        },
        {
          heading: "Summary in one call",
          body: "Arrays have mean, median, std, min and max as methods. np.percentile gives the value under which a share of exams sit.",
          code: "import numpy as np\n\nsnr = np.array([112.0, 118.5, 109.2, 95.4, 121.0])\nprint(round(snr.mean(), 1))   # 111.2\nprint(round(snr.std(), 1))     # 8.9\nprint(np.percentile(snr, 90))  # 119.4"
        },
        {
          heading: "Boolean masks",
          body: "A comparison on an array returns True and False for every item. Use sum() to count the True answers and the mask to keep only those rows.",
          code: "import numpy as np\n\nsnr = np.array([112.0, 118.5, 109.2, 95.4, 121.0])\nlow = snr < 100\nprint(low.sum())     # 1\nprint(snr[low])      # [95.4]"
        },
        {
          heading: "Choose with np.where",
          body: "np.where works like an if-else for a whole column. It is useful to label each value as pass or fail.",
          code: "import numpy as np\n\ndowntime = np.array([0.0, 2.5, 0.0, 6.0])\nstate = np.where(downtime > 1, 'review', 'ok')\nprint(state)  # ['ok' 'review' 'ok' 'review']"
        },
        {
          heading: "From a table to an array",
          body: "Pandas columns convert to arrays with .to_numpy(). That keeps the table work in Pandas and the math in NumPy.",
          code: "import pandas as pd\nimport numpy as np\n\nqa = pd.read_csv('data/mri_qa.csv')\nsnr = qa['snr'].to_numpy()\nprint(type(snr))\nprint(np.percentile(snr, 50))"
        }
      ],
      example: {
        title: "Scan minute spread for the whole department",
        body: "Pull one column into an array and describe it. A high mean with a wide spread points to a mixed protocol list, not to a speed problem.",
        code: "import pandas as pd\nimport numpy as np\n\nexams = pd.read_csv('data/mri_exams.csv')\nminutes = exams['scan_minutes'].to_numpy()\n\nprint('exams:', minutes.size)\nprint('mean:', round(minutes.mean(), 1))\nprint('median:', round(np.median(minutes), 1))\nprint('std:', round(minutes.std(), 1))\nprint('p90:', round(np.percentile(minutes, 90), 1))\nprint('over 60 min:', (minutes > 60).sum())"
      },
      tryIt: {
        prompt: "Load data/mri_qa.csv. Turn snr into an array. Print the mean, the 25th percentile and the number of QA rows under 100 SNR.",
        starter: "import pandas as pd\nimport numpy as np\n\nqa = pd.read_csv('data/mri_qa.csv')\n\n# TODO: turn the snr column into an array\n# TODO: print the mean and the 25th percentile\n# TODO: count values below 100",
        hints: [
          ".to_numpy() gives you the array.",
          "np.percentile(array, 25) is the lower quartile.",
          "(array < 100).sum() counts the low readings."
        ],
        solution: "import pandas as pd\nimport numpy as np\n\nqa = pd.read_csv('data/mri_qa.csv')\nsnr = qa['snr'].to_numpy()\n\nprint('mean:', round(snr.mean(), 1))\nprint('p25:', round(np.percentile(snr, 25), 1))\nprint('under 100:', (snr < 100).sum())"
      },
      checkpoint: "You can take a column to an array and report mean, standard deviation, p90 and a count above a threshold."
    },
    {
      id: "w2l6",
      title: "Pandas intro: a table with names for rows and columns",
      outlineRef: "Ch 1 · 23_Pandas_Intro",
      time: "55 min",
      objective: "You can load a CSV into a DataFrame, select columns, make a new column and save the table back to disk.",
      mri: "The exam log leaves the scanner as a table. Pandas gives that table a name for every column, so you filter and total with one line instead of a loop.",
      concepts: [
        {
          heading: "Read a CSV",
          body: "read_csv returns a DataFrame. The first row of the file becomes the column names. Check the shape before you trust the table.",
          code: "import pandas as pd\n\nexams = pd.read_csv('data/mri_exams.csv')\nprint(exams.shape)   # (rows, columns)\nprint(exams.columns.tolist())"
        },
        {
          heading: "Series and DataFrame",
          body: "A DataFrame is the whole table. One column is a Series. A Series has an index and one data type.",
          code: "import pandas as pd\n\nexams = pd.read_csv('data/mri_exams.csv')\nminutes = exams['scan_minutes']\nprint(type(minutes))       # Series\nprint(minutes.head(3))"
        },
        {
          heading: "Pick the columns you need",
          body: "Pass a list of names to keep a smaller table. Fewer columns make the next steps easier to read.",
          code: "import pandas as pd\n\nexams = pd.read_csv('data/mri_exams.csv')\nsmall = exams[['exam_id', 'body_region', 'scan_minutes']]\nprint(small.head())"
        },
        {
          heading: "Make a new column",
          body: "Assign to a new name and Pandas fills every row. The math runs on the whole column at once.",
          code: "import pandas as pd\n\nexams = pd.read_csv('data/mri_exams.csv')\nexams['minutes_per_seq'] = (\n    exams['scan_minutes'] / exams['sequence_count']\n).round(2)\nprint(exams[['exam_type', 'minutes_per_seq']].head())"
        },
        {
          heading: "Save the result",
          body: "to_csv writes the table for the next person. Set index=False so the row numbers do not become a column.",
          code: "import pandas as pd\n\nexams = pd.read_csv('data/mri_exams.csv')\nclean = exams[exams['status'] == 'Completed']\nclean.to_csv('data/exams_completed.csv', index=False)\nprint(len(clean))"
        }
      ],
      example: {
        title: "Build a small exam report",
        body: "Keep four columns, add one rate column and save the file. This is the shape of every report you build this month.",
        code: "import pandas as pd\n\nexams = pd.read_csv('data/mri_exams.csv')\n\nreport = exams[['exam_id', 'body_region', 'scan_minutes',\n                'sequence_count']].copy()\nreport['min_per_seq'] = (\n    report['scan_minutes'] / report['sequence_count']\n).round(2)\n\nprint(report.head())\nreport.to_csv('data/exam_report.csv', index=False)\nprint('rows saved:', len(report))"
      },
      tryIt: {
        prompt: "Load data/mri_job_postings.csv. Keep job_title, job_state and salary_year_avg. Print the shape of the small table and the first 3 rows.",
        starter: "import pandas as pd\n\njobs = pd.read_csv('data/mri_job_postings.csv')\n\n# TODO: select three columns\n# TODO: print the shape\n# TODO: print the first 3 rows",
        hints: [
          "Use a list of column names inside double brackets.",
          "shape gives (rows, columns).",
          "head(3) shows three rows."
        ],
        solution: "import pandas as pd\n\njobs = pd.read_csv('data/mri_job_postings.csv')\n\nsmall = jobs[['job_title', 'job_state', 'salary_year_avg']]\nprint(small.shape)\nprint(small.head(3))"
      },
      checkpoint: "You can load a CSV, select three columns and add a calculated column without notes."
    },
    {
      id: "w2l7",
      title: "Inspection: look before you clean",
      outlineRef: "Ch 1 · 24_Pandas_Inspection",
      time: "55 min",
      objective: "You can describe a table with info, describe, isnull, nunique and duplicated before you change one value.",
      mri: "A missing patient score or a duplicate exam ID changes your report. Inspection finds these problems in one minute, before the numbers reach a slide.",
      concepts: [
        {
          heading: "Structure and types",
          body: "info() shows the row count, the column names, the data types and the non-null count. Dates and numbers stored as text are the usual traps.",
          code: "import pandas as pd\n\nexams = pd.read_csv('data/mri_exams.csv')\nexams.info()"
        },
        {
          heading: "Numbers at a glance",
          body: "describe() gives count, mean, standard deviation and quartiles for numeric columns. A max far above the rest is a clue to an outlier.",
          code: "import pandas as pd\n\nexams = pd.read_csv('data/mri_exams.csv')\nprint(exams[['scan_minutes', 'sequence_count']].describe())"
        },
        {
          heading: "Find the holes",
          body: "isnull() marks missing cells. Sum the marks per column to see how many values are absent before you pick a fix.",
          code: "import pandas as pd\n\nexams = pd.read_csv('data/mri_exams.csv')\nmissing = exams.isnull().sum()\nprint(missing[missing > 0])"
        },
        {
          heading: "Categories and duplicates",
          body: "value_counts shows the spread of a text column. duplicated finds repeated rows, and duplicated on an ID column finds repeat keys.",
          code: "import pandas as pd\n\nexams = pd.read_csv('data/mri_exams.csv')\nprint(exams['body_region'].value_counts())\nprint('repeat ids:', exams['exam_id'].duplicated().sum())"
        },
        {
          heading: "Write your findings down",
          body: "A short note of row count, missing cells and duplicates keeps your analysis honest. Put it at the top of the notebook.",
          code: "import pandas as pd\n\nexams = pd.read_csv('data/mri_exams.csv')\nprint('rows:', len(exams))\nprint('missing score:', exams['patient_score'].isnull().sum())\nprint('duplicate ids:', exams['exam_id'].duplicated().sum())"
        }
      ],
      example: {
        title: "First look at the exam log",
        body: "Six lines of inspection give you the size, the types, the missing cells and the busiest body region.",
        code: "import pandas as pd\n\nexams = pd.read_csv('data/mri_exams.csv')\n\nprint(exams.shape)\nprint(exams.dtypes)\nprint(exams.isnull().sum())\nprint(exams['department'].value_counts())\nprint(exams['status'].value_counts())\nprint(exams['exam_id'].duplicated().sum())"
      },
      tryIt: {
        prompt: "Load data/mri_job_postings.csv. Print how many salary values are missing, the five most common job_states, and the number of duplicate job_id values.",
        starter: "import pandas as pd\n\njobs = pd.read_csv('data/mri_job_postings.csv')\n\n# TODO: missing salaries\n# TODO: top five states\n# TODO: duplicate job ids",
        hints: [
          "isnull().sum() on one column gives a count.",
          "value_counts().head(5) gives the top five.",
          "duplicated().sum() counts the repeats."
        ],
        solution: "import pandas as pd\n\njobs = pd.read_csv('data/mri_job_postings.csv')\n\nprint('missing salary:', jobs['salary_year_avg'].isnull().sum())\nprint(jobs['job_state'].value_counts().head(5))\nprint('duplicate ids:', jobs['job_id'].duplicated().sum())"
      },
      checkpoint: "You can report row count, missing cells and duplicate IDs for a new table in under two minutes."
    },
    {
      id: "w2l8",
      title: "Cleaning: fix the table before you count",
      outlineRef: "Ch 1 · 25_Pandas_Cleaning",
      time: "60 min",
      objective: "You can fix text case, parse dates, fill or drop missing values, remove duplicates and filter impossible values.",
      mri: "Scan logs come from several systems. One writes main campus, another writes Main Campus. Without cleaning, one department appears as two rows in your report.",
      concepts: [
        {
          heading: "Fix text columns",
          body: "str.strip removes extra spaces. str.title or str.lower makes the spelling match. Do this before any groupby.",
          code: "import pandas as pd\n\nexams = pd.read_csv('data/mri_exams.csv')\nexams['department'] = exams['department'].str.strip()\nexams['department'] = exams['department'].str.title()\nprint(exams['department'].value_counts())"
        },
        {
          heading: "Parse the dates",
          body: "Text dates cannot sort or group by month. to_datetime converts the column, and errors='coerce' turns bad text into a missing value.",
          code: "import pandas as pd\n\nexams = pd.read_csv('data/mri_exams.csv')\nexams['exam_date'] = pd.to_datetime(\n    exams['exam_date'], errors='coerce')\nprint(exams['exam_date'].dtype)\nprint(exams['exam_date'].isnull().sum())"
        },
        {
          heading: "Fill or drop missing values",
          body: "Fill a missing score with the median when the value still matters. Drop a row only when the key field is missing and you cannot recover it.",
          code: "import pandas as pd\n\nexams = pd.read_csv('data/mri_exams.csv')\nmedian_score = exams['patient_score'].median()\nexams['patient_score'] = exams['patient_score'].fillna(median_score)\nexams = exams.dropna(subset=['exam_date'])\nprint(exams['patient_score'].isnull().sum())"
        },
        {
          heading: "Remove duplicates",
          body: "Drop duplicate rows first. Then check the ID column and keep the first record for each exam.",
          code: "import pandas as pd\n\nexams = pd.read_csv('data/mri_exams.csv')\nbefore = len(exams)\nexams = exams.drop_duplicates()\nexams = exams.drop_duplicates(subset=['exam_id'], keep='first')\nprint('removed:', before - len(exams))"
        },
        {
          heading: "Filter impossible values",
          body: "A scan of 0 minutes or a patient score of 9 is a data error, not a record. Keep only the rows inside the real range and say so in your notes.",
          code: "import pandas as pd\n\nexams = pd.read_csv('data/mri_exams.csv')\nexams = exams[exams['scan_minutes'].between(5, 120)]\nexams = exams[exams['patient_score'].between(1, 5)]\nprint(len(exams))"
        }
      ],
      example: {
        title: "A cleaning pipeline in six lines",
        body: "Each line fixes one problem. Run the pipeline once, save the clean file and reuse it in every later lesson.",
        code: "import pandas as pd\n\nexams = pd.read_csv('data/mri_exams.csv')\n\nexams['department'] = exams['department'].str.strip().str.title()\nexams['exam_date'] = pd.to_datetime(exams['exam_date'],\n                                    errors='coerce')\nexams = exams.dropna(subset=['exam_date', 'scan_minutes'])\nexams = exams.drop_duplicates(subset=['exam_id'])\nexams['patient_score'] = exams['patient_score'].fillna(\n    exams['patient_score'].median())\nexams = exams[exams['scan_minutes'].between(5, 120)]\n\nprint(len(exams))\nexams.to_csv('data/exams_clean.csv', index=False)"
      },
      tryIt: {
        prompt: "Clean data/mri_qa.csv. Parse qa_month as a date, fill missing downtime_hours with 0, drop duplicate rows and save the result to data/qa_clean.csv. Print the row count before and after.",
        starter: "import pandas as pd\n\nqa = pd.read_csv('data/mri_qa.csv')\nprint('before:', len(qa))\n\n# TODO: parse qa_month\n# TODO: fill missing downtime with 0\n# TODO: drop duplicate rows and save the file\n# TODO: print the new row count",
        hints: [
          "Use pd.to_datetime on qa_month.",
          "fillna(0) is enough for a missing duration.",
          "index=False keeps the row numbers out of the file."
        ],
        solution: "import pandas as pd\n\nqa = pd.read_csv('data/mri_qa.csv')\nprint('before:', len(qa))\n\nqa['qa_month'] = pd.to_datetime(qa['qa_month'], errors='coerce')\nqa['downtime_hours'] = qa['downtime_hours'].fillna(0)\nqa = qa.drop_duplicates()\nprint('after:', len(qa))\n\nqa.to_csv('data/qa_clean.csv', index=False)"
      },
      checkpoint: "You can clean a table with text case, a date, a filled median and one duplicate rule, and explain each step."
    },
    {
      id: "w2l9",
      title: "Analysis: group, total, sort, report",
      outlineRef: "Ch 1 · 26_Pandas_Analysis · 19_Exercise_Python_Library · 27_Exercise_Pandas_Basics",
      time: "65 min",
      objective: "You can group by a category, total and average several columns, sort the result and write a short finding.",
      mri: "This is the step that turns a clean table into a sentence for the lead technologist. Group by department, add count and mean, sort, then say what you see.",
      concepts: [
        {
          heading: "Group and average",
          body: "groupby splits the table into groups. Then a column with mean gives one number per group. The output is a Series with the group names as the index.",
          code: "import pandas as pd\n\nexams = pd.read_csv('data/mri_exams.csv')\nprint(exams.groupby('body_region')['scan_minutes'].mean().round(1))"
        },
        {
          heading: "Several numbers at once",
          body: "agg takes a list of functions. Add as_index=False to keep the group name as a normal column instead of the index.",
          code: "import pandas as pd\n\nexams = pd.read_csv('data/mri_exams.csv')\nsummary = exams.groupby('department', as_index=False).agg(\n    exams_count=('exam_id', 'count'),\n    mean_minutes=('scan_minutes', 'mean'),\n    mean_score=('patient_score', 'mean')\n)\nprint(summary)"
        },
        {
          heading: "Sort and rank",
          body: "sort_values puts the biggest value first. nlargest is a short way to take the top five rows.",
          code: "import pandas as pd\n\nexams = pd.read_csv('data/mri_exams.csv')\ncounts = exams['body_region'].value_counts()\nprint(counts.sort_values(ascending=False).head())\nprint(exams.nlargest(3, 'scan_minutes')[['exam_id', 'scan_minutes']])"
        },
        {
          heading: "Counts and shares",
          body: "A count answers how many. A share answers how often. Divide by the total for a share, then round for the report.",
          code: "import pandas as pd\n\nexams = pd.read_csv('data/mri_exams.csv')\nexams['percent'] = (\n    exams['scan_minutes'] / exams['scan_minutes'].sum() * 100\n).round(2)\nprint(exams.groupby('body_region')['percent'].sum().round(1))"
        },
        {
          heading: "Write the finding",
          body: "A report is one line of numbers and one line of meaning. Name the table, the filter and the window so the number can be checked.",
          code: "# Example finding\n# Brain exams average 42.1 minutes against a 35.0 minute\n# department mean, based on 132 completed exams in 2026.\n\nprint('Brain mean:', exams[exams['body_region'] == 'Brain']\n      ['scan_minutes'].mean().round(1))"
        }
      ],
      example: {
        title: "Department scorecard",
        body: "One groupby builds the table you show on Friday. Count, mean minutes, mean score and the sort order are all in this block.",
        code: "import pandas as pd\n\nexams = pd.read_csv('data/exams_clean.csv')\n\nscorecard = exams.groupby('department', as_index=False).agg(\n    exams=('exam_id', 'count'),\n    mean_minutes=('scan_minutes', 'mean'),\n    mean_score=('patient_score', 'mean')\n)\n\nscorecard['mean_minutes'] = scorecard['mean_minutes'].round(1)\nscorecard['mean_score'] = scorecard['mean_score'].round(2)\nscorecard = scorecard.sort_values('exams', ascending=False)\n\nprint(scorecard)\nprint('Total exams:', scorecard['exams'].sum())"
      },
      tryIt: {
        prompt: "Using data/exams_clean.csv, show the mean patient_score by tech_level. Round to two decimals, sort the highest score first and print one sentence with the top level.",
        starter: "import pandas as pd\n\nexams = pd.read_csv('data/exams_clean.csv')\n\n# TODO: group by tech_level and average patient_score\n# TODO: round and sort\n# TODO: print a sentence about the top row",
        hints: [
          "groupby('tech_level')['patient_score'].mean() is enough.",
          ".round(2) then .sort_values(ascending=False).",
          "The top row is scores.index[0] after the sort."
        ],
        solution: "import pandas as pd\n\nexams = pd.read_csv('data/exams_clean.csv')\n\nscores = exams.groupby('tech_level')['patient_score'].mean().round(2)\nscores = scores.sort_values(ascending=False)\nprint(scores)\nprint('Top level:', scores.index[0], 'with', scores.iloc[0])"
      },
      checkpoint: "You can go from a raw CSV to a sorted summary table and one written finding, without help."
    }
  ],
  practice: [
    {
      id: "w2p1",
      level: "walkthrough",
      difficulty: "Easy",
      title: "Total scan minutes per scanner",
      prompt: "Write a function total_minutes(rows) that takes a list of dicts with scanner_id and minutes. Return a dict of total minutes per scanner. Test it on the three sample rows.",
      starter: "rows = [\n    {'scanner_id': 'MR-1', 'minutes': 45},\n    {'scanner_id': 'MR-2', 'minutes': 60},\n    {'scanner_id': 'MR-1', 'minutes': 30}\n]\n\n# TODO: define total_minutes(rows)\n# TODO: loop, add to a dict with .get\n# TODO: print the result",
      hints: [
        "Start with an empty dict: totals = {}.",
        "totals.get(key, 0) gives 0 for a new scanner.",
        "Return the dict and print it once."
      ],
      solution: "rows = [\n    {'scanner_id': 'MR-1', 'minutes': 45},\n    {'scanner_id': 'MR-2', 'minutes': 60},\n    {'scanner_id': 'MR-1', 'minutes': 30}\n]\n\ndef total_minutes(rows):\n    totals = {}\n    for row in rows:\n        key = row['scanner_id']\n        totals[key] = totals.get(key, 0) + row['minutes']\n    return totals\n\nprint(total_minutes(rows))  # {'MR-1': 75, 'MR-2': 60}",
      explain: "Scanner load is a total, not an average. A function that totals by key gives the same answer as the scheduler and can be reused for every month."
    },
    {
      id: "w2p2",
      level: "walkthrough",
      difficulty: "Medium",
      title: "Rank exam types by mean minutes",
      prompt: "Load data/mri_exams.csv. Group mean scan_minutes by exam_type in Pandas, turn the result into a list of dicts, then sort it with a lambda, longest first. Print the top five with one decimal.",
      starter: "import pandas as pd\n\nexams = pd.read_csv('data/mri_exams.csv')\n\n# TODO: groupby exam_type and mean scan_minutes\n# TODO: build a list of dicts\n# TODO: sort with a lambda, reverse=True\n# TODO: print the top five",
      hints: [
        "The groupby result has .items() for name and value pairs.",
        "key=lambda row: row['minutes'] tells the sort which field to use.",
        "Round inside the loop or with round(value, 1)."
      ],
      solution: "import pandas as pd\n\nexams = pd.read_csv('data/mri_exams.csv')\n\nmeans = exams.groupby('exam_type')['scan_minutes'].mean()\nrows = [{'exam': name, 'minutes': value}\n        for name, value in means.items()]\n\nranking = sorted(rows, key=lambda r: r['minutes'], reverse=True)\nfor row in ranking[:5]:\n    print(row['exam'], round(row['minutes'], 1))",
      explain: "The top of this list is where a protocol review pays off. If the longest exam type is also common, the schedule feels late all day."
    },
    {
      id: "w2p3",
      level: "walkthrough",
      difficulty: "Hard",
      title: "Clean then summarise the exam log",
      prompt: "Build a clean exam table and report it. Fix department case, parse exam_date, drop duplicate exam_id values, fill missing patient_score with the median, keep scan_minutes between 5 and 120, then print exams, mean minutes and mean score by body_region, sorted by count.",
      starter: "import pandas as pd\n\nexams = pd.read_csv('data/mri_exams.csv')\n\n# TODO: fix department case\n# TODO: parse exam_date\n# TODO: drop duplicate exam_id\n# TODO: fill patient_score with the median\n# TODO: keep scans between 5 and 120 minutes\n# TODO: groupby body_region with three aggregates\n# TODO: sort by exams and print",
      hints: [
        "Chain .str.strip().str.title() for the department.",
        "dropna(subset=['exam_date']) removes unreadable dates.",
        "Use named aggregation: exams=('exam_id', 'count')."
      ],
      solution: "import pandas as pd\n\nexams = pd.read_csv('data/mri_exams.csv')\n\nexams['department'] = exams['department'].str.strip().str.title()\nexams['exam_date'] = pd.to_datetime(exams['exam_date'],\n                                    errors='coerce')\nexams = exams.dropna(subset=['exam_date'])\nexams = exams.drop_duplicates(subset=['exam_id'])\nexams['patient_score'] = exams['patient_score'].fillna(\n    exams['patient_score'].median())\nexams = exams[exams['scan_minutes'].between(5, 120)]\n\nsummary = exams.groupby('body_region', as_index=False).agg(\n    exams=('exam_id', 'count'),\n    mean_minutes=('scan_minutes', 'mean'),\n    mean_score=('patient_score', 'mean')\n)\nsummary['mean_minutes'] = summary['mean_minutes'].round(1)\nsummary['mean_score'] = summary['mean_score'].round(2)\nsummary = summary.sort_values('exams', ascending=False)\n\nprint(summary)\nprint('rows used:', len(exams))",
      explain: "Every number here depends on the cleaning above it. Report the row count so the reader knows how much data was dropped and why."
    },
    {
      id: "w2p4",
      level: "solo",
      difficulty: "Easy",
      title: "QA percentiles for one scanner",
      prompt: "Load data/mri_qa.csv. Filter scanner_id 'MR-1', turn snr into a NumPy array and print the mean, the median, p10 and the count of readings under 100.",
      starter: "import pandas as pd\nimport numpy as np\n\nqa = pd.read_csv('data/mri_qa.csv')\n\n# TODO: filter one scanner\n# TODO: array math and percentile\n# TODO: count low readings",
      hints: [
        "Filter with qa[qa['scanner_id'] == 'MR-1'].",
        "np.median works on the array directly.",
        "p10 is the 10th percentile, the low end of the QA range."
      ],
      solution: "import pandas as pd\nimport numpy as np\n\nqa = pd.read_csv('data/mri_qa.csv')\nmr1 = qa[qa['scanner_id'] == 'MR-1']\nsnr = mr1['snr'].to_numpy()\n\nprint('rows:', snr.size)\nprint('mean:', round(snr.mean(), 1))\nprint('median:', round(np.median(snr), 1))\nprint('p10:', round(np.percentile(snr, 10), 1))\nprint('under 100:', (snr < 100).sum())",
      explain: "A low p10 means some scans start close to the noise floor. That is a physics and coil check, not a scheduling problem."
    },
    {
      id: "w2p5",
      level: "solo",
      difficulty: "Medium",
      title: "A Protocol class with a time budget",
      prompt: "Write class Protocol with fields name, minutes and max_minutes (default 45). Add over_budget() that returns True when minutes is more than max_minutes, and a __repr__ that shows name and minutes. Build three protocols from a list of dicts and print each one with its budget result.",
      starter: "rows = [\n    {'name': 'MRI Brain w/o', 'minutes': 40},\n    {'name': 'MRI L-Spine', 'minutes': 75},\n    {'name': 'MRI Knee', 'minutes': 30}\n]\n\n# TODO: class Protocol\n# TODO: over_budget method\n# TODO: __repr__\n# TODO: loop the rows and print",
      hints: [
        "Set self.max_minutes = max_minutes in __init__.",
        "Return the comparison, do not print inside the method.",
        "Use **row in the call to pass the dict fields as keywords."
      ],
      solution: "rows = [\n    {'name': 'MRI Brain w/o', 'minutes': 40},\n    {'name': 'MRI L-Spine', 'minutes': 75},\n    {'name': 'MRI Knee', 'minutes': 30}\n]\n\nclass Protocol:\n    def __init__(self, name, minutes, max_minutes=45):\n        self.name = name\n        self.minutes = minutes\n        self.max_minutes = max_minutes\n\n    def over_budget(self):\n        return self.minutes > self.max_minutes\n\n    def __repr__(self):\n        return f'{self.name}: {self.minutes} min'\n\nfor row in rows:\n    protocol = Protocol(**row)\n    print(protocol, 'over budget:', protocol.over_budget())",
      explain: "A protocol with a budget makes long scans visible. The class keeps the rule with the data, so the scheduler and the report agree."
    },
    {
      id: "w2p6",
      level: "solo",
      difficulty: "Hard",
      title: "Contrast use by department",
      prompt: "Load data/mri_exams.csv. Report how many exams used contrast by department, and the share of contrast exams in each department as a percent with one decimal. Clean the department text first, drop duplicate exam IDs and keep only Completed exams. Print the table sorted by share, highest first.",
      starter: "import pandas as pd\n\nexams = pd.read_csv('data/mri_exams.csv')\n\n# TODO: clean department text\n# TODO: keep Completed rows and unique exam ids\n# TODO: count contrast exams per department\n# TODO: total exams per department\n# TODO: share in percent, sorted\n",
      hints: [
        "contrast_used holds True and False values.",
        "Sum a True/False column to count the True rows.",
        "Use groupby twice, then divide the two Series."
      ],
      solution: "import pandas as pd\n\nexams = pd.read_csv('data/mri_exams.csv')\nexams['department'] = exams['department'].str.strip().str.title()\nexams = exams[exams['status'] == 'Completed']\nexams = exams.drop_duplicates(subset=['exam_id'])\n\ndone = exams.groupby('department').size()\nwith_contrast = exams.groupby('department')['contrast_used'].sum()\n\nreport = pd.DataFrame({\n    'exams': done,\n    'contrast_exams': with_contrast\n})\nreport['contrast_pct'] = (\n    report['contrast_exams'] / report['exams'] * 100\n).round(1)\nreport = report.sort_values('contrast_pct', ascending=False)\nprint(report)",
      explain: "A high contrast share means more IV starts, more screening questions and more post-scan observation time. The number is a staffing signal, not only a clinical one."
    }
  ],
  miniProject: {
    id: "w2proj",
    title: "Scanner QA scorecard",
    walkthrough: true,
    brief: "Build a scorecard for every scanner from data/mri_qa.csv. Show the mean SNR, the worst uniformity, the total downtime and a PASS or FAIL mark against a 100 SNR floor. Save the table to data/qa_scorecard.csv and print a clean console report.",
    steps: [
      "Load data/mri_qa.csv and print the shape and the data types.",
      "Parse qa_month as a date and fill missing downtime_hours with 0.",
      "Drop duplicate rows and keep only snr values that are not missing.",
      "Group by scanner_id and build four aggregates: mean_snr, min_uniformity, total_downtime and qa_months.",
      "Round the aggregates and add a status column with PASS when mean_snr is 100 or more.",
      "Sort by mean_snr, print the table and save it with index=False.",
      "Write one sentence that names the scanner that needs a service call."
    ],
    deliverable: "A script that prints a scorecard with one row per scanner and saves data/qa_scorecard.csv. Each row has mean_snr, min_uniformity, total_downtime, qa_months and status.",
    starter: "import pandas as pd\n\nqa = pd.read_csv('data/mri_qa.csv')\n\n# 1. inspect\nprint(qa.shape)\nprint(qa.dtypes)\n\n# 2. clean the date and fill downtime\n\n# 3. remove duplicate rows\n\n# 4. group by scanner_id with four aggregates\n\n# 5. round and add a status column\n\n# 6. sort, print, save\n\n# 7. one sentence on the scanner to review",
    solution: "import pandas as pd\n\nqa = pd.read_csv('data/mri_qa.csv')\nprint('shape:', qa.shape)\n\nqa['qa_month'] = pd.to_datetime(qa['qa_month'], errors='coerce')\nqa['downtime_hours'] = qa['downtime_hours'].fillna(0)\nqa = qa.drop_duplicates()\nqa = qa.dropna(subset=['snr'])\n\nscorecard = qa.groupby('scanner_id', as_index=False).agg(\n    mean_snr=('snr', 'mean'),\n    min_uniformity=('uniformity_pct', 'min'),\n    total_downtime=('downtime_hours', 'sum'),\n    qa_months=('qa_month', 'count')\n)\n\nscorecard['mean_snr'] = scorecard['mean_snr'].round(1)\nscorecard['min_uniformity'] = scorecard['min_uniformity'].round(1)\nscorecard['total_downtime'] = scorecard['total_downtime'].round(1)\nscorecard['status'] = [\n    'PASS' if value >= 100 else 'FAIL'\n    for value in scorecard['mean_snr']\n]\n\nscorecard = scorecard.sort_values('mean_snr', ascending=False)\nprint(scorecard.to_string(index=False))\nscorecard.to_csv('data/qa_scorecard.csv', index=False)\n\nlowest = scorecard.iloc[-1]\nprint('Review', lowest['scanner_id'], 'at', lowest['mean_snr'], 'mean SNR')"
  }
};
