I have a fun task for you to complete today!

I had an old portfolio website that I made a few years ago to show off some of my accomplishments. but the site is now old and does not look great. I would like you to help me design it from the ground up. 

We are going to use a yaml file as the source of truth for this website it is going to live at /static/data.yaml

We are going to build this website using the following tools:
Flask - backend for serving pages and data via api
html - base template and pages for different data
Javascript - interactive components and features on the site
css - nice looking styling and view

Frontend Stack:
Vanilla HTML + CSS + Three.js + GSAP ScrollTrigger

Backend Stack:
python - Flask

```
profile:
  About_Me: >
    I am a passionate software engineer with a love for building scalable,
    user‑centric solutions. With over three years of professional experience in
    full‑stack development, I thrive in fast‑paced, collaborative environments
    where I can blend clean code practices with innovative problem solving.

    Outside of coding, I enjoy mentoring junior developers, exploring the outdoors
    on my mountain bike, and volunteering to teach introductory programming to
    students in underserved communities. I am constantly learning new technologies
    and staying up‑to‑date with industry trends to deliver impactful products.

    My goal is to continue growing as a technical leader, contributing to open‑source
    projects, and creating software that simplifies everyday challenges for users.
  
  Education:
    - institution: "University of Example"
      degree: "Bachelor of Science"
      field_of_study: "Computer Science"
      start_date: "2015-09"          # YYYY-MM
      end_date: "2019-05"            # YYYY-MM
      gpa: "3.8"                     # Optional
      honors: "Summa Cum Laude"      # Optional
      coursework:
        - "Data Structures"
        - "Algorithms"
        - "Operating Systems"
      extracurriculars:
        - "President, Computer Science Club"
      thesis_title: "Optimizing Graph Traversal"  # Optional
      advisor: "Dr. Jane Doe"           # Optional

  Professional_Experience:
    - company: "Tech Solutions Inc."
      title: "Software Engineer"
      location: "New York, NY"
      start_date: "2020-06"          # YYYY-MM
      end_date: "2023-08"            # YYYY-MM or "Present"
      responsibilities:
        - "Designed and implemented RESTful APIs in Node.js."
        - "Collaborated with product managers to define feature requirements."
        - "Mentored 2 junior developers."
      achievements:
        - "Reduced API response time by 35% through caching."
        - "Authored a library that is now used by 5+ internal teams."
      technologies:
        - "Node.js"
        - "Express"
        - "PostgreSQL"
        - "Docker"

    - company: "Data Analytics Corp."
      title: "Data Analyst Intern"
      location: "San Francisco, CA"
      start_date: "2018-06"
      end_date: "2018-08"
      responsibilities:
        - "Cleaned and visualized sales data using Python."
        - "Created dashboards in Tableau."
      achievements:
        - "Identified a sales trend that increased revenue by 12%."
      tools:
        - "Python"
        - "Pandas"
        - "Tableau"

  Hobbies:
    # List personal interests or activities that demonstrate soft skills
    - name: "Mountain Biking"
      description: "Exploring trails across the Pacific Northwest; competitive in local events."
    - name: "Volunteer Coding Instructor"
      description: "Teach introductory programming to underprivileged youth at the Community Center."
    - name: "Travel"
      description: "Visited 15 countries; interested in cultural exchange and language learning."

  Personal_Projects:
    # One entry per significant personal project
    - name: "Open Source Contribution Platform"
      description: "A web app that aggregates open source projects needing contributors."
      start_date: "2021-03"
      end_date: "2021-12"
      role: "Lead Developer"
      responsibilities:
        - "Architected the backend API using Django."
        - "Implemented a real‑time notification system."
        - "Designed responsive UI with React."
      achievements:
        - "Attracted 200+ contributors within the first month."
        - "Earned a feature on the Django Awesome list."
      technologies:
        - "Python"
        - "Django"
        - "React"
        - "PostgreSQL"
      repository: "https://github.com/yourusername/opensource-platform"
      live_demo: "https://opensource-platform.example.com"

    - name: "Personal Finance Tracker"
      description: "Desktop app that helps users track expenses and budgets."
      start_date: "2020-01"
      end_date: "2020-04"
      role: "Solo Developer"
      technologies:
        - "Electron"
        - "Node.js"
        - "SQLite"
      repository: "https://github.com/yourusername/finance-tracker"

```

Attached, is what the data is going to look like that we are going to read in. this is not a strict format however. any list in this yaml could be any size length.

I need this to be adaptable to multiple different kinds of projects, experiences and display information. This is going to be the main content that we are displaying.

Website design:
frontend:
I want to have a website site where you fly around within the solar system with each planet being one of the sections of my portfolio/resume. 
The way that this would work is that when we start we zoom into the first planet and display the. 
We would scroll through the content on that planed until we get to the end then we would blast off to another planet, read that content and continue until the end.
The planed should be spinning with the scroll of the mouse as the user looks at the content. the content should be overlayed over the planet. 
this process should be fully reversable so you should be able to scroll forward and backward and the animation will play the whole time in both directions.
make sure that you store the requests that are made to the backend so that you dont need to make repeated requests every time. 

backend:
I would like you to build endpoints for each of the relevant sections. you can read the data from the yaml file using pyyaml and then just have an endpoint that serves the differnt sections. this way each of the pages will have its own request. please put all of the request api endpoints into a blueprint.


Please make sure that you utilize best practices and coding standards when creating this site. it is a pretty simple site from a functionality perspective but the front end needs to look nice neat and polished so that the people viewing it understand the professionalism of the resume. Please begin once you have planned out all of the features endpoints and functionality of the site.