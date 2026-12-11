/* The full lesson order of Luke Barousse's course, mapped to this bootcamp. */

window.OUTLINE = {
  source: {
    name: "Python for Data Analytics",
    author: "Luke Barousse",
    course: "https://www.lukebarousse.com/python",
    repo: "https://github.com/lukebarousse/Python_Data_Analytics_Course"
  },
  chapters: [
    {
      id: "ch1",
      title: "Chapter 1: Python Basics",
      subtitle: "Variables, data types, collections, loops, functions, classes, NumPy, Pandas and Matplotlib.",
      weekLabel: "Weeks 1 and 2",
      items: [
        { n: "01", name: "Getting Started", file: "01_Getting_Started.ipynb", week: 1, lesson: "w1l1", note: "Setup, notebooks, first cell" },
        { n: "02.1", name: "Python Terms", file: "02.1_Python_Terms.ipynb", week: 1, lesson: "w1l1", note: "Syntax, comments, names" },
        { n: "02", name: "Variables", file: "02_Variables.ipynb", week: 1, lesson: "w1l2", note: "" },
        { n: "03", name: "Data Types", file: "03_Data_Types.ipynb", week: 1, lesson: "w1l3", note: "" },
        { n: "04", name: "Strings", file: "04_Strings.ipynb", week: 1, lesson: "w1l4", note: "" },
        { n: "05", name: "String Formatting", file: "05_String_Formatting.ipynb", week: 1, lesson: "w1l4", note: "" },
        { n: "06", name: "Operators Part 1", file: "06_Operators_Part_1.ipynb", week: 1, lesson: "w1l5", note: "" },
        { n: "07", name: "Conditional Statements", file: "07_Conditional_Statements.ipynb", week: 1, lesson: "w1l6", note: "" },
        { n: "08", name: "Lists", file: "08_Lists.ipynb", week: 1, lesson: "w1l7", note: "" },
        { n: "09", name: "Dictionaries", file: "09_Dictionaries.ipynb", week: 1, lesson: "w1l8", note: "" },
        { n: "10", name: "Sets", file: "10_Sets.ipynb", week: 1, lesson: "w1l8", note: "" },
        { n: "11", name: "Tuples", file: "11_Tuples.ipynb", week: 1, lesson: "w1l8", note: "" },
        { n: "12", name: "Operators Part 2", file: "12_Operators_Part_2.ipynb", week: 1, lesson: "w1l5", note: "" },
        { n: "13", name: "Loops", file: "13_Loops.ipynb", week: 1, lesson: "w1l9", note: "" },
        { n: "14", name: "List Comprehensions", file: "14_List_Comprehensions.ipynb", week: 1, lesson: "w1l10", note: "" },
        { n: "15", name: "Exercise: Basics", file: "15_Exercise_Basics.ipynb", week: 1, lesson: null, note: "Week 1 practice set" },
        { n: "16", name: "Functions", file: "16_Functions.ipynb", week: 2, lesson: "w2l1", note: "" },
        { n: "17", name: "Lambda", file: "17_Lambda.ipynb", week: 2, lesson: "w2l2", note: "" },
        { n: "18", name: "Modules", file: "18_Modules.ipynb", week: 2, lesson: "w2l3", note: "" },
        { n: "19", name: "Exercise: Python Library", file: "19_Exercise_Python_Library.ipynb", week: 2, lesson: "w2l9", note: "Checkpoint lesson" },
        { n: "20", name: "Library", file: "20_Library.ipynb", week: 2, lesson: "w2l3", note: "" },
        { n: "21", name: "Classes", file: "21_Classes.ipynb", week: 2, lesson: "w2l4", note: "" },
        { n: "22", name: "NumPy", file: "22_NumPy.ipynb", week: 2, lesson: "w2l5", note: "" },
        { n: "23", name: "Pandas Intro", file: "23_Pandas_Intro.ipynb", week: 2, lesson: "w2l6", note: "" },
        { n: "24", name: "Pandas Inspection", file: "24_Pandas_Inspection.ipynb", week: 2, lesson: "w2l7", note: "" },
        { n: "25", name: "Pandas Cleaning", file: "25_Pandas_Cleaning.ipynb", week: 2, lesson: "w2l8", note: "" },
        { n: "26", name: "Pandas Analysis", file: "26_Pandas_Analysis.ipynb", week: 2, lesson: "w2l9", note: "" },
        { n: "27", name: "Exercise: Pandas Basics", file: "27_Exercise_Pandas_Basics.ipynb", week: 2, lesson: "w2l9", note: "Checkpoint lesson" },
        { n: "28", name: "Matplotlib Intro", file: "28_Matplotlib_Intro.ipynb", week: 3, lesson: "w3l1", note: "" },
        { n: "29", name: "Matplotlib Plotting", file: "29_Matplotlib_Plotting.ipynb", week: 3, lesson: "w3l2", note: "" },
        { n: "30", name: "Matplotlib Labeling", file: "30_Matplotlib_Labeling.ipynb", week: 3, lesson: "w3l3", note: "" },
        { n: "31", name: "Matplotlib Pandas Plotting", file: "31_Matplotlib_Pandas_Plotting.ipynb", week: 3, lesson: "w3l4", note: "" },
        { n: "32", name: "Exercise: Matplotlib Basics", file: "32_Exercise_Matplotlib_Basics.ipynb", week: 3, lesson: null, note: "Week 3 practice set" }
      ]
    },
    {
      id: "ch2",
      title: "Chapter 2: Advanced Python",
      subtitle: "Advanced Pandas for cleaning, reshaping, joining and exporting, then report-quality charts with Matplotlib and Seaborn.",
      weekLabel: "Weeks 3 and 4",
      items: [
        { n: "01", name: "Pandas Accessing Data", file: "01_Pandas_Accessing_Data.ipynb", week: 3, lesson: "w3l5", note: "" },
        { n: "02", name: "Pandas Data Cleaning", file: "02_Pandas_Data_Cleaning.ipynb", week: 3, lesson: "w3l6", note: "Cleaning drills in week 3" },
        { n: "03", name: "Pandas Data Management", file: "03_Pandas_Data_Management.ipynb", week: 3, lesson: "w3l6", note: "" },
        { n: "04", name: "Pandas Pivot Tables", file: "04_Pandas_Pivot_Tables.ipynb", week: 3, lesson: "w3l7", note: "" },
        { n: "05", name: "Pandas Index Management", file: "05_Pandas_Index_Management.ipynb", week: 3, lesson: "w3l6", note: "" },
        { n: "06", name: "Exercise: Job Demand", file: "06_Exercise_Job_Demand.ipynb", week: 3, lesson: null, note: "Week 3 practice set" },
        { n: "07", name: "Pandas Merge DataFrames", file: "07_Pandas_Merge_DataFrames.ipynb", week: 3, lesson: "w3l8", note: "" },
        { n: "08", name: "Pandas Concat DataFrames", file: "08_Pandas_Concat_DataFrames.ipynb", week: 3, lesson: "w3l8", note: "" },
        { n: "09", name: "Pandas Exporting Data", file: "09_Pandas_Exporting_Data.ipynb", week: 3, lesson: "w3l9", note: "" },
        { n: "10", name: "Pandas Applying Functions", file: "10_Pandas_Applying_Functions.ipynb", week: 3, lesson: "w3l9", note: "" },
        { n: "11", name: "Pandas Explode", file: "11_Pandas_Explode.ipynb", week: 3, lesson: "w3l9", note: "" },
        { n: "12", name: "Exercise: Trending Skills", file: "12_Exercise_Trending_Skills.ipynb", week: 3, lesson: null, note: "Week 3 practice set" },
        { n: "13", name: "Matplotlib Format Charts", file: "13_Matplotlib_Format_Charts.ipynb", week: 4, lesson: "w4l1", note: "" },
        { n: "14", name: "Matplotlib Pie Plots", file: "14_Matplotlib_Pie_Plots.ipynb", week: 4, lesson: "w4l2", note: "" },
        { n: "15", name: "Matplotlib Scatter Plots", file: "15_Matplotlib_Scatter_Plots.ipynb", week: 4, lesson: "w4l3", note: "" },
        { n: "16", name: "Matplotlib Advanced Customization", file: "16_Matplotlib_Advanced_Customization.ipynb", week: 4, lesson: "w4l4", note: "" },
        { n: "17", name: "Matplotlib Histograms", file: "17_Matplotlib_Histograms.ipynb", week: 4, lesson: "w4l5", note: "" },
        { n: "18", name: "Matplotlib Box Plots", file: "18_Matplotlib_Box_Plots.ipynb", week: 4, lesson: "w4l6", note: "" },
        { n: "19", name: "Exercise: Skill Pay Analysis", file: "19_Exercise_Skill_Pay_Analysis.ipynb", week: 4, lesson: null, note: "Week 4 practice set" },
        { n: "20", name: "Seaborn Intro", file: "20_Seaborn_Intro.ipynb", week: 4, lesson: "w4l7", note: "" }
      ]
    },
    {
      id: "ch3",
      title: "Chapter 3: Project Build",
      subtitle: "Luke's guided project: investigating top skills in data science, from first load to the final insight.",
      weekLabel: "Week 4",
      items: [
        { n: "1", name: "EDA Intro", file: "1_EDA_Intro.ipynb", week: 4, lesson: "w4l8", note: "Guided and solo portfolio versions" },
        { n: "2", name: "Skill Demand", file: "2_Skill_Demand.ipynb", week: 4, lesson: "w4l8", note: "" },
        { n: "3", name: "Skills Trend", file: "3_Skills_Trend.ipynb", week: 4, lesson: "w4l8", note: "" },
        { n: "4", name: "Salary Analysis", file: "4_Salary_Analysis.ipynb", week: 4, lesson: "w4l9", note: "" },
        { n: "5", name: "Optimal Skills", file: "5_Optimal_Skills.ipynb", week: 4, lesson: "w4l9", note: "" }
      ]
    }
  ]
};
