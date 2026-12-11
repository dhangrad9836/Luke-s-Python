// Project track data for MRI Data Lab.
// Loaded by projects.html. No build step, no imports.
window.PROJECTS = {
  intro:
    "The course has two project tracks. The portfolio project mirrors Luke Barousse's Ch 3 build: top skills in the job market. Week 4 covers it as a guided walkthrough, then you repeat the work alone. The capstones open after week 4. Each one uses MRI department data to answer a real staffing, safety or time question. A guided capstone gives you the code. A solo capstone gives you the question and the checkpoints only.",

  portfolio: {
    walkthrough: {
      id: "proj-portfolio-guided",
      title: "MRI Skills and Pay: the portfolio project",
      level: "Guided walkthrough",
      hours: "10-14 h",
      brief:
        "You are an MRI technologist who wants a stronger CV and a better job. A hiring manager asks one question: which skills should this applicant learn next? You will use 400 MRI job postings. You will find the skills with the most demand, the skills that pay best, and the best mix of both. The work follows Luke's Ch 3 project, from first look at the data to a written summary. Good work ends with five clear findings in plain English and a chart for each finding.",
      dataset: "data/mri_job_postings.csv",
      stack: ["pandas", "numpy", "matplotlib", "seaborn"],
      questions: [
        {
          q: "Which job titles appear most, and which title pays best?",
          approach:
            "Count rows per job_title with value_counts. Then drop rows with no salary, group by job_title and take the median salary. Median is safer than mean here because a few high salaries pull the mean up.",
          code: "import os\nimport pandas as pd\nimport numpy as np\nimport matplotlib.pyplot as plt\nimport seaborn as sns\n\nos.makedirs('output', exist_ok=True)\nplt.style.use('dark_background')\n\ndf = pd.read_csv('data/mri_job_postings.csv')\ndf['job_posted_date'] = pd.to_datetime(df['job_posted_date'])\ndf['job_skills'] = df['job_skills'].str.split('|')\n\ncounts = df['job_title'].value_counts()\nprint(counts.head(10))\n\npaid = df.dropna(subset=['salary_year_avg'])\npay_by_title = paid.groupby('job_title')['salary_year_avg'].median()\nprint(pay_by_title.sort_values(ascending=False).head(10))",
          insight:
            "Read it like a job board. The title with the most rows is the safe entry point. The title with the highest median pays for extra training. Say the gap out loud, for example: senior roles pay about 15 percent more than staff roles."
        },
        {
          q: "Which skills are in highest demand?",
          approach:
            "Split the job_skills string on the pipe, explode the list so each skill gets its own row, then count value occurrences. This is the explode lesson from week 3.",
          code: "df_exploded = df.explode('job_skills')\ndemand = df_exploded['job_skills'].value_counts()\nprint(demand.head(10))\n\ntop_skills = demand.head(10)\nfig, ax = plt.subplots(figsize=(8, 5))\ntop_skills.sort_values().plot(kind='barh', ax=ax, color='#38bdf8')\nax.set_title('Top 10 skills in MRI job postings')\nax.set_xlabel('Number of postings')\nax.set_ylabel('')\nplt.tight_layout()\nplt.savefig('output/top_skills.png', dpi=150)\nplt.show()",
          insight:
            "The top skill is the one to put first on a CV. If MRI Safety and PACS lead, say so in one sentence. A chart with a clear title and no clutter is enough."
        },
        {
          q: "How does demand for the top five skills change over time?",
          approach:
            "Make a month column from job_posted_date. Use a pivot table with month as the index, skills as columns and size as the value. Keep only the top five skills and plot the lines.",
          code: "df_exploded['month'] = df_exploded['job_posted_date'].dt.to_period('M')\ntop5 = demand.head(5).index\n\ntrend = df_exploded.pivot_table(\n    index='month',\n    columns='job_skills',\n    aggfunc='size',\n    fill_value=0\n)\ntrend = trend[top5].sort_index()\nprint(trend.tail(6))\n\nfig, ax = plt.subplots(figsize=(9, 5))\ntrend.plot(ax=ax, linewidth=2)\nax.set_title('Monthly demand for the top 5 skills')\nax.set_xlabel('Month')\nax.set_ylabel('Postings')\nplt.tight_layout()\nplt.savefig('output/skill_trend.png', dpi=150)\nplt.show()",
          insight:
            "A flat line means the skill is stable and safe to learn. A rising line means the skill is growing. Do not call a two-month jump a trend. Say what the chart shows, not what you hope it shows."
        },
        {
          q: "Which skills pay the most?",
          approach:
            "Use the exploded table. Drop rows with no salary. Group by skill and take the median and the count. Keep skills with at least 10 postings so one high salary cannot top the list.",
          code: "paid = df_exploded.dropna(subset=['salary_year_avg'])\n\npay_by_skill = paid.groupby('job_skills')['salary_year_avg'].agg(\n    ['median', 'count']\n)\npay_by_skill = pay_by_skill[pay_by_skill['count'] >= 10]\npay_by_skill = pay_by_skill.sort_values('median', ascending=False)\nprint(pay_by_skill.head(10).round(0))",
          insight:
            "High pay often means a harder skill, such as cardiac MRI or MR spectroscopy. Name the trade-off. A skill that pays well but has only 12 postings is a niche, not a plan."
        },
        {
          q: "Which skills give the best mix of demand and pay?",
          approach:
            "Join the pay table with the share of postings per skill. Keep skills that appear in at least 6 percent of postings. Plot demand on x and median salary on y.",
          code: "share = df_exploded['job_skills'].value_counts(normalize=True) * 100\n\noptimal = pay_by_skill.join(share.rename('demand_pct'))\noptimal = optimal[optimal['demand_pct'] >= 6]\nprint(optimal.sort_values('median', ascending=False).round(1))\n\nfig, ax = plt.subplots(figsize=(8, 6))\nax.scatter(optimal['demand_pct'], optimal['median'], s=60, color='#38bdf8')\n\nfor name, row in optimal.iterrows():\n    ax.annotate(name, (row['demand_pct'], row['median']), fontsize=8)\n\nax.set_xlabel('Demand (% of postings)')\nax.set_ylabel('Median salary (USD)')\nax.set_title('Best mix of demand and pay')\nplt.tight_layout()\nplt.savefig('output/pay_vs_demand.png', dpi=150)\nplt.show()\n\noptimal.round(1).to_csv('output/optimal_skills.csv')",
          insight:
            "The top right of the chart is the answer. Pick two skills from that corner. Write one sentence that a department manager would repeat: learn these two skills first, because many jobs ask for them and they pay above the median."
        }
      ],
      parts: [
        {
          name: "Part 1: Load and check the data",
          goal: "Open the postings file and learn its shape before you analyze it.",
          steps: [
            "Make a folder called output and a notebook called mri_skills_pay.ipynb.",
            "Load the CSV. Parse job_posted_date as a date.",
            "Run head, info and isna().sum() and write down which columns are empty and how often.",
            "Count rows, unique job titles and unique states.",
            "Split job_skills on the pipe and store the list."
          ],
          checkpoint: "You can state the row count, the missing value count and the date range from memory."
        },
        {
          name: "Part 2: Skill demand",
          goal: "Find the skills that most postings ask for.",
          steps: [
            "Explode the skills list into one row per skill.",
            "Count each skill and sort from high to low.",
            "Plot the top 10 as a horizontal bar chart and save it.",
            "Write one sentence that names the top three skills."
          ],
          checkpoint: "A saved chart exists and the top three skills are named in a markdown cell."
        },
        {
          name: "Part 3: Skill trend",
          goal: "Show how demand for the top skills moves over time.",
          steps: [
            "Add a month column from the posting date.",
            "Build a pivot table of month by skill.",
            "Keep the top five skills and plot them as lines.",
            "Note any skill that rises or falls for three months or more."
          ],
          checkpoint: "The trend chart has a title, a month axis and five readable lines."
        },
        {
          name: "Part 4: Salary analysis",
          goal: "Compare pay across titles and across skills.",
          steps: [
            "Drop rows without a salary and report how many remain.",
            "Compare median salary by job title.",
            "Compare median salary by skill, keeping skills with at least 10 postings.",
            "State why median is better than mean for this data."
          ],
          checkpoint: "Two pay tables exist and the median choice is explained in one sentence."
        },
        {
          name: "Part 5: Optimal skills and write-up",
          goal: "Combine demand and pay into a short recommendation.",
          steps: [
            "Join the pay table to the demand share.",
            "Keep skills above the demand cut-off of 6 percent.",
            "Plot the scatter chart and label each point.",
            "Write five findings in plain English, one per number.",
            "Finish with a two-skill recommendation and one limit of the data."
          ],
          checkpoint: "A reader who is not a data analyst can follow the notebook from top to bottom."
        }
      ],
      deliverables: [
        "A notebook called mri_skills_pay.ipynb that runs top to bottom with no errors.",
        "output/top_skills.png, output/skill_trend.png and output/pay_vs_demand.png saved at dpi 150.",
        "output/optimal_skills.csv with the final demand and pay table.",
        "Five findings written in plain English, each in one or two sentences.",
        "A README.md that states the question, the data, the method and the limits."
      ],
      rubric: [
        {
          criterion: "The question and the data are clear",
          weight: "20%",
          excellent: "The first cell says what the department needs to know and which file answers it."
        },
        {
          criterion: "The cleaning is documented",
          weight: "20%",
          excellent: "Each drop, fill or split has a short reason in a markdown cell."
        },
        {
          criterion: "The analysis answers each question",
          weight: "25%",
          excellent: "Every question has a number and a chart that a manager can read without help."
        },
        {
          criterion: "The charts are readable",
          weight: "20%",
          excellent: "Titles, axis labels and units are present, and no chart has more lines than it can show."
        },
        {
          criterion: "The recommendation is honest",
          weight: "15%",
          excellent: "The notebook names one limit of the data and does not overstate the result."
        }
      ],
      stretch: [
        "Repeat the demand analysis for one state only and compare it with the national result.",
        "Add a second grouping by work_from_home and check if remote roles pay more.",
        "Export a one-page summary image with two charts side by side."
      ]
    },

    solo: {
      id: "proj-portfolio-solo",
      title: "MRI Skills and Pay: your own angle",
      level: "Solo",
      hours: "8-10 h",
      brief:
        "You have seen the guided version on skills and pay. Now answer the same business question alone, with a different angle: what should a technologist learn to move into a senior or lead MRI role? You choose the filters. You write the code. You write the findings. No solution is given. Use the rubric below as your check. Ask for a review from a colleague who works in MRI, not from a programmer.",
      dataset: "data/mri_job_postings.csv",
      stack: ["pandas", "numpy", "matplotlib", "seaborn"],
      questions: [
        {
          q: "What separates a senior MRI role from a staff role in this data?",
          approach:
            "Compare counts, median salary, schedule_type and work_from_home for the two groups. Decide how you will define a senior role and write the rule down.",
          code: "",
          insight: ""
        },
        {
          q: "Which skills appear in senior postings but rarely in staff postings?",
          approach:
            "Explode skills. Find the skills that are much more common in one group. A share difference is clearer than a raw count here.",
          code: "",
          insight: ""
        },
        {
          q: "Does pay depend more on the job title or on the skill list?",
          approach:
            "Compare median salary by title, then by skill, then look at one title that has wide pay spread. Check the spread with min and max as well as median.",
          code: "",
          insight: ""
        },
        {
          q: "Which states show the strongest demand for MRI staff?",
          approach:
            "Count postings by job_state. Then check median salary by state, but only for states with enough postings to trust.",
          code: "",
          insight: ""
        },
        {
          q: "What is your final recommendation, and what could make it wrong?",
          approach:
            "Pick two or three skills. Support each one with a number. List two limits, such as missing salaries or a short date range.",
          code: "",
          insight: ""
        }
      ],
      parts: [
        {
          name: "Part 1: Frame the question",
          goal: "Write your own one-page brief before you touch the data.",
          steps: [
            "Write the question in one sentence.",
            "Write who would use the answer.",
            "Write the definition of a senior role that you will use.",
            "List the three numbers that would make the answer useful."
          ],
          checkpoint: "The brief fits on one screen and has no code in it."
        },
        {
          name: "Part 2: Load, check and clean",
          goal: "Prepare the postings file with your own cleaning choices.",
          steps: [
            "Load the file and report missing values.",
            "Decide what to do with missing salaries and write the reason.",
            "Split the skills string and check the result on three rows.",
            "Add any helper columns you need, such as a senior flag."
          ],
          checkpoint: "A short markdown note explains every cleaning choice."
        },
        {
          name: "Part 3: Answer the five questions",
          goal: "Produce one table or chart per question.",
          steps: [
            "Answer the questions in order and keep the code under each question.",
            "Put one sentence under each output that says what it means.",
            "Save each chart to output with dpi 150.",
            "Keep a running list of findings as you go."
          ],
          checkpoint: "Five question headings each have code, output and a sentence."
        },
        {
          name: "Part 4: Write the report",
          goal: "Turn the outputs into a short report for a hiring manager.",
          steps: [
            "Start with the answer in three sentences.",
            "Add the five findings with the number that supports each one.",
            "Add one chart that best shows the answer.",
            "Add a limits section with two honest points."
          ],
          checkpoint: "The report is at most one page and has no unexplained figures."
        },
        {
          name: "Part 5: Review and publish",
          goal: "Check the work and put it on GitHub.",
          steps: [
            "Run the notebook from the top with restart and run all.",
            "Ask an MRI colleague to read the report and note unclear parts.",
            "Fix those parts and run the notebook again.",
            "Push the repo and pin it on your profile with a one-line description."
          ],
          checkpoint: "The repo has a README, the notebook, the data link and the output folder."
        }
      ],
      deliverables: [
        "A notebook that runs top to bottom without errors.",
        "One chart per question, saved to output with clear titles.",
        "A one-page report for a hiring manager.",
        "A limits section with at least two real limits.",
        "A public GitHub repository with a README."
      ],
      rubric: [
        {
          criterion: "The angle is yours and it is clear",
          weight: "20%",
          excellent: "The brief states a question that the guided version did not answer."
        },
        {
          criterion: "The cleaning is justified",
          weight: "20%",
          excellent: "Every drop or fill has a reason that a reviewer would accept."
        },
        {
          criterion: "The numbers are correct",
          weight: "25%",
          excellent: "Counts and medians can be reproduced by hand from the CSV."
        },
        {
          criterion: "The report is readable",
          weight: "20%",
          excellent: "A non-analyst understands the answer after one read."
        },
        {
          criterion: "The limits are honest",
          weight: "15%",
          excellent: "The report names what the data cannot show."
        }
      ],
      stretch: [
        "Add a simple salary band chart with quartiles for the two title groups.",
        "Compare two states and write one sentence on what changes.",
        "Add a small table of the ten skills you would put on your own CV, with a reason for each."
      ]
    }
  },

  capstones: {
    walkthrough: [
      {
        id: "cap-dept-performance",
        title: "Capstone 1: MRI Department Performance Report",
        level: "Guided walkthrough",
        hours: "12-16 h",
        brief:
          "The radiology manager needs a monthly report for the operations meeting. The report must show how many exams each department completes, how long exams take, and how scanner downtime affects the schedule. It must also show if scanner signal quality drifts over the year. You have two files: the exam log and the scanner quality log. The manager wants one page and one table, not a pile of charts. Good work says which department to staff first and which scanner to service first.",
        dataset: "data/mri_exams.csv and data/mri_qa.csv",
        stack: ["pandas", "matplotlib", "seaborn"],
        questions: [
          {
            q: "How many exams does each department complete?",
            approach:
              "Clean the department and status text first. Keep completed exams only, then count rows per department and plot a horizontal bar chart.",
            code: "import os\nimport pandas as pd\nimport matplotlib.pyplot as plt\nimport seaborn as sns\n\nos.makedirs('output', exist_ok=True)\nplt.style.use('dark_background')\n\nexams = pd.read_csv('data/mri_exams.csv', parse_dates=['exam_date'])\nqa = pd.read_csv('data/mri_qa.csv')\n\nexams['department'] = exams['department'].str.strip().str.title()\nexams['status'] = exams['status'].str.strip().str.title()\n\nprint(exams.isna().sum())\nprint(exams['status'].value_counts())\n\ndone = exams[exams['status'] == 'Completed'].copy()\n\nby_dept = done.groupby('department').size().sort_values(ascending=False)\nprint(by_dept)\n\nfig, ax = plt.subplots(figsize=(7, 4))\nby_dept.sort_values().plot(kind='barh', ax=ax, color='#38bdf8')\nax.set_title('Completed MRI exams by department')\nax.set_xlabel('Exams')\nax.set_ylabel('')\nplt.tight_layout()\nplt.savefig('output/exams_by_department.png', dpi=150)\nplt.show()",
            insight:
              "The department with the most exams needs the most staffed scanner hours. Say the number and the share, for example: main campus holds 45 percent of completed exams."
          },
          {
            q: "How long does an exam take, by body region?",
            approach:
              "Group by body_region and take the median and the count of scan_minutes. Sort the result and keep only regions with enough exams to trust.",
            code: "time_by_region = done.groupby('body_region')['scan_minutes'].agg(\n    ['median', 'count']\n).sort_values('median')\nprint(time_by_region)\n\nfig, ax = plt.subplots(figsize=(7, 5))\ntime_by_region['median'].plot(kind='barh', ax=ax, color='#a78bfa')\nax.set_title('Median scan minutes by body region')\nax.set_xlabel('Minutes')\nax.set_ylabel('')\nplt.tight_layout()\nplt.savefig('output/time_by_region.png', dpi=150)\nplt.show()",
            insight:
              "Long protocols are the ones that break a schedule. Compare a region with the department median and name the difference in minutes. That number is the extra slot you must plan."
          },
          {
            q: "Do scanners with more downtime have longer exams?",
            approach:
              "Average downtime per scanner from the quality file. Map it into the exam table by scanner_id. Then compare mean scan time and mean downtime per scanner, and check the correlation.",
            code: "qa_by_scanner = qa.groupby('scanner_id')['downtime_hours'].mean()\ndone['downtime_hours'] = done['scanner_id'].map(qa_by_scanner)\n\nscanner_view = done.groupby('scanner_id')[[\n    'scan_minutes', 'downtime_hours'\n]].mean().round(1)\nprint(scanner_view)\n\ncorr = done['downtime_hours'].corr(done['scan_minutes'])\nprint(f'Correlation between downtime and scan time: {corr:.2f}')",
            insight:
              "A correlation near zero means downtime does not extend exam time in this data. Say that, and do not force a story. If one scanner stands out on both numbers, name it for the service ticket."
          },
          {
            q: "Does scanner signal quality drift over the year?",
            approach:
              "Make a month column from qa_month. Pivot to month by scanner with SNR as the value. Plot one line per scanner and look for a steady fall.",
            code: "qa['qa_month'] = pd.to_datetime(qa['qa_month'])\nqa['month'] = qa['qa_month'].dt.to_period('M')\n\nsnr = qa.pivot_table(\n    index='month', columns='scanner_id', values='snr'\n).sort_index()\nprint(snr.tail(4).round(1))\n\nfig, ax = plt.subplots(figsize=(9, 5))\nsnr.plot(ax=ax, linewidth=2)\nax.set_title('SNR drift by scanner')\nax.set_ylabel('Signal to noise ratio')\nax.set_xlabel('Month')\nplt.tight_layout()\nplt.savefig('output/snr_drift.png', dpi=150)\nplt.show()",
            insight:
              "A fall of more than a few points over several months is a reason to call service. One bad month is noise. Write the scanner name and the size of the change."
          },
          {
            q: "What does the one-page summary say?",
            approach:
              "Build one summary table with exams, median minutes and mean patient score per department. Export it and write four findings.",
            code: "summary = pd.DataFrame({\n    'exams': done.groupby('department').size(),\n    'median_minutes': done.groupby('department')['scan_minutes'].median(),\n    'mean_score': done.groupby('department')['patient_score'].mean(),\n}).round(1)\n\nsummary.to_csv('output/department_summary.csv')\nprint(summary)",
            insight:
              "Write the report in this order: volume, time, quality, action. One action per finding. Keep it to one page so the manager reads it before the meeting ends."
          }
        ],
        parts: [
          {
            name: "Part 1: Load and clean both files",
            goal: "Get one clean exam table and one clean scanner table.",
            steps: [
              "Load both CSVs and parse the date columns.",
              "Standardise the department and status text with strip and title.",
              "Check missing values in patient_score and contrast_used.",
              "Keep completed exams for the analysis and report how many you dropped."
            ],
            checkpoint: "Both tables load with no errors and the dropped row count is written down."
          },
          {
            name: "Part 2: Volume and time",
            goal: "Show the load per department and the time per body region.",
            steps: [
              "Count completed exams per department and save the chart.",
              "Take the median scan minutes per body region and save the chart.",
              "Compare each region with the department median.",
              "Write one sentence per chart."
            ],
            checkpoint: "Two charts exist and each has a written sentence under it."
          },
          {
            name: "Part 3: Join the scanner quality data",
            goal: "Link downtime to the exams on each scanner.",
            steps: [
              "Average downtime per scanner from the quality table.",
              "Map that value into the exam table by scanner_id.",
              "Report mean scan time and mean downtime per scanner.",
              "Check the correlation and write what it does and does not show."
            ],
            checkpoint: "The joined table has no new missing values from the map."
          },
          {
            name: "Part 4: Signal quality drift",
            goal: "Find any scanner with a falling SNR.",
            steps: [
              "Make a month column from qa_month.",
              "Pivot month by scanner with SNR as the value.",
              "Plot one line per scanner and save the chart.",
              "Name the scanner with the largest fall, if one exists."
            ],
            checkpoint: "The drift chart covers the full year for every scanner."
          },
          {
            name: "Part 5: The one-page report",
            goal: "Put the numbers into a short report a manager can act on.",
            steps: [
              "Build the department summary table and export it as CSV.",
              "Write four findings: volume, time, quality, action.",
              "Add the two charts that best support the findings.",
              "Add a limits line: missing scores, one year of data, no staff hours."
            ],
            checkpoint: "The report fits on one page and every finding has a number."
          }
        ],
        deliverables: [
          "A notebook called dept_performance.ipynb that runs top to bottom.",
          "output/exams_by_department.png, output/time_by_region.png and output/snr_drift.png.",
          "output/department_summary.csv.",
          "A one-page report with four findings and one action each.",
          "A short data dictionary for both files."
        ],
        rubric: [
          {
            criterion: "Both files are joined correctly",
            weight: "25%",
            excellent: "The scanner link uses scanner_id and no row is lost or duplicated."
          },
          {
            criterion: "The cleaning is visible",
            weight: "20%",
            excellent: "Text fixes and dropped rows are shown and explained."
          },
          {
            criterion: "The report answers the manager",
            weight: "25%",
            excellent: "Each finding ends in an action for staffing or service."
          },
          {
            criterion: "The charts are readable on one page",
            weight: "20%",
            excellent: "Two charts, large fonts, clear titles and units."
          },
          {
            criterion: "The limits are stated",
            weight: "10%",
            excellent: "The report names what the data cannot prove."
          }
        ],
        stretch: [
          "Add a weekday versus weekend comparison of exam volume.",
          "Add a simple four-week moving average to the volume chart.",
          "Add exam status as a second view: cancelled and no-show rates by department."
        ]
      },
      {
        id: "cap-contrast-audit",
        title: "Capstone 2: Contrast Safety Audit",
        level: "Guided walkthrough",
        hours: "10-14 h",
        brief:
          "The lead technologist must review contrast use for the year. The questions are simple: who gets contrast, how long do those exams take, and do those patients report a lower experience score? You must also list exams that need a follow-up check: older patients with contrast and a low score. Your output is a report table and a short list of exams to review. This is the kind of audit a department can repeat each quarter.",
        dataset: "data/mri_exams.csv",
        stack: ["pandas", "matplotlib", "seaborn"],
        questions: [
          {
            q: "What share of exams uses contrast?",
            approach:
              "Make contrast_used a true or false value with a map. Then take the mean, which gives the share, and count both groups.",
            code: "import os\nimport pandas as pd\nimport matplotlib.pyplot as plt\nimport seaborn as sns\n\nos.makedirs('output', exist_ok=True)\nplt.style.use('dark_background')\n\nexams = pd.read_csv('data/mri_exams.csv', parse_dates=['exam_date'])\n\nexams['status'] = exams['status'].str.strip().str.title()\nexams['contrast_used'] = exams['contrast_used'].astype(str).str.lower()\nexams['contrast_used'] = exams['contrast_used'].map(\n    {'true': True, 'false': False, 'yes': True, 'no': False,\n     '1': True, '0': False}\n)\n\ndone = exams[exams['status'] == 'Completed'].copy()\nshare = done['contrast_used'].mean() * 100\nprint(f'Contrast used in {share:.1f} percent of completed exams')\nprint(done['contrast_used'].value_counts())",
            insight:
              "State the share as one number. A share above the department target is a staffing signal, because contrast exams need more technologist time."
          },
          {
            q: "Which age bands receive contrast most often?",
            approach:
              "Cut patient_age into bands with pd.cut. Group by band and take the mean of the contrast flag, which is the share in that band.",
            code: "bins = [0, 18, 40, 60, 75, 120]\nlabels = ['0-17', '18-39', '40-59', '60-74', '75+']\nexams['age_band'] = pd.cut(exams['patient_age'], bins=bins, labels=labels)\ndone = exams[exams['status'] == 'Completed'].copy()\n\nband = done.groupby('age_band')['contrast_used'].mean() * 100\nprint(band.round(1))\n\nfig, ax = plt.subplots(figsize=(7, 4))\nband.plot(kind='bar', ax=ax, color='#38bdf8')\nax.set_title('Contrast use by age band')\nax.set_ylabel('Percent of exams with contrast')\nax.set_xlabel('Age band')\nplt.xticks(rotation=0)\nplt.tight_layout()\nplt.savefig('output/contrast_by_age.png', dpi=150)\nplt.show()",
            insight:
              "An older band with a high share needs a clear screening process and enough staff for IV access. Say the band and the share, not just the chart."
          },
          {
            q: "Do contrast exams take longer?",
            approach:
              "Compare median scan minutes for the two groups. Median is better than mean because a few long exams pull the mean up.",
            code: "minutes = done.groupby('contrast_used')['scan_minutes'].agg(\n    ['median', 'mean', 'count']\n).round(1)\nprint(minutes)\n\ngroups = [\n    done[done['contrast_used'] == False]['scan_minutes'],\n    done[done['contrast_used'] == True]['scan_minutes'],\n]\nfig, ax = plt.subplots(figsize=(6, 5))\nax.boxplot(groups, labels=['No contrast', 'Contrast'])\nax.set_title('Scan minutes with and without contrast')\nax.set_ylabel('Minutes')\nplt.tight_layout()\nplt.savefig('output/contrast_scan_time.png', dpi=150)\nplt.show()",
            insight:
              "The difference in median minutes is the extra slot time you must book for a contrast exam. Keep it as a whole number for the schedule."
          },
          {
            q: "Is the patient score lower for contrast exams?",
            approach:
              "Group by the contrast flag and take the mean and count of patient_score. Report how many rows have no score, because missing scores can change the answer.",
            code: "score = done.groupby('contrast_used')['patient_score'].agg(\n    ['mean', 'count']\n).round(2)\nprint(score)\nprint('Missing scores:', done['patient_score'].isna().sum())\n\nfig, ax = plt.subplots(figsize=(6, 4))\ndone.groupby('contrast_used')['patient_score'].mean().plot(\n    kind='bar', ax=ax, color='#a78bfa'\n)\nax.set_title('Mean patient score by contrast use')\nax.set_ylabel('Score (1 to 5)')\nax.set_xticklabels(['No contrast', 'Contrast'], rotation=0)\nplt.tight_layout()\nplt.savefig('output/contrast_score.png', dpi=150)\nplt.show()",
            insight:
              "A small gap is not a safety problem. Say the size of the gap and the share of missing scores. Do not claim a cause from a group mean."
          },
          {
            q: "Which exams need a follow-up check?",
            approach:
              "Filter completed contrast exams for age 70 and over with a score of 3 or lower. Sort by score and export the short list.",
            code: "flag = done[\n    (done['contrast_used'] == True)\n    & (done['patient_age'] >= 70)\n    & (done['patient_score'] <= 3)\n]\n\ncols = ['exam_id', 'exam_date', 'body_region',\n        'patient_age', 'patient_score']\nprint(flag[cols].sort_values('patient_score').head(20))\nflag[cols].to_csv('output/contrast_followups.csv', index=False)\nprint('Rows to review:', len(flag))",
            insight:
              "The list is for a person, not for a chart. Keep it short, sort it by score, and give a reason for each row in the report. These are flags, not findings of harm."
          },
          {
            q: "What goes in the quarterly report table?",
            approach:
              "Group by body_region and contrast_used with named aggregations. Export the table and add one recommended action.",
            code: "report = done.groupby(['body_region', 'contrast_used']).agg(\n    exams=('exam_id', 'size'),\n    median_minutes=('scan_minutes', 'median'),\n    mean_score=('patient_score', 'mean'),\n).round(1)\n\nreport.to_csv('output/contrast_report.csv')\nprint(report)",
            insight:
              "The table is the audit record. Keep the same rows and columns next quarter so the numbers compare. State one action: change the screening step, book more time, or add staff for IV access."
          }
        ],
        parts: [
          {
            name: "Part 1: Load and define contrast",
            goal: "Turn the contrast column into a clean true or false value.",
            steps: [
              "Load the exam file and parse the date.",
              "Inspect the raw values of contrast_used.",
              "Map text values to true and false and check for unmatched values.",
              "Keep completed exams and report the share with contrast."
            ],
            checkpoint: "The contrast column has only True and False values, and the share is printed."
          },
          {
            name: "Part 2: Who gets contrast",
            goal: "Show contrast use by age band.",
            steps: [
              "Cut patient_age into five bands with labels.",
              "Group by band and take the mean of the contrast flag.",
              "Plot the share per band and save the chart.",
              "Name the band with the highest share."
            ],
            checkpoint: "Every age band has a non-zero count, or the gap is explained."
          },
          {
            name: "Part 3: Time and score",
            goal: "Compare exam time and patient score between the two groups.",
            steps: [
              "Compare median and mean scan minutes for both groups.",
              "Draw a box plot of scan minutes for both groups.",
              "Compare mean patient score for both groups.",
              "Report the number of missing scores."
            ],
            checkpoint: "Both comparisons show a count next to the average."
          },
          {
            name: "Part 4: Follow-up list",
            goal: "Produce a short list of exams for a person to review.",
            steps: [
              "Filter contrast exams for age 70 and over with a score of 3 or lower.",
              "Sort by score and keep the useful columns.",
              "Export the list as CSV, not as a screenshot.",
              "State that the list is a flag, not proof of harm."
            ],
            checkpoint: "The CSV opens in Excel with one header row."
          },
          {
            name: "Part 5: Report table and action",
            goal: "Close the audit with one table and one action.",
            steps: [
              "Build the body region by contrast table with named aggregations.",
              "Export the table as CSV.",
              "Write three findings and one recommended action.",
              "Add the limits: missing scores, one year of data and no clinical notes."
            ],
            checkpoint: "The report table can be compared with next quarter without changes."
          }
        ],
        deliverables: [
          "A notebook called contrast_audit.ipynb that runs top to bottom.",
          "output/contrast_by_age.png, output/contrast_scan_time.png and output/contrast_score.png.",
          "output/contrast_followups.csv with the exams to review.",
          "output/contrast_report.csv as the audit table.",
          "A half-page summary with three findings, one action and the limits."
        ],
        rubric: [
          {
            criterion: "The contrast column is clean",
            weight: "20%",
            excellent: "Every raw value maps to True or False, and unmatched values are listed."
          },
          {
            criterion: "The age bands are correct",
            weight: "15%",
            excellent: "The bands do not overlap and cover all ages in the file."
          },
          {
            criterion: "The comparison is fair",
            weight: "25%",
            excellent: "Counts and missing values sit next to every average."
          },
          {
            criterion: "The follow-up list is usable",
            weight: "20%",
            excellent: "The CSV lists exam_id, date, region, age and score, sorted by score."
          },
          {
            criterion: "The action is clear and safe",
            weight: "20%",
            excellent: "The summary names one action and does not claim harm from the data."
          }
        ],
        stretch: [
          "Repeat the audit for one department only and compare with the whole site.",
          "Add a quarter column and check if contrast use moves across the year.",
          "Add the technologist level and check if contrast exams cluster with one level."
        ]
      }
    ],

    solo: [
      {
        id: "cap-solo-utilization",
        title: "Capstone 3: Scanner Utilization and Weekend Load",
        level: "Solo",
        hours: "10-14 h",
        brief:
          "The manager thinks weekend MRI is underused and weekday afternoon MRI is overbooked. You must test that claim with the exam log. Build the case, then give one staffing recommendation for the next roster. No code is given. You choose the grouping, the charts and the definition of load. A reviewer will check that your numbers can be rebuilt from the CSV.",
        dataset: "data/mri_exams.csv",
        stack: ["pandas", "matplotlib", "seaborn"],
        questions: [
          {
            q: "How does exam volume change by day of week?",
            approach:
              "Make a weekday column from exam_date. Count completed exams per day and per weekday. Decide whether to show raw counts or an average per day.",
            code: "",
            insight: ""
          },
          {
            q: "How does exam volume change by hour or by time block?",
            approach:
              "The file has no clock time. Decide how to handle that. One option is to use scan minutes to estimate block load. Another is to state the limit and use day of week only.",
            code: "",
            insight: ""
          },
          {
            q: "Which body regions carry the weekend load?",
            approach:
              "Filter weekend exams and compare the body region mix with weekdays. Use a share, not a count, so the smaller weekend volume does not hide the mix.",
            code: "",
            insight: ""
          },
          {
            q: "Is the scan time per exam different on weekends?",
            approach:
              "Compare median scan minutes for weekday and weekend. Check the count in each group before you trust the gap.",
            code: "",
            insight: ""
          },
          {
            q: "What roster change do you recommend?",
            approach:
              "Turn two or three numbers into one action, such as a staff shift, a protocol change or a booking rule. State the risk of the change.",
            code: "",
            insight: ""
          }
        ],
        parts: [
          {
            name: "Part 1: Define load",
            goal: "Write your own definition of scanner load before you analyze.",
            steps: [
              "Write what load means for your scanner room: exams, minutes or staffed hours.",
              "Write the weekday and weekend split you will use.",
              "List the columns you need and the columns you do not have.",
              "State how the missing time column changes your plan."
            ],
            checkpoint: "The definition of load is one paragraph and it names the limits."
          },
          {
            name: "Part 2: Build the volume views",
            goal: "Show volume by weekday and by body region.",
            steps: [
              "Clean text columns and keep completed exams.",
              "Add a weekday column and count exams per weekday.",
              "Build the weekend body region mix and compare it with weekdays.",
              "Save each chart with a title, an axis label and units."
            ],
            checkpoint: "Two charts exist and each has a written sentence under it."
          },
          {
            name: "Part 3: Compare time and load",
            goal: "Check if weekend exams are faster, slower or the same.",
            steps: [
              "Compare median scan minutes for the two groups.",
              "Report the count in each group.",
              "Check for outliers and say what you did with them.",
              "Write one sentence on what the numbers support."
            ],
            checkpoint: "A reviewer can point to the table behind every claim."
          },
          {
            name: "Part 4: Make the case",
            goal: "Write a one-page brief with one recommendation.",
            steps: [
              "Start with the claim you tested and the answer.",
              "Add three numbers that support the answer.",
              "Add one chart.",
              "Add the risk of the change and one way to check it next quarter."
            ],
            checkpoint: "The brief fits on one page and has one clear action."
          }
        ],
        deliverables: [
          "A notebook called scanner_load.ipynb that runs top to bottom.",
          "Two charts saved to output at dpi 150.",
          "A one-page brief with one staffing recommendation.",
          "A limits section that names the missing clock time.",
          "A short note on how to check the result next quarter."
        ],
        rubric: [
          {
            criterion: "The definition of load is clear",
            weight: "20%",
            excellent: "The brief says exactly what counts as load and why."
          },
          {
            criterion: "The comparisons use shares",
            weight: "20%",
            excellent: "Weekend and weekday mixes are compared as shares, not counts."
          },
          {
            criterion: "The numbers are correct",
            weight: "25%",
            excellent: "A reviewer can rebuild the tables from the CSV with the code shown."
          },
          {
            criterion: "The recommendation is specific",
            weight: "25%",
            excellent: "The brief names a shift, a day and a room, not a general wish."
          },
          {
            criterion: "The gap in the data is stated",
            weight: "10%",
            excellent: "The brief says that clock time is missing and how that limits the result."
          }
        ],
        stretch: [
          "Add month to the weekday view and look for a seasonal pattern.",
          "Compare cancelled and no-show rates on weekdays and weekends.",
          "Add a chart of scan minutes per department for the same period."
        ]
      },
      {
        id: "cap-solo-protocol-time",
        title: "Capstone 4: Protocol Time Savings for Knee and Brain MRI",
        level: "Solo",
        hours: "10-12 h",
        brief:
          "The department wants to add two exam slots a day without new scanners. The lead asks you to look at knee and brain MRI first. Your job is to show where time goes, which cases run long, and whether the long cases share a feature such as contrast, age or technologist level. Then propose one protocol change and estimate the minutes it frees in a week. No code is given. Your estimate must show its arithmetic.",
        dataset: "data/mri_exams.csv",
        stack: ["pandas", "matplotlib", "seaborn"],
        questions: [
          {
            q: "What is the time distribution for knee and brain MRI?",
            approach:
              "Filter the two body regions. Show median, minimum, maximum and the 90th percentile of scan minutes. A box plot works well here.",
            code: "",
            insight: ""
          },
          {
            q: "Which exams run long?",
            approach:
              "Define a long exam, for example above the 75th percentile for its region. Count long exams per region and per department.",
            code: "",
            insight: ""
          },
          {
            q: "Do long exams share a feature?",
            approach:
              "Compare the long group with the rest on contrast_used, age band, sequence_count and tech_level. Use shares, not counts.",
            code: "",
            insight: ""
          },
          {
            q: "How much time would one change free?",
            approach:
              "Pick one change, such as a faster sequence set or better contrast prep. Estimate the minutes saved per exam and multiply by the number of exams in a week. Show each step.",
            code: "",
            insight: ""
          },
          {
            q: "How would you prove the change worked?",
            approach:
              "Name the metric, the period before and the period after, and the number of exams you need to trust the result.",
            code: "",
            insight: ""
          }
        ],
        parts: [
          {
            name: "Part 1: Scope and baseline",
            goal: "Set the region filter and record the baseline numbers.",
            steps: [
              "Filter knee and brain exams and report the count in each group.",
              "Report median, min, max and the 90th percentile of scan minutes.",
              "Save a box plot of the two regions.",
              "Write the baseline in one sentence."
            ],
            checkpoint: "The baseline numbers are written down before any change is proposed."
          },
          {
            name: "Part 2: Find the long exams",
            goal: "Name the long cases by a rule, not by eye.",
            steps: [
              "Set a rule for a long exam and write it down.",
              "Count long exams per region and per department.",
              "Check the rule against a few real rows.",
              "Save a chart of the long exam share."
            ],
            checkpoint: "The rule is written in one sentence and can be applied again."
          },
          {
            name: "Part 3: Compare long and normal exams",
            goal: "Test whether long exams share a feature.",
            steps: [
              "Compare the long group with the rest on four features.",
              "Use shares for contrast and technologist level.",
              "Report the counts in each group.",
              "State which feature looks linked and which does not."
            ],
            checkpoint: "Each feature has a number and a short note."
          },
          {
            name: "Part 4: Estimate and propose",
            goal: "Turn the finding into a saving in minutes per week.",
            steps: [
              "Pick one change and state its assumed saving per exam.",
              "Multiply by the weekly exam count for the region.",
              "Show the sum and the new number of slots per week.",
              "Add the risk and how you would check the result."
            ],
            checkpoint: "The estimate shows every step of arithmetic."
          }
        ],
        deliverables: [
          "A notebook called protocol_time.ipynb that runs top to bottom.",
          "A box plot of scan minutes for knee and brain MRI, saved to output.",
          "A table of long exam share by region and department.",
          "A one-page proposal with the arithmetic for the time saving.",
          "A measurement plan for before and after the change."
        ],
        rubric: [
          {
            criterion: "The baseline is complete",
            weight: "20%",
            excellent: "Count, median, max and 90th percentile are shown for both regions."
          },
          {
            criterion: "The long exam rule is clear",
            weight: "20%",
            excellent: "The rule uses a percentile or a set threshold and is applied to all rows."
          },
          {
            criterion: "The comparison is fair",
            weight: "20%",
            excellent: "Shares and counts are shown together for every feature."
          },
          {
            criterion: "The estimate is transparent",
            weight: "25%",
            excellent: "Any reader can repeat the multiplication and get the same minutes."
          },
          {
            criterion: "The plan can be checked",
            weight: "15%",
            excellent: "The plan names the metric, the periods and the sample size."
          }
        ],
        stretch: [
          "Repeat the estimate for spine exams and compare with knee and brain.",
          "Add sequence_count to the time analysis and check the link.",
          "Add a small chart of minutes saved per week for three different assumptions."
        ]
      }
    ]
  }
};
