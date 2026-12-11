/* Week 1 - Python foundations, written for MRI technologists. */

window.WEEK1 = {
  number: 1,
  title: "Python Foundations on MRI Data",
  subtitle: "Write your first scripts and think in values, lists and loops",
  goal: "You can write a small Python script from a blank file: store values, test conditions, loop over a list and print a clean report.",
  hours: "25–30 h",
  outline: "Luke Ch 1 · Lessons 1–15",
  days: [
    {
      day: "Mon",
      title: "Open the tools",
      blocks: [
        "Lesson: Getting started in VS Code",
        "Lesson: Variables",
        "Practice: 1 walkthrough problem",
        "Setup: Anaconda, VS Code extensions, data folder"
      ]
    },
    {
      day: "Tue",
      title: "Values and text",
      blocks: [
        "Lesson: Data types",
        "Lesson: Strings and formatting",
        "Practice: 1 walkthrough problem",
        "Drill: clean 10 department names by hand"
      ]
    },
    {
      day: "Wed",
      title: "Decisions",
      blocks: [
        "Lesson: Operators",
        "Lesson: Conditional statements",
        "Practice: 1 walkthrough problem",
        "Project time: 45 min"
      ]
    },
    {
      day: "Thu",
      title: "Collections",
      blocks: [
        "Lesson: Lists",
        "Lesson: Dictionaries, sets and tuples",
        "Practice: 1 solo problem",
        "Project time: 45 min"
      ]
    },
    {
      day: "Fri",
      title: "Loops and review",
      blocks: [
        "Lesson: Loops",
        "Lesson: List comprehensions",
        "Practice: 2 solo problems",
        "Mini project: Daily slot plan",
        "Review: Week 1 checkpoint list"
      ]
    }
  ],
  lessons: [
    {
      id: "w1l1",
      title: "Getting started: VS Code, a script and your first error",
      outlineRef: "Ch 1 · 01_Getting_Started + 02.1_Python_Terms",
      time: "50 min",
      objective: "You can open the project folder in VS Code, run a .py file from the terminal, and read the last line of an error message.",
      mri: "Every analysis in this bootcamp starts the same way: a folder open in VS Code, one script, one run. Learn the loop now and you never fight the tools later.",
      concepts: [
        {
          heading: "A script is a plain text file",
          body: "Python reads a file from top to bottom. Save the file with the .py ending, then run it. Nothing runs until you press Run.",
          code: `print('MRI Data Lab')
print('Week 1, day 1')`
        },
        {
          heading: "Comments and clear names",
          body: "A hash mark starts a comment. Python skips it. Use names in snake_case: body_region, not BodyRegion. Good names remove the need for comments.",
          code: `# Scan minutes for one brain protocol
scan_minutes = 42
print(scan_minutes)`
        },
        {
          heading: "Run from the project root",
          body: "The folder that holds data/ is the project root. Run your file from there so the relative path data/mri_exams.csv works.",
          code: `# In the VS Code terminal, from the project root:
# python week1/hello.py`
        },
        {
          heading: "Read the error from the bottom",
          body: "Python prints a traceback. Read the last line first: it names the error. Then look at the line number above it.",
          code: `minutes = [40, 55, 38]
print(minutes[3])

# IndexError: list index out of range
# The list has 3 items: positions 0, 1 and 2.`
        },
        {
          heading: "Notebook or script",
          body: "Use a .ipynb notebook to explore and keep figures inline. Use a .py script when you want a repeatable result. Both run the same Python.",
          code: `# In VS Code: Ctrl+Shift+P, then
# "Jupyter: Create New Blank Notebook"`
        }
      ],
      example: {
        title: "Read the exam log without Pandas",
        body: "The standard library can read the CSV. This shows what a table really is: a list of rows, each row a dictionary of text values.",
        code: `import csv

with open('data/mri_exams.csv', newline='') as f:
    rows = list(csv.DictReader(f))

print('rows:', len(rows))
first = rows[0]
print(first['exam_id'], first['body_region'], first['scan_minutes'])`
      },
      tryIt: {
        prompt: "Print the column names of the exam log, the exam type of the last row, and the number of rows in the file.",
        starter: `import csv

with open('data/mri_exams.csv', newline='') as f:
    rows = list(csv.DictReader(f))

# TODO: print the column names of the first row
# TODO: print the exam_type of the last row
# TODO: print the number of rows`,
        hints: [
          "A DictReader row is a dictionary, so list(rows[0].keys()) gives the names.",
          "The last item of a list is rows[-1].",
          "len(rows) is the count. No loop needed."
        ],
        solution: `import csv

with open('data/mri_exams.csv', newline='') as f:
    rows = list(csv.DictReader(f))

print(list(rows[0].keys()))
print(rows[-1]['exam_type'])
print(len(rows))`
      },
      checkpoint: "You can start from an empty file called first.py, print two lines, run it from the project root and fix one wrong list index without help."
    },
    {
      id: "w1l2",
      title: "Variables: names for the numbers you care about",
      outlineRef: "Ch 1 · 02_Variables",
      time: "40 min",
      objective: "You can store values in named variables, change them, and print a labelled line with an f-string.",
      mri: "A tech reads numbers all day: 12 sequences, 47 minutes, 3 contrast cases. Variables let you name each number so the math stays readable.",
      concepts: [
        {
          heading: "Assign a value",
          body: "One equals sign stores the value on the right into the name on the left. Later lines can read the name.",
          code: `scanner = 'MR-02'
exams_today = 12
scan_minutes = 210

print(scanner, exams_today, scan_minutes)`
        },
        {
          heading: "A name can change",
          body: "Assign again and the name points at the new value. The old value is gone unless another name still holds it.",
          code: `exams_today = 12
exams_today = exams_today + 1
print(exams_today)  # 13`
        },
        {
          heading: "Names follow rules",
          body: "Start with a letter or underscore. Use letters, numbers and underscores only. Python cares about case, so Scanner and scanner are two names.",
          code: `body_region = 'Brain'   # good
scan_minutes = 42       # good
# 2nd_scanner = 'MR-03' # error: starts with a number`
        },
        {
          heading: "Print with f-strings",
          body: "Put f before the quote, then write the name inside braces. Python swaps in the value. It is the clearest way to print a report line.",
          code: `scanner = 'MR-02'
exams = 12

print(f'{scanner} ran {exams} exams')`
        }
      ],
      example: {
        title: "Turn minutes into hours and minutes",
        body: "Floor division drops the remainder. Modulo keeps it. Together they split 210 minutes into 3 h 30 min.",
        code: `total_minutes = 210
hours = total_minutes // 60
minutes = total_minutes % 60

print(f'{total_minutes} min = {hours} h {minutes} min')`
      },
      tryIt: {
        prompt: "Make three variables: scanner name, exams today and total minutes. Print one line: 'MR-02 ran 12 exams in 210 minutes.' Then print the average minutes per exam, rounded to one decimal.",
        starter: `scanner = 'MR-02'
exams_today = 12
scan_minutes = 210

# TODO: print the summary line with an f-string
# TODO: print the average with round()`,
        hints: [
          "f'{scanner} ran {exams_today} exams in {scan_minutes} minutes.'",
          "Average is scan_minutes / exams_today. That gives a float.",
          "round(value, 1) keeps one decimal place."
        ],
        solution: `scanner = 'MR-02'
exams_today = 12
scan_minutes = 210

print(f'{scanner} ran {exams_today} exams in {scan_minutes} minutes.')
average = scan_minutes / exams_today
print(f'Average: {round(average, 1)} minutes per exam')`
      },
      checkpoint: "You can name four values, change one, and print a sentence that mixes text and numbers with an f-string, from a blank file."
    },
    {
      id: "w1l3",
      title: "Data types: numbers, text, true or false",
      outlineRef: "Ch 1 · 03_Data_Types",
      time: "55 min",
      objective: "You can name the type of a value, convert between text and numbers, and predict when Python raises a TypeError.",
      mri: "A CSV gives you text, even for numbers. Contrast is true or false. A missing score is empty. You must know which type you hold before you calculate.",
      concepts: [
        {
          heading: "The four types you use daily",
          body: "int for counts, float for measured minutes, str for text, bool for yes or no. type() tells you which one you have.",
          code: `print(type(12))       # int
print(type(47.5))     # float
print(type('Brain'))  # str
print(type(True))     # bool`
        },
        {
          heading: "Text plus a number fails",
          body: "Python will not guess. Adding '12' to 3 raises a TypeError. Convert first with int(), float() or str().",
          code: `count = '12'
# print(count + 3)      # TypeError
print(int(count) + 3)   # 15`
        },
        {
          heading: "Convert with care",
          body: "int('12.5') fails, because the text holds a decimal. Use float() first. A missing value from a CSV is an empty string, and int('') fails too.",
          code: `print(int(float('12.5')))  # 12
print(float('47.5'))
# int('') raises ValueError`
        },
        {
          heading: "None means no value",
          body: "None is the Python value for 'nothing here'. Patient scores in the exam log are sometimes missing. Test with is None, not with == 0.",
          code: `patient_score = None
print(patient_score is None)  # True`
        },
        {
          heading: "Booleans come from comparisons",
          body: "A comparison returns True or False. Contrast use in the CSV arrives as True and False, which is why you can count it later.",
          code: `contrast_used = True
long_exam = 72 > 60
print(contrast_used, long_exam)`
        }
      ],
      example: {
        title: "Clean one row of text into numbers",
        body: "Each CSV value is a string. Convert the ones you want to do math with, and keep the labels as text.",
        code: `age = '71'
minutes = '71.1'

age = int(age)
minutes = float(minutes)

print(age + 1, round(minutes / 6, 1))`
      },
      tryIt: {
        prompt: "Take the three strings '68', '54.5' and 'No'. Convert the first to int, the second to float, and the third to a bool with a comparison. Print each value and its type.",
        starter: `age = '68'
minutes = '54.5'
contrast = 'No'

# TODO: convert age to int and minutes to float
# TODO: make a bool: contrast == 'Yes'
# TODO: print value and type for each`,
        hints: [
          "int(age) and float(minutes) return new values. Assign them to names.",
          "contrast == 'Yes' gives False for 'No'. That is a bool.",
          "print(value, type(value)) shows both on one line."
        ],
        solution: `age = '68'
minutes = '54.5'
contrast = 'No'

age = int(age)
minutes = float(minutes)
used_contrast = contrast == 'Yes'

print(age, type(age))
print(minutes, type(minutes))
print(used_contrast, type(used_contrast))`
      },
      checkpoint: "You can look at a CSV value, say whether it is text or a number, convert it, and explain why int('12.5') fails."
    },
    {
      id: "w1l4",
      title: "Strings: clean the text before you trust it",
      outlineRef: "Ch 1 · 04_Strings + 05_String_Formatting",
      time: "60 min",
      objective: "You can slice text, clean spacing and case with string methods, and build a report line with an f-string.",
      mri: "Department names arrive as 'Main Campus', ' main campus ' and 'MAIN CAMPUS'. One group of strings becomes three groups in your report. Cleaning text is half of data work.",
      concepts: [
        {
          heading: "Index and slice",
          body: "Positions start at 0. A slice takes a start and stops before the end. Text in Python cannot be changed in place, so methods return a new string.",
          code: `region = 'Brain'
print(region[0])      # B
print(region[0:3])    # Bra
print(region[-1])     # n`
        },
        {
          heading: "Four cleaning methods",
          body: "strip removes spaces at both ends. lower and title change case. replace swaps one piece of text for another. Chain them left to right.",
          code: `raw = '  main campus '
print(raw.strip().title())   # Main Campus

exam = 'MRI Brain w/o Contrast'
print(exam.replace('w/o', 'without'))`
        },
        {
          heading: "split and join",
          body: "split cuts a string into a list. join puts a list back into one string. The job ads store skills as 'MRI Safety|PACS|Siemens', so split on the pipe.",
          code: `skills = 'MRI Safety|PACS|Siemens'
print(skills.split('|'))

parts = ['MR-01', 'Brain', '3T']
print(' / '.join(parts))`
        },
        {
          heading: "f-strings for reports",
          body: "Add a colon and a format code to control the number. .1f gives one decimal. The comma adds thousands separators.",
          code: `minutes = 47.456
salary = 92000

print(f'Scan: {minutes:.1f} min')
print(f'Median pay: \${salary:,}')`
        }
      ],
      example: {
        title: "Build one clean report line",
        body: "Take a raw department name and a raw exam type, clean both, and print a single line that a manager can read.",
        code: `department = '  north clinic '
exam_type = 'MRI brain without contrast'

department = department.strip().title()
exam_type = exam_type.capitalize()
minutes = 38.24

print(f'{department:<16} {exam_type:<28} {minutes:>6.1f} min')`
      },
      tryIt: {
        prompt: "Clean the string '  childrens ' to 'Childrens', turn 'MRI KNEE WITHOUT CONTRAST' into 'Mri knee without contrast', and print a line with the scan time 42.567 rounded to one decimal.",
        starter: `department = '  childrens '
exam_type = 'MRI KNEE WITHOUT CONTRAST'
minutes = 42.567

# TODO: clean the department
# TODO: make the exam type sentence case
# TODO: print with the minutes to one decimal`,
        hints: [
          "strip() removes the spaces, title() fixes the capital letter.",
          "capitalize() makes the first letter a capital and the rest lower case.",
          "f'{minutes:.1f}' gives one decimal place."
        ],
        solution: `department = '  childrens '
exam_type = 'MRI KNEE WITHOUT CONTRAST'
minutes = 42.567

department = department.strip().title()
exam_type = exam_type.capitalize()

print(f'{department} - {exam_type}: {minutes:.1f} min')`
      },
      checkpoint: "You can clean a messy department name, split a pipe-separated skill list, and print a line with text and a number rounded to one decimal."
    },
    {
      id: "w1l5",
      title: "Operators: slot math you can trust",
      outlineRef: "Ch 1 · 06_Operators_Part_1 + 12_Operators_Part_2",
      time: "50 min",
      objective: "You can use arithmetic, comparison, logical, membership and assignment operators together in one expression.",
      mri: "Booking needs slot math. A 95 minute exam does not fit in a 30 minute slot. Floor division and modulo tell you how many slots and how much is left.",
      concepts: [
        {
          heading: "Arithmetic",
          body: "Plus, minus, star and slash work as expected. Slash always gives a float. Double slash gives whole numbers and drops the rest.",
          code: `print(95 / 30)    # 3.166...
print(95 // 30)   # 3
print(95 % 30)    # 5`
        },
        {
          heading: "Comparisons",
          body: "Comparisons return True or False. Use == to test equality, not =. Two equals signs, always.",
          code: `minutes = 95
print(minutes > 60)     # True
print(minutes == 95)    # True
print(minutes != 60)    # True`
        },
        {
          heading: "Logic",
          body: "and needs both sides true. or needs one. not flips. Use brackets when you mix them, so the order is plain to read.",
          code: `age = 71
contrast = True
print(contrast and age > 70)
print(not contrast or age < 12)`
        },
        {
          heading: "Membership and assignment",
          body: "in tests whether a value is in a list or a string. Plus equals adds to the existing name instead of replacing it.",
          code: `regions = ['Brain', 'Spine', 'Knee']
print('Brain' in regions)

exam_id = 'E00001'
exam_id += '-R'
print(exam_id)`
        },
        {
          heading: "Round up with math.ceil",
          body: "Floor division rounds down. For booking you need to round up: 95 minutes needs 4 slots of 30. math.ceil does that.",
          code: `import math

minutes = 95
slots = math.ceil(minutes / 30)
print(slots)  # 4`
        }
      ],
      example: {
        title: "Plan a schedule",
        body: "Three exams, one 30 minute slot size. Find the slot count per exam and the total room time.",
        code: `import math

slot = 30
exams = [42, 95, 63]
total = 0

for minutes in exams:
    slots = math.ceil(minutes / slot)
    print(f'{minutes} min needs {slots} slots')
    total += slots * slot

print('Room time:', total, 'min')`
      },
      tryIt: {
        prompt: "A protocol needs 118 minutes. Print how many full 45 minute slots it uses, how much room time that is, and how many minutes are left unused. Use floor division and modulo. Then print the slot count rounded up.",
        starter: `minutes = 118
slot = 45

# TODO: full slots with //
# TODO: used room time
# TODO: leftover minutes with %
# TODO: rounded-up slot count with math.ceil`,
        hints: [
          "Full slots is minutes // slot.",
          "Room time is full slots times slot.",
          "Leftover is minutes % slot. math.ceil(minutes / slot) gives the booking count."
        ],
        solution: `import math

minutes = 118
slot = 45

full = minutes // slot
room_time = full * slot
leftover = minutes % slot
booked = math.ceil(minutes / slot)

print('Full slots:', full)
print('Room time:', room_time, 'min')
print('Leftover:', leftover, 'min')
print('Slots to book:', booked)`
      },
      checkpoint: "You can compute slots, room time and leftover minutes for any protocol, and say the difference between / and // without checking the notes."
    },
    {
      id: "w1l6",
      title: "Conditionals: let the data choose the branch",
      outlineRef: "Ch 1 · 07_Conditional_Statements",
      time: "55 min",
      objective: "You can write if, elif and else chains, use a one-line conditional, and avoid a wrong branch caused by a truthy value.",
      mri: "Flags in a report come from rules: long exam, contrast and age over 70, cancelled case. Each rule is one condition. Write the rule the way you would say it out loud.",
      concepts: [
        {
          heading: "If, elif, else",
          body: "Python tests from top to bottom and stops at the first true branch. The colon and the indent are part of the syntax. Use four spaces.",
          code: `minutes = 52

if minutes > 60:
    label = 'long'
elif minutes > 40:
    label = 'normal'
else:
    label = 'short'

print(label)  # normal`
        },
        {
          heading: "Combine conditions",
          body: "Put the whole rule in one condition with and or or. Name the rule in the print line so the reader knows why the row is flagged.",
          code: `age = 71
contrast = True
minutes = 74

if contrast and age >= 70:
    print('Contrast case, age 70 or more: check protocol')
if minutes > 60:
    print('Long exam: check the slot')`
        },
        {
          heading: "Truthy and falsy",
          body: "An empty string, 0, an empty list and None all count as false. That is useful, but be explicit when a zero is a real value, like a zero minute exam.",
          code: `department = ''
print(bool(department))  # False

minutes = 0
if minutes == 0:
    print('No scan recorded')`
        },
        {
          heading: "One line when it stays readable",
          body: "A short if and else fits on one line. Use it only when both sides are short. Long one-liners hide bugs.",
          code: `minutes = 72
status = 'long' if minutes > 60 else 'ok'
print(status)`
        },
        {
          heading: "Guard clauses",
          body: "Check the bad case first and skip it. This keeps the main logic flat, with no deep indentation.",
          code: `status = 'Cancelled'
if status != 'Completed':
    print('Skip this row')
else:
    print('Use this row')`
        }
      ],
      example: {
        title: "Classify one exam",
        body: "Turn minutes, contrast and patient score into a short safety note. Write the strongest rule first.",
        code: `minutes = 78
contrast = True
score = 3

if contrast and score <= 3:
    print('Review: contrast case with a low score')
elif minutes > 60:
    print('Long exam: check the slot and staffing')
elif minutes < 25:
    print('Short exam: check the protocol')
else:
    print('Normal exam')`
      },
      tryIt: {
        prompt: "Write a script with three variables: minutes = 66, contrast = False, status = 'Completed'. Print 'skip' if the status is not 'Completed'. Print 'long' if minutes is more than 60. Print 'contrast review' if contrast is true and minutes is more than 60. Make sure only the correct lines print.",
        starter: `minutes = 66
contrast = False
status = 'Completed'

# TODO: skip rule first
# TODO: long rule
# TODO: contrast review rule`,
        hints: [
          "Test status != 'Completed' first and print skip.",
          "Separate if statements each run. Use elif when only one message should print.",
          "contrast and minutes > 60 means both must be true."
        ],
        solution: `minutes = 66
contrast = False
status = 'Completed'

if status != 'Completed':
    print('skip')
elif contrast and minutes > 60:
    print('contrast review')
elif minutes > 60:
    print('long')
else:
    print('normal')`
      },
      checkpoint: "You can turn three rules from a report brief into an if, elif, else chain, and explain why the order of the branches matters."
    },
    {
      id: "w1l7",
      title: "Lists: one name for many exams",
      outlineRef: "Ch 1 · 08_Lists",
      time: "50 min",
      objective: "You can build a list, add to it, sort it, slice it and pull the smallest and largest values.",
      mri: "A day of exams is a list. A week of scan minutes is a list. Lists keep the order, so the first item is still the first exam.",
      concepts: [
        {
          heading: "Create and index",
          body: "Square brackets hold the items. Positions start at 0. A negative position counts from the end.",
          code: `minutes = [42, 38, 95, 61, 54]
print(minutes[0])    # 42
print(minutes[-1])   # 54
print(len(minutes))  # 5`
        },
        {
          heading: "Add and remove",
          body: "append adds one item at the end. extend adds every item from another list. remove deletes the first match by value.",
          code: `minutes = [42, 38]
minutes.append(95)
minutes.extend([61, 54])
minutes.remove(38)
print(minutes)  # [42, 95, 61, 54]`
        },
        {
          heading: "Sort and slice",
          body: "sort changes the list in place. sorted returns a new list and leaves the old one alone. A slice takes a range, and [::-1] reverses it.",
          code: `minutes = [42, 38, 95, 61, 54]
print(sorted(minutes))
print(minutes[:3])
print(sorted(minutes, reverse=True)[:3])`
        },
        {
          heading: "Stats without a library",
          body: "sum, min, max and len work on a list of numbers. The mean is sum divided by len.",
          code: `minutes = [42, 38, 95, 61, 54]
print(sum(minutes))
print(min(minutes), max(minutes))
print(round(sum(minutes) / len(minutes), 1))`
        },
        {
          heading: "Test membership",
          body: "in checks the values, not the positions. Use index() only when you are sure the value exists.",
          code: `regions = ['Brain', 'Spine', 'Knee']
print('Brain' in regions)   # True
print('Hip' in regions)     # False`
        }
      ],
      example: {
        title: "Summary of one day",
        body: "Read the list once, then print count, total, mean and the longest exam.",
        code: `minutes = [42, 38, 95, 61, 54, 47]

print('Exams:', len(minutes))
print('Total:', sum(minutes), 'min')
print('Mean:', round(sum(minutes) / len(minutes), 1), 'min')
print('Longest:', max(minutes), 'min')`
      },
      tryIt: {
        prompt: "Start with the list [38, 42, 55, 61, 72, 95]. Print the count, the total and the mean to one decimal. Then print the three longest exams, largest first, without changing the original list.",
        starter: `minutes = [38, 42, 55, 61, 72, 95]

# TODO: count, total, mean
# TODO: top three, largest first, original list unchanged`,
        hints: [
          "len, sum and round are enough for the first part.",
          "sorted(minutes, reverse=True)[:3] gives a new list.",
          "Do not call sort() on minutes if you want to keep the order."
        ],
        solution: `minutes = [38, 42, 55, 61, 72, 95]

print('Count:', len(minutes))
print('Total:', sum(minutes))
print('Mean:', round(sum(minutes) / len(minutes), 1))
print('Top three:', sorted(minutes, reverse=True)[:3])`
      },
      checkpoint: "You can take a list of scan minutes and print count, mean and the three longest exams, with the original order unchanged."
    },
    {
      id: "w1l8",
      title: "Dictionaries, sets and tuples",
      outlineRef: "Ch 1 · 09_Dictionaries + 10_Sets + 11_Tuples",
      time: "60 min",
      objective: "You can count values in a dictionary, find unique values with a set, and use a tuple for a fixed pair.",
      mri: "A report is a dictionary: department names as keys, exam counts as values. Unique body regions are a set. A scanner and its field strength make a good tuple.",
      concepts: [
        {
          heading: "Dictionary basics",
          body: "A dictionary maps a key to a value. Use brackets to read or write. get returns a default instead of raising an error for a missing key.",
          code: `counts = {'Brain': 12, 'Spine': 9}
print(counts['Brain'])

counts['Knee'] = counts.get('Knee', 0) + 1
print(counts)`
        },
        {
          heading: "Loop over items",
          body: "items() gives key and value together. keys() and values() give one side only. Order follows the order you added the keys.",
          code: `counts = {'Brain': 12, 'Spine': 9, 'Knee': 7}

for region, n in counts.items():
    print(f'{region}: {n} exams')`
        },
        {
          heading: "A set holds unique values",
          body: "A set removes duplicates. Use it to list the body regions in the data without repeats. It has no order.",
          code: `regions = ['Brain', 'Spine', 'Brain', 'Knee']
unique = set(regions)
print(unique)
print(len(unique))  # 3`
        },
        {
          heading: "Tuples do not change",
          body: "A tuple is a list that you cannot edit. Use it for a fixed pair, like a scanner and its field strength. Unpack it into two names.",
          code: `scanner = ('MR-03', '3T')
name, field = scanner
print(name, field)`
        },
        {
          heading: "Nested data",
          body: "A dictionary can hold a dictionary. This is how a small report is built: department, then counts inside.",
          code: `report = {
    'Main Campus': {'Brain': 12, 'Spine': 9},
    'North Clinic': {'Knee': 7}
}
print(report['Main Campus']['Brain'])`
        }
      ],
      example: {
        title: "Count exams per region",
        body: "Start with an empty dictionary. For each region, add one to the count. get with a default of 0 avoids a KeyError on the first row.",
        code: `regions = ['Brain', 'Spine', 'Brain', 'Knee', 'Brain']
counts = {}

for region in regions:
    counts[region] = counts.get(region, 0) + 1

for region, n in sorted(counts.items()):
    print(region, n)`
      },
      tryIt: {
        prompt: "Given the exams list of dictionaries, print the unique departments as a set, then a dictionary of exam counts per department, sorted by name. Then print the total number of exams.",
        starter: `exams = [
    {'id': 'E1', 'department': 'Main Campus'},
    {'id': 'E2', 'department': 'North Clinic'},
    {'id': 'E3', 'department': 'Main Campus'},
    {'id': 'E4', 'department': 'Cancer Center'},
    {'id': 'E5', 'department': 'North Clinic'},
]

# TODO: unique departments with a set
# TODO: counts dict
# TODO: print sorted counts and the total`,
        hints: [
          "A set comprehension or set() over a generator both work. A loop is fine too.",
          "Use counts.get(dep, 0) + 1 inside the loop.",
          "sum(counts.values()) gives the total."
        ],
        solution: `exams = [
    {'id': 'E1', 'department': 'Main Campus'},
    {'id': 'E2', 'department': 'North Clinic'},
    {'id': 'E3', 'department': 'Main Campus'},
    {'id': 'E4', 'department': 'Cancer Center'},
    {'id': 'E5', 'department': 'North Clinic'},
]

unique = set()
counts = {}

for exam in exams:
    dep = exam['department']
    unique.add(dep)
    counts[dep] = counts.get(dep, 0) + 1

print(sorted(unique))
for dep, n in sorted(counts.items()):
    print(dep, n)
print('Total:', sum(counts.values()))`
      },
      checkpoint: "You can count rows into a dictionary from a list of records, print a sorted report, and use a set to list unique values."
    },
    {
      id: "w1l9",
      title: "Loops: do the same step to every exam",
      outlineRef: "Ch 1 · 13_Loops",
      time: "60 min",
      objective: "You can loop over a list, use enumerate and zip, and stop a loop early with break or continue.",
      mri: "Every table operation later is a loop in disguise: group by department, add up minutes, skip cancelled cases. Write the loop by hand once and the Pandas version becomes obvious.",
      concepts: [
        {
          heading: "For over a list",
          body: "The loop body runs once per item. The variable name takes the value of the current item. Indent the body four spaces.",
          code: `minutes = [42, 38, 95]

for m in minutes:
    print(m)`
        },
        {
          heading: "enumerate for the position",
          body: "enumerate gives the position and the value. Start the count at 1 when you print a numbered list.",
          code: `exams = ['Brain', 'Spine', 'Knee']

for i, region in enumerate(exams, start=1):
    print(i, region)`
        },
        {
          heading: "zip two lists together",
          body: "zip pairs items from two lists at the same position. Both lists must be in the same order.",
          code: `scanners = ['MR-01', 'MR-02']
exams = [12, 9]

for scanner, count in zip(scanners, exams):
    print(scanner, count)`
        },
        {
          heading: "continue and break",
          body: "continue skips to the next item. break leaves the loop. Use continue to skip cancelled exams without a deep if block.",
          code: `minutes = [42, 0, 38, 95]

for m in minutes:
    if m == 0:
        continue
    print(m)
    if m > 90:
        break`
        },
        {
          heading: "While for a condition",
          body: "A while loop runs until the condition turns false. Change something inside the loop, or it never stops.",
          code: `slots = 0
room_time = 0

while room_time < 95:
    slots += 1
    room_time += 30

print(slots, room_time)`
        }
      ],
      example: {
        title: "Sum minutes per department",
        body: "Loop over a list of dictionaries. Use a dictionary to hold the totals, and get with 0 for the first record.",
        code: `exams = [
    {'department': 'Main Campus', 'scan_minutes': 42},
    {'department': 'North Clinic', 'scan_minutes': 38},
    {'department': 'Main Campus', 'scan_minutes': 95},
]

totals = {}
counts = {}

for e in exams:
    dep = e['department']
    totals[dep] = totals.get(dep, 0) + e['scan_minutes']
    counts[dep] = counts.get(dep, 0) + 1

for dep in totals:
    print(dep, round(totals[dep] / counts[dep], 1))`
      },
      tryIt: {
        prompt: "Loop over the exams list. Skip rows that are not 'Completed'. Count how many exams are longer than 60 minutes. Print the count and the total minutes of the completed exams. Use continue for the skipped rows.",
        starter: `exams = [
    {'status': 'Completed', 'scan_minutes': 42},
    {'status': 'Cancelled', 'scan_minutes': 0},
    {'status': 'Completed', 'scan_minutes': 72},
    {'status': 'No-show', 'scan_minutes': 0},
    {'status': 'Completed', 'scan_minutes': 95},
]

# TODO: skip rows that are not Completed
# TODO: count long exams and total minutes
# TODO: print both`,
        hints: [
          "if exam['status'] != 'Completed': continue",
          "Add to a total variable inside the loop.",
          "A second counter for minutes > 60 keeps the two answers separate."
        ],
        solution: `exams = [
    {'status': 'Completed', 'scan_minutes': 42},
    {'status': 'Cancelled', 'scan_minutes': 0},
    {'status': 'Completed', 'scan_minutes': 72},
    {'status': 'No-show', 'scan_minutes': 0},
    {'status': 'Completed', 'scan_minutes': 95},
]

total = 0
long_exams = 0

for exam in exams:
    if exam['status'] != 'Completed':
        continue
    minutes = exam['scan_minutes']
    total += minutes
    if minutes > 60:
        long_exams += 1

print('Long exams:', long_exams)
print('Completed minutes:', total)`
      },
      checkpoint: "You can write a loop with a skip rule, two counters and a final print, from a blank file."
    },
    {
      id: "w1l10",
      title: "List comprehensions: build a list in one line",
      outlineRef: "Ch 1 · 14_List_Comprehensions",
      time: "50 min",
      objective: "You can turn a loop that builds a list into a comprehension, with an optional filter, and read it out loud.",
      mri: "Most report work is 'make a new list from this list'. A comprehension does it in one readable line, and you will use the same shape later with Pandas columns.",
      concepts: [
        {
          heading: "The basic shape",
          body: "Read it as: the value, then for each item in the list. The result is a new list.",
          code: `minutes = [42, 38, 95]
doubled = [m * 2 for m in minutes]
print(doubled)  # [84, 76, 190]`
        },
        {
          heading: "Add a filter",
          body: "Put the condition after the loop. Keep only the items where it is true.",
          code: `minutes = [42, 38, 95, 61]
long = [m for m in minutes if m > 60]
print(long)  # [95, 61]`
        },
        {
          heading: "Change the value",
          body: "The first part can be any expression: a calculation, a method call, or an f-string.",
          code: `regions = ['brain', 'spine']
labels = [r.title() + ' MRI' for r in regions]
print(labels)  # ['Brain MRI', 'Spine MRI']`
        },
        {
          heading: "Dictionary comprehension",
          body: "With curly brackets and a colon you build a dictionary. This is the fast way to map a name to a value.",
          code: `minutes = {'Brain': 42, 'Spine': 55}
slots = {k: v // 30 + 1 for k, v in minutes.items()}
print(slots)`
        },
        {
          heading: "When not to use one",
          body: "If the line needs two conditions, a nested loop or a comment to explain it, write the plain loop. Clear beats short.",
          code: `x = [2, 4, 6, 11]

# Hard to read
# [a for a in x if a > 1 if a < 9 if a % 2 == 0]

# Clear
evens = []
for a in x:
    if 1 < a < 9 and a % 2 == 0:
        evens.append(a)`
        }
      ],
      example: {
        title: "Exam labels for the contrast cases",
        body: "Filter rows with contrast, then build a label string for each one. Two steps, two lines.",
        code: `exams = [
    {'id': 'E1', 'region': 'Brain', 'contrast': True},
    {'id': 'E2', 'region': 'Knee', 'contrast': False},
    {'id': 'E3', 'region': 'Spine', 'contrast': True},
]

with_contrast = [e for e in exams if e['contrast']]
labels = [f"{e['id']} {e['region']} +C" for e in with_contrast]

print(labels)  # ['E1 Brain +C', 'E3 Spine +C']`
      },
      tryIt: {
        prompt: "From the list of minutes [22, 41, 58, 67, 90, 105], build one list of the minutes over 60, one list of the same values divided by 60 rounded to two decimals, and one dictionary that maps each minute to 'long' or 'short'.",
        starter: `minutes = [22, 41, 58, 67, 90, 105]

# TODO: list of minutes over 60
# TODO: list of hours, two decimals
# TODO: dict of minute -> long or short`,
        hints: [
          "Filter with if m > 60 inside the brackets.",
          "round(m / 60, 2) changes the value.",
          "A dict comprehension has the shape {m: 'long' if m > 60 else 'short' for m in minutes}."
        ],
        solution: `minutes = [22, 41, 58, 67, 90, 105]

long = [m for m in minutes if m > 60]
hours = [round(m / 60, 2) for m in minutes]
labels = {m: 'long' if m > 60 else 'short' for m in minutes}

print(long)
print(hours)
print(labels)`
      },
      checkpoint: "You can rewrite a loop that appends to a list as a comprehension with a filter, and say out loud what the line does."
    }
  ],
  practice: [
    {
      id: "w1p1",
      level: "walkthrough",
      difficulty: "Easy",
      title: "Minutes per sequence",
      prompt: "An MRI exam has several sequences. Given the total minutes and the sequence count, print minutes per sequence rounded to one decimal. Then do the same for a list of three exams and print the worst one.",
      starter: `exams = [
    {'id': 'E1', 'minutes': 42, 'sequences': 6},
    {'id': 'E2', 'minutes': 95, 'sequences': 12},
    {'id': 'E3', 'minutes': 55, 'sequences': 8},
]

# TODO: loop over exams, print minutes per sequence
# TODO: track the highest value and its exam id`,
      hints: [
        "minutes / sequences gives a float. Wrap it in round(value, 1).",
        "Start highest = 0 and worst = '' before the loop.",
        "Inside the loop, compare and replace both names when you find a bigger value."
      ],
      solution: `exams = [
    {'id': 'E1', 'minutes': 42, 'sequences': 6},
    {'id': 'E2', 'minutes': 95, 'sequences': 12},
    {'id': 'E3', 'minutes': 55, 'sequences': 8},
]

highest = 0
worst = ''

for exam in exams:
    per_seq = round(exam['minutes'] / exam['sequences'], 1)
    print(exam['id'], per_seq, 'min per sequence')
    if per_seq > highest:
        highest = per_seq
        worst = exam['id']

print('Longest per sequence:', worst, highest)`,
      explain: "Minutes per sequence is the number you compare between protocols. Total minutes tell you about the slot; minutes per sequence tells you if a protocol is heavy or light."
    },
    {
      id: "w1p2",
      level: "walkthrough",
      difficulty: "Medium",
      title: "Flag the long exams",
      prompt: "For each completed exam longer than 60 minutes, print a line with the exam id, body region and minutes. Skip cancelled and no-show rows with continue. At the end print how many long exams you found and their share of completed exams.",
      starter: `exams = [
    {'id': 'E1', 'status': 'Completed', 'region': 'Brain', 'minutes': 72},
    {'id': 'E2', 'status': 'Cancelled', 'region': 'Spine', 'minutes': 0},
    {'id': 'E3', 'status': 'Completed', 'region': 'Knee', 'minutes': 38},
    {'id': 'E4', 'status': 'Completed', 'region': 'Spine', 'minutes': 95},
    {'id': 'E5', 'status': 'No-show', 'region': 'Brain', 'minutes': 0},
]

# TODO: skip rows that are not Completed
# TODO: print long exam lines
# TODO: print the count and the share of completed exams`,
      hints: [
        "Count completed rows and long rows in the same loop, with two counters.",
        "The share is long / completed * 100.",
        "Use f'{exam[\"id\"]}: {exam[\"region\"]} {exam[\"minutes\"]} min' carefully. Nested quotes of the same kind break the f-string.",
      ],
      solution: `exams = [
    {'id': 'E1', 'status': 'Completed', 'region': 'Brain', 'minutes': 72},
    {'id': 'E2', 'status': 'Cancelled', 'region': 'Spine', 'minutes': 0},
    {'id': 'E3', 'status': 'Completed', 'region': 'Knee', 'minutes': 38},
    {'id': 'E4', 'status': 'Completed', 'region': 'Spine', 'minutes': 95},
    {'id': 'E5', 'status': 'No-show', 'region': 'Brain', 'minutes': 0},
]

completed = 0
long_exams = 0

for exam in exams:
    if exam['status'] != 'Completed':
        continue
    completed += 1
    if exam['minutes'] > 60:
        long_exams += 1
        print(exam['id'], exam['region'], exam['minutes'], 'min')

share = long_exams / completed * 100
print(f'{long_exams} of {completed} completed exams are long')
print(f'Share: {share:.1f} percent')`,
      explain: "A long exam bends the day. When you know the share, you can plan staffing and slot length with numbers instead of a feeling."
    },
    {
      id: "w1p3",
      level: "walkthrough",
      difficulty: "Hard",
      title: "Department report from raw rows",
      prompt: "Build a dictionary of department counts and total minutes from the rows below. Clean the department name with strip and title. Print a report sorted by exam count, highest first, with the mean minutes per exam. Also print the share of exams with contrast.",
      starter: `rows = [
    {'department': '  main campus ', 'minutes': 42, 'contrast': True},
    {'department': 'North Clinic', 'minutes': 38, 'contrast': False},
    {'department': 'main campus', 'minutes': 95, 'contrast': True},
    {'department': 'childrens', 'minutes': 55, 'contrast': False},
    {'department': 'North Clinic', 'minutes': 61, 'contrast': True},
]

# TODO: clean names, build counts and totals
# TODO: sort departments by count
# TODO: print counts, mean minutes and share with contrast`,
      hints: [
        "Clean first: name.strip().title(). Use the cleaned name as the key.",
        "Keep three dictionaries, or one dictionary of small dictionaries.",
        "For sorting by count, use sorted(counts.items(), key=lambda item: item[1], reverse=True).",
        "Contrast share needs a contrast counter as well."
      ],
      solution: `rows = [
    {'department': '  main campus ', 'minutes': 42, 'contrast': True},
    {'department': 'North Clinic', 'minutes': 38, 'contrast': False},
    {'department': 'main campus', 'minutes': 95, 'contrast': True},
    {'department': 'childrens', 'minutes': 55, 'contrast': False},
    {'department': 'North Clinic', 'minutes': 61, 'contrast': True},
]

counts = {}
totals = {}
contrast = {}

for row in rows:
    dep = row['department'].strip().title()
    counts[dep] = counts.get(dep, 0) + 1
    totals[dep] = totals.get(dep, 0) + row['minutes']
    if row['contrast']:
        contrast[dep] = contrast.get(dep, 0) + 1

order = sorted(counts.items(), key=lambda item: item[1], reverse=True)

for dep, n in order:
    mean = totals[dep] / n
    share = contrast.get(dep, 0) / n * 100
    print(f'{dep:<14} {n:>2} exams  {mean:>5.1f} min  {share:>5.1f}% contrast')`,
      explain: "Two rows that say 'main campus' and '  main campus ' are the same department. If you do not clean the text, your report splits one department into two and every average is wrong."
    },
    {
      id: "w1p4",
      level: "solo",
      difficulty: "Easy",
      title: "Contrast share",
      prompt: "Given a list of True and False contrast flags, print the number of exams, the number with contrast and the share as a whole percent. Do it with a loop. Do not use sum() on the list.",
      starter: `flags = [True, False, False, True, True, False, False, True, True, False]

# TODO: count total and contrast with a loop
# TODO: print count and whole percent`,
      hints: [
        "A bool is also a number in a loop count: if flag: count += 1.",
        "Use round() for the whole percent."
      ],
      solution: `flags = [True, False, False, True, True, False, False, True, True, False]

total = 0
with_contrast = 0

for flag in flags:
    total += 1
    if flag:
        with_contrast += 1

share = round(with_contrast / total * 100)
print(f'{with_contrast} of {total} exams used contrast ({share}%)')`,
      explain: "Contrast changes the protocol, the slot and the safety checks. Knowing the share per site helps you plan the day and the staffing."
    },
    {
      id: "w1p5",
      level: "solo",
      difficulty: "Medium",
      title: "Age bands",
      prompt: "Given a list of patient ages, count how many fall in each band: under 18, 18 to 64, and 65 and over. Print the three counts and the band with the most exams. Write it with if, elif and else inside a loop.",
      starter: `ages = [71, 12, 44, 66, 8, 53, 80, 34, 69, 27, 90, 15]

# TODO: build counts for the three bands
# TODO: print the counts and the largest band`,
      hints: [
        "Start with a dictionary: {'under 18': 0, '18 to 64': 0, '65+': 0}.",
        "Compare age < 18 first, then age < 65, then else.",
        "max(counts, key=counts.get) gives the key with the biggest value."
      ],
      solution: `ages = [71, 12, 44, 66, 8, 53, 80, 34, 69, 27, 90, 15]

counts = {'under 18': 0, '18 to 64': 0, '65+': 0}

for age in ages:
    if age < 18:
        counts['under 18'] += 1
    elif age < 65:
        counts['18 to 64'] += 1
    else:
        counts['65+'] += 1

for band, n in counts.items():
    print(band, n)

largest = max(counts, key=counts.get)
print('Largest band:', largest)`,
      explain: "Age bands drive protocol limits, sedation planning and coil choice. A count per band is the first table a lead looks at when staffing changes."
    },
    {
      id: "w1p6",
      level: "solo",
      difficulty: "Hard",
      title: "Clean department names and report",
      prompt: "The list below holds department names as they arrive from three different systems. Clean each name with strip and title, count the exams per department, print the report sorted by department name, and print how many distinct departments remain after cleaning.",
      starter: `raw = [
    'Main Campus', 'main campus ', ' MAIN CAMPUS',
    'North Clinic', 'north clinic', 'North clinic ',
    'Childrens', 'childrens', ' childrens',
    'Cancer Center', 'cancer center',
]

# TODO: clean and count
# TODO: print sorted counts
# TODO: print the number of distinct departments`,
      hints: [
        "Clean every name first, then count. Do not clean inside the print line.",
        "len(counts) is the number of distinct departments.",
        "sorted(counts.items()) sorts by the key."
      ],
      solution: `raw = [
    'Main Campus', 'main campus ', ' MAIN CAMPUS',
    'North Clinic', 'north clinic', 'North clinic ',
    'Childrens', 'childrens', ' childrens',
    'Cancer Center', 'cancer center',
]

counts = {}

for name in raw:
    clean = name.strip().title()
    counts[clean] = counts.get(clean, 0) + 1

for dep, n in sorted(counts.items()):
    print(f'{dep:<15} {n}')

print('Distinct departments:', len(counts))`,
      explain: "Eleven raw rows become four departments. This is the same problem you will solve with one line in Pandas, and the reason cleaning comes before every report."
    }
  ],
  miniProject: {
    id: "w1proj",
    title: "Daily slot plan for one scanner",
    walkthrough: true,
    brief: "You are the tech in charge of one scanner for the day. You have a list of booked protocols with their expected minutes. Build a text plan: total room time, the exams that need more than one 30 minute slot, the busiest exam, and a warning when the day goes over 8 hours.",
    steps: [
      "Create a list of at least 6 protocol dictionaries. Each one has an id, a body region and expected minutes.",
      "Loop over the list and compute the number of 30 minute slots with math.ceil.",
      "Print one line per exam: id, region, minutes and slots.",
      "Add up the room time in minutes and in slots.",
      "Find the longest exam and print its id and minutes.",
      "If the total room time is over 480 minutes, print one clear overbook warning with the minutes over.",
      "Print a final three line summary: exams, room time in hours and minutes, and the number of exams that need 3 or more slots."
    ],
    deliverable: "A script called day_plan.py that prints the exam lines and the summary. It must run from the project root with no errors.",
    starter: `import math

slot = 30
day_limit = 480

protocols = [
    {'id': 'P1', 'region': 'Brain', 'minutes': 45},
    {'id': 'P2', 'region': 'Knee', 'minutes': 32},
    {'id': 'P3', 'region': 'Spine', 'minutes': 68},
    {'id': 'P4', 'region': 'Brain', 'minutes': 42},
    {'id': 'P5', 'region': 'Abdomen', 'minutes': 85},
    {'id': 'P6', 'region': 'Shoulder', 'minutes': 28},
]

# TODO: loop, print one line per exam
# TODO: totals, longest exam
# TODO: over 480 minutes warning
# TODO: three line summary
`,
    solution: `import math

slot = 30
day_limit = 480

protocols = [
    {'id': 'P1', 'region': 'Brain', 'minutes': 45},
    {'id': 'P2', 'region': 'Knee', 'minutes': 32},
    {'id': 'P3', 'region': 'Spine', 'minutes': 68},
    {'id': 'P4', 'region': 'Brain', 'minutes': 42},
    {'id': 'P5', 'region': 'Abdomen', 'minutes': 85},
    {'id': 'P6', 'region': 'Shoulder', 'minutes': 28},
]

total_slots = 0
total_minutes = 0
longest = None
many_slots = 0

for p in protocols:
    slots = math.ceil(p['minutes'] / slot)
    total_slots += slots
    total_minutes += p['minutes']
    if slots >= 3:
        many_slots += 1
    if longest is None or p['minutes'] > longest['minutes']:
        longest = p
    print(f"{p['id']}  {p['region']:<9} {p['minutes']:>3} min  {slots} slots")

print()
print('Exams:', len(protocols))
hours = total_minutes // 60
minutes = total_minutes % 60
print(f'Room time: {hours} h {minutes} min ({total_slots} slots)')
print('Longest exam:', longest['id'], longest['minutes'], 'min')
print('Exams with 3 or more slots:', many_slots)

if total_minutes > day_limit:
    over = total_minutes - day_limit
    print(f'WARNING: the day is over by {over} minutes')`
  }
};
