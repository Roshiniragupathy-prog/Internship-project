const courseData = {
  "Student|Cloud Computing": [
    { title: "AWS Cloud Practitioner", link: "https://aws.amazon.com/training/course-descriptions/cloud-practitioner/" },
    { title: "Google Cloud Fundamentals", link: "https://www.cloudskillsboost.google/course_templates/1" },
    { title: "Azure for Beginners", link: "https://learn.microsoft.com/en-us/training/paths/azure-fundamentals/" }
  ],
  "Student|Project Management": [
    { title: "Introduction to Agile", link: "https://www.coursera.org/learn/agile-meets-design-thinking" },
    { title: "Project Planning for Students", link: "https://www.udemy.com/course/project-management-basics/" },
    { title: "Scrum Basics", link: "https://www.scrumstudy.com/Scrum-Fundamentals-Certified.asp" }
  ],
  "Student|DevOps": [
    { title: "Git & GitHub Essentials", link: "https://www.udacity.com/course/version-control-with-git--ud123" },
    { title: "Intro to CI/CD", link: "https://www.edx.org/learn/devops/ci-cd-pipeline" },
    { title: "Linux for DevOps", link: "https://www.udemy.com/course/linux-for-beginners/" }
  ],
  "Student|Data Science": [
    { title: "Python for Data Science", link: "https://cognitiveclass.ai/courses/python-for-data-science" },
    { title: "Data Analysis with Pandas", link: "https://www.datacamp.com/courses/data-manipulation-with-pandas" },
    { title: "Introduction to Machine Learning", link: "https://www.coursera.org/learn/machine-learning" }
  ],
  "Student|Cybersecurity": [
    { title: "Cyber Hygiene 101", link: "https://www.futurelearn.com/courses/introduction-to-cyber-security" },
    { title: "Intro to Ethical Hacking", link: "https://www.udemy.com/course/learn-ethical-hacking-from-scratch/" },
    { title: "Secure Internet Practices", link: "https://www.cybrary.it/course/end-user-security-awareness" }
  ],

  "Software Developer|Cloud Computing": [
    { title: "AWS Developer Tools", link: "https://learn.acloud.guru/course/aws-developer-tools" },
    { title: "Deploying with Azure DevOps", link: "https://learn.microsoft.com/en-us/training/modules/intro-to-azure-devops/" },
    { title: "Serverless with Lambda", link: "https://aws.amazon.com/lambda/getting-started/" }
  ],
  "Software Developer|Project Management": [
    { title: "Agile for Developers", link: "https://www.atlassian.com/agile" },
    { title: "JIRA for Dev Teams", link: "https://www.udemy.com/course/jira-agile/" },
    { title: "Scrum Master Essentials", link: "https://www.scrum.org/resources/what-is-a-scrum-master" }
  ],
  "Software Developer|DevOps": [
    { title: "CI/CD with Jenkins", link: "https://www.jenkins.io/doc/pipeline/tour/getting-started/" },
    { title: "Kubernetes Hands-on", link: "https://www.udemy.com/course/learn-kubernetes/" },
    { title: "Monitoring with Prometheus", link: "https://prometheus.io/docs/introduction/overview/" }
  ],
  "Software Developer|Data Science": [
    { title: "ML with Scikit-Learn", link: "https://scikit-learn.org/stable/tutorial/index.html" },
    { title: "Data Engineering with Spark", link: "https://www.databricks.com/learn/training/intro-to-spark" },
    { title: "Data Wrangling in Python", link: "https://realpython.com/python-data-cleaning-numpy-pandas/" }
  ],
  "Software Developer|Cybersecurity": [
    { title: "OWASP Top 10", link: "https://owasp.org/www-project-top-ten/" },
    { title: "Secure Coding in JavaScript", link: "https://www.udemy.com/course/secure-coding-practices/" },
    { title: "DevSecOps Fundamentals", link: "https://www.pluralsight.com/courses/devsecops-introduction" }
  ],

  "Project Manager|Cloud Computing": [
    { title: "Cloud Adoption Strategies", link: "https://www.udemy.com/course/cloud-adoption-framework/" },
    { title: "Cost Management in Cloud", link: "https://learn.microsoft.com/en-us/training/modules/manage-subscription-billing-azure/" },
    { title: "Managing Cloud Teams", link: "https://cloudacademy.com/course/leadership-remote-cloud-teams/" }
  ],
  "Project Manager|Project Management": [
    { title: "PMP Certification Prep", link: "https://www.udemy.com/course/pmp-pmbok6-35-pdus-project-management-certification-exam/" },
    { title: "Agile Leadership", link: "https://www.coursera.org/learn/agile-leadership-principles" },
    { title: "Risk Management in Projects", link: "https://www.edx.org/course/project-risk-management" }
  ],
  "Project Manager|DevOps": [
    { title: "DevOps Culture & Strategy", link: "https://www.coursera.org/learn/devops-culture-and-mindset" },
    { title: "Managing CI/CD Workflows", link: "https://www.udemy.com/course/ci-cd-pipeline-jenkins/" },
    { title: "DevOps Metrics for PMs", link: "https://dzone.com/articles/top-10-devops-metrics-to-track" }
  ],
  "Project Manager|Data Science": [
    { title: "Data-Driven Decision Making", link: "https://www.coursera.org/learn/wharton-analytics" },
    { title: "AI for PMs", link: "https://www.linkedin.com/learning/artificial-intelligence-for-project-managers" },
    { title: "Business Analytics Overview", link: "https://www.edx.org/course/business-analytics-fundamentals" }
  ],
  "Project Manager|Cybersecurity": [
    { title: "Security Governance", link: "https://www.coursera.org/learn/cybersecurity-leadership" },
    { title: "Cyber Risk Management", link: "https://www.udemy.com/course/cybersecurity-risk-management-frameworks/" },
    { title: "Compliance for Leaders", link: "https://www.isaca.org/resources/cobit" }
  ],

  "Data Analyst|Cloud Computing": [
    { title: "BigQuery for Analysts", link: "https://cloud.google.com/training/courses/bigquery-data-analyst" },
    { title: "Cloud Data Warehousing", link: "https://www.coursera.org/learn/data-warehouse-analytics" },
    { title: "AWS Athena Basics", link: "https://aws.amazon.com/athena/getting-started/" }
  ],
  "Data Analyst|Project Management": [
    { title: "JIRA for Data Teams", link: "https://www.udemy.com/course/jira-for-project-management/" },
    { title: "Trello for Workflow Tracking", link: "https://trello.com/guide/trello-101" },
    { title: "Project Reporting Techniques", link: "https://www.edx.org/course/data-driven-project-management" }
  ],
  "Data Analyst|DevOps": [
    { title: "DataOps Fundamentals", link: "https://www.dataopsmanifesto.org/" },
    { title: "Automated ETL Pipelines", link: "https://www.coursera.org/learn/data-pipelines" },
    { title: "CI/CD for Data Teams", link: "https://www.databricks.com/blog/2021/04/28/ci-cd-for-data-pipelines.html" }
  ],
  "Data Analyst|Data Science": [
    { title: "Power BI Essentials", link: "https://learn.microsoft.com/en-us/training/paths/get-started-power-bi/" },
    { title: "Tableau for Business", link: "https://www.tableau.com/learn/training/20203" },
    { title: "Advanced Excel Analytics", link: "https://www.udemy.com/course/advanced-excel-formulas-functions/" }
  ],
  "Data Analyst|Cybersecurity": [
    { title: "Data Privacy Essentials", link: "https://www.coursera.org/learn/data-privacy" },
    { title: "Security in Data Pipelines", link: "https://cloud.google.com/architecture/data-security" },
    { title: "SOC for Analysts", link: "https://www.cybrary.it/course/security-operations-center-soc-analyst/" }
  ],

  "IT Support|Cloud Computing": [
    { title: "Azure Admin Basics", link: "https://learn.microsoft.com/en-us/certifications/azure-administrator/" },
    { title: "Managing VMs on AWS", link: "https://aws.amazon.com/getting-started/hands-on/launch-a-virtual-machine/" },
    { title: "Cloud Networking Essentials", link: "https://www.coursera.org/learn/cloud-networking" }
  ],
  "IT Support|Project Management": [
    { title: "Help Desk Ticketing Tools", link: "https://freshdesk.com/helpdesk-software" },
    { title: "ServiceNow for IT Support", link: "https://www.servicenow.com/products/itsm.html" },
    { title: "ITIL Foundation", link: "https://www.axelos.com/certifications/itil-certifications/itil-foundation" }
  ],
  "IT Support|DevOps": [
    { title: "Infrastructure as Code", link: "https://www.udemy.com/course/infrastructure-as-code-iac/" },
    { title: "Monitoring with Grafana", link: "https://grafana.com/tutorials/" },
    { title: "Automation with Ansible", link: "https://www.ansible.com/resources/get-started" }
  ],
  "IT Support|Data Science": [
    { title: "Excel for Support Engineers", link: "https://www.udemy.com/course/excel-basics-for-beginners/" },
    { title: "Intro to SQL Logs", link: "https://www.khanacademy.org/computing/computer-programming/sql" },
    { title: "Basic Scripting with Python", link: "https://www.learnpython.org/" }
  ],
  "IT Support|Cybersecurity": [
    { title: "Network Security Essentials", link: "https://www.coursera.org/learn/network-security" },
    { title: "CompTIA Security+ Prep", link: "https://www.udemy.com/course/comptia-security-certification-sy0-601-the-total-course/" },
    { title: "Incident Response Basics", link: "https://www.coursera.org/learn/incident-response-and-handling" }
  ]
};
