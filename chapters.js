const courseChapters = {
  "AWS Cloud Practitioner": [
    { "title": "1. Cloud Concepts Overview", "link": "contents/cloud-courses.html#aws-cloud-concepts" },
    { "title": "2. AWS Core Services", "link": "contents/cloud-courses.html#aws-core-services" },
    { "title": "3. AWS Global Infrastructure", "link": "contents/cloud-courses.html#aws-global-infra" },
    { "title": "4. Security and Compliance", "link": "contents/cloud-courses.html#aws-security" },
    { "title": "5. Billing and Pricing", "link": "contents/cloud-courses.html#aws-billing" },
    { "title": "6. AWS Support Plans", "link": "contents/cloud-courses.html#aws-support" },
    { "title": "7. Review and Assessment", "link": "contents/cloud-courses.html#aws-review" }
  ],
  "Google Cloud Fundamentals": [
    { "title": "1. Introduction to Google Cloud", "link": "contents/cloud-courses.html#gcp-intro" },
    { "title": "2. Compute Options in GCP", "link": "contents/cloud-courses.html#gcp-compute" },
    { "title": "3. Storage Solutions", "link": "contents/cloud-courses.html#gcp-storage" },
    { "title": "4. Networking Fundamentals", "link": "contents/cloud-courses.html#gcp-networking" },
    { "title": "5. IAM and Security", "link": "contents/cloud-courses.html#gcp-iam" },
    { "title": "6. Monitoring & Logging", "link": "contents/cloud-courses.html#gcp-monitoring" },
    { "title": "7. Cloud Billing Overview", "link": "contents/cloud-courses.html#gcp-billing" }
  ],
  "Azure for Beginners": [
    { "title": "1. Azure Introduction", "link": "contents/cloud-courses.html#azure-intro" },
    { "title": "2. Core Azure Services", "link": "contents/cloud-courses.html#azure-core-services" },
    { "title": "3. Azure Compute & Storage", "link": "contents/cloud-courses.html#azure-compute-storage" },
    { "title": "4. Networking in Azure", "link": "contents/cloud-courses.html#azure-networking" },
    { "title": "5. Identity and Access", "link": "contents/cloud-courses.html#azure-identity" },
    { "title": "6. Governance & Compliance", "link": "contents/cloud-courses.html#azure-governance" },
    { "title": "7. Azure Cost Management", "link": "contents/cloud-courses.html#azure-cost" }
  ],
  
  "Introduction to Agile": [
    { "title": "1. What is Agile?", "link": "contents/stu-proj.html#agile-what-is" },
    { "title": "2. Agile Mindset", "link": "contents/stu-proj.html#agile-mindset" },
    { "title": "3. Agile Methodologies", "link": "contents/stu-proj.html#agile-methodologies" },
    { "title": "4. Scrum and Kanban", "link": "contents/stu-proj.html#scrum-kanban" },
    { "title": "5. Agile vs Waterfall", "link": "contents/stu-proj.html#agile-waterfall" },
    { "title": "6. Agile in Teams", "link": "contents/stu-proj.html#agile-teams" },
    { "title": "7. Agile Tools & Metrics", "link": "contents/stu-proj.html#agile-tools" }
  ],
  "Project Planning for Students": [
    { "title": "1. Basics of Project Management", "link": "contents/stu-proj.html#project-basics" },
    { "title": "2. Defining Scope & Goals", "link": "contents/stu-proj.html#scope-goals" },
    { "title": "3. Scheduling & Timelines", "link": "contents/stu-proj.html#scheduling" },
    { "title": "4. Budgeting Projects", "link": "contents/stu-proj.html#budgeting" },
    { "title": "5. Risk & Quality Management", "link": "contents/stu-proj.html#risk-quality" },
    { "title": "6. Team Communication", "link": "contents/stu-proj.html#team-communication" },
    { "title": "7. Project Closure", "link": "contents/stu-proj.html#project-closure" }
  ],
  "Scrum Basics": [
    { "title": "1. Introduction to Scrum", "link": "contents/stu-proj.html#scrum-intro" },
    { "title": "2. Scrum Framework", "link": "contents/stu-proj.html#scrum-framework" },
    { "title": "3. Scrum Roles", "link": "contents/stu-proj.html#scrum-roles" },
    { "title": "4. Scrum Artifacts", "link": "contents/stu-proj.html#scrum-artifacts" },
    { "title": "5. Scrum Events", "link": "contents/stu-proj.html#scrum-events" },
    { "title": "6. Sprint Execution", "link": "contents/stu-proj.html#sprint-execution" },
    { "title": "7. Scrum Metrics", "link": "contents/stu-proj.html#scrum-metrics" }
  ],

  "Git & GitHub Essentials": [
    { "title": "1. Introduction to Git", "link": "contents/s-3.html#git-intro" },
    { "title": "2. Git Basics", "link": "contents/s-3.html#git-basics" },
    { "title": "3. Git Branching", "link": "contents/s-3.html#git-branching" },
    { "title": "4. Merging and Conflicts", "link": "contents/s-3.html#git-merging" },
    { "title": "5. Intro to GitHub", "link": "contents/s-3.html#github-intro" },
    { "title": "6. Collaboration on GitHub", "link": "contents/s-3.html#github-collab" },
    { "title": "7. Git Best Practices", "link": "contents/s-3.html#git-best" }
  ],
  "Intro to CI/CD": [
    { "title": "1. CI/CD Fundamentals", "link": "contents/s-3.html#ci-cd-fundamentals" },
    { "title": "2. Continuous Integration", "link": "contents/s-3.html#continuous-integration" },
    { "title": "3. Continuous Delivery", "link": "contents/s-3.html#continuous-delivery" },
    { "title": "4. Deployment Strategies", "link": "contents/s-3.html#deployment-strategies" },
    { "title": "5. CI/CD Tools", "link": "contents/s-3.html#ci-cd-tools" },
    { "title": "6. Monitoring Pipelines", "link": "contents/s-3.html#monitoring-pipelines" },
    { "title": "7. Real-World CI/CD Example", "link": "contents/s-3.html#ci-cd-example" }
  ],
  "Linux for DevOps": [
    { "title": "1. Linux Basics", "link": "contents/s-3.html#linux-basics" },
    { "title": "2. File System & Directories", "link": "contents/s-3.html#linux-filesystem" },
    { "title": "3. Permissions & Ownership", "link": "contents/s-3.html#linux-permissions" },
    { "title": "4. Package Management", "link": "contents/s-3.html#linux-packages" },
    { "title": "5. Bash Scripting", "link": "contents/s-3.html#linux-scripting" },
    { "title": "6. Linux Networking", "link": "contents/s-3.html#linux-networking" },
    { "title": "7. System Monitoring", "link": "contents/s-3.html#linux-monitoring" }
  ],

  

  "Python for Data Science": [
    { "title": "1. Introduction to Python - Basics and Features", "link": "contents/s-4.html#intro" },
    { "title": "2. Data Types and Variables - Understanding and Using Data", "link": "contents/s-4.html#data-types" },
    { "title": "3. Control Flow and Loops - Making Decisions and Repeating Tasks", "link": "contents/s-4.html#control-flow" },
    { "title": "4. Functions in Python - Writing Reusable Code", "link": "contents/s-4.html#functions" },
    { "title": "5. Working with Data Structures - Organizing Data Effectively", "link": "contents/s-4.html#data-structures" },
    { "title": "6. File I/O and Exception Handling - Managing Files and Errors", "link": "contents/s-4.html#file-io" },
    { "title": "7. Using Libraries like NumPy - Powerful Numerical Computing", "link": "contents/s-4.html#numpy" }
  ],
  
  "Data Analysis with Pandas": [
    { "title": "1. Introduction to Pandas", "link": "contents/s-4.html#intro" },
    { "title": "2. DataFrames and Series", "link": "contents/s-4.html#dataframes-series" },
    { "title": "3. Importing and Cleaning Data", "link": "contents/s-4.html#import-clean" },
    { "title": "4. Filtering and Sorting", "link": "contents/s-4.html#filter-sort" },
    { "title": "5. GroupBy and Aggregation", "link": "contents/s-4.html#groupby" },
    { "title": "6. Merging and Joining", "link": "contents/s-4.html#merge-join" },
    { "title": "7. Exporting Data", "link": "contents/s-4.html#export" }
  ],
  
  "Introduction to Machine Learning": [
    { "title": "1. What is Machine Learning?", "link": "contents/s-4.html#what-is-ml" },
    { "title": "2. Supervised Learning", "link": "contents/s-4.html#supervised-learning" },
    { "title": "3. Unsupervised Learning", "link": "contents/s-4.html#unsupervised-learning" },
    { "title": "4. Model Evaluation", "link": "contents/s-4.html#model-evaluation" },
    { "title": "5. Neural Networks Basics", "link": "contents/s-4.html#neural-networks" },
    { "title": "6. Overfitting and Underfitting", "link": "contents/s-4.html#overfitting-underfitting" },
    { "title": "7. Real-world Applications", "link": "contents/s-4.html#real-world-applications" }
  ],
  "Cyber Hygiene 101": [
    { "title": "1. Understanding Cybersecurity", "link": "contents/s-5.html#understanding-cybersecurity" },
    { "title": "2. Securing Personal Devices", "link": "contents/s-5.html#securing-devices" },
    { "title": "3. Password Management", "link": "contents/s-5.html#password-management" },
    { "title": "4. Phishing and Social Engineering", "link": "contents/s-5.html#phishing-awareness" },
    { "title": "5. Safe Browsing Habits", "link": "contents/s-5.html#safe-browsing" },
    { "title": "6. Using Antivirus and Firewalls", "link": "contents/s-5.html#antivirus-firewalls" },
    { "title": "7. Cyber Hygiene Best Practices", "link": "contents/s-5.html#hygiene-best-practices" }
  ],
  "Intro to Ethical Hacking": [
    { "title": "1. Ethical Hacking Overview", "link": "contents/s-5.html#ethical-hacking-overview" },
    { "title": "2. Kali Linux Setup", "link": "contents/s-5.html#kali-linux-setup" },
    { "title": "3. Network Scanning", "link": "contents/s-5.html#network-scanning" },
    { "title": "4. Gaining Access", "link": "contents/s-5.html#gaining-access" },
    { "title": "5. Post Exploitation", "link": "contents/s-5.html#post-exploitation" },
    { "title": "6. Website Hacking", "link": "contents/s-5.html#website-hacking" },
    { "title": "7. Sniffing and MITM Attacks", "link": "contents/s-5.html#mitm-attacks" }
  ],
  "Secure Internet Practices": [
    { "title": "1. Online Threat Landscape", "link": "contents/s-5.html#threat-landscape" },
    { "title": "2. Secure Passwords", "link": "contents/s-5.html#secure-passwords" },
    { "title": "3. Recognizing Phishing", "link": "contents/s-5.html#recognizing-phishing" },
    { "title": "4. Safe Email Use", "link": "contents/s-5.html#safe-email" },
    { "title": "5. Privacy Settings & Browsers", "link": "contents/s-5.html#privacy-settings" },
    { "title": "6. Avoiding Malware", "link": "contents/s-5.html#avoiding-malware" },
    { "title": "7. Internet Security Tips", "link": "contents/s-5.html#security-tips" }
  ],

  "AWS Developer Tools": [
    { "title": "1. Introduction to AWS Dev Tools", "link": "contents/s-6.html#aws-dev-intro" },
    { "title": "2. CodeCommit Basics", "link": "contents/s-6.html#codecommit-basics" },
    { "title": "3. CodeBuild and CodePipeline", "link": "contents/s-6.html#codebuild-codepipeline" },
    { "title": "4. Automating Deployments", "link": "contents/s-6.html#automating-deployments" },
    { "title": "5. Testing with AWS Tools", "link": "contents/s-6.html#aws-testing" },
    { "title": "6. Monitoring and Logs", "link": "contents/s-6.html#aws-monitoring" },
    { "title": "7. Hands-on Project", "link": "contents/s-6.html#aws-hands-on" }
  ],
  "Deploying with Azure DevOps": [
    { "title": "1. What is Azure DevOps?", "link": "contents/s-6.html#azure-devops-intro" },
    { "title": "2. Azure Boards Overview", "link": "contents/s-6.html#azure-boards" },
    { "title": "3. Pipelines for CI/CD", "link": "contents/s-6.html#azure-pipelines" },
    { "title": "4. Azure Repos and Git", "link": "contents/s-6.html#azure-repos" },
    { "title": "5. Artifacts and Testing", "link": "contents/s-6.html#azure-artifacts" },
    { "title": "6. Deployment Strategies", "link": "contents/s-6.html#azure-deployment" },
    { "title": "7. Monitoring Releases", "link": "contents/s-6.html#azure-monitoring" }
  ],
  "Serverless with Lambda": [
    { "title": "1. Serverless Overview", "link": "contents/s-6.html#serverless-overview" },
    { "title": "2. Introduction to AWS Lambda", "link": "contents/s-6.html#lambda-intro" },
    { "title": "3. Creating First Lambda Function", "link": "contents/s-6.html#first-lambda" },
    { "title": "4. Triggering with API Gateway", "link": "contents/s-6.html#api-gateway" },
    { "title": "5. Monitoring with CloudWatch", "link": "contents/s-6.html#lambda-monitoring" },
    { "title": "6. Error Handling & Retries", "link": "contents/s-6.html#error-handling" },
    { "title": "7. Real-world Use Cases", "link": "contents/s-6.html#lambda-use-cases" }
  ],


  "Agile for Developers": [
    { "title": "1. Agile Manifesto & Principles", "link": "contents/s-7.html#agile-manifesto" },
    { "title": "2. Scrum vs Kanban", "link": "contents/s-7.html#scrum-kanban" },
    { "title": "3. Agile Ceremonies", "link": "contents/s-7.html#agile-ceremonies" },
    { "title": "4. Agile User Stories", "link": "contents/s-7.html#agile-user-stories" },
    { "title": "5. Managing Backlogs", "link": "contents/s-7.html#managing-backlogs" },
    { "title": "6. Agile Metrics & Velocity", "link": "contents/s-7.html#agile-metrics" },
    { "title": "7. Continuous Feedback & Improvement", "link": "contents/s-7.html#continuous-feedback" }
  ],
  "JIRA for Dev Teams": [
    { "title": "1. Introduction to JIRA", "link": "contents/s-7.html#jira-intro" },
    { "title": "2. Creating Projects & Boards", "link": "contents/s-7.html#jira-projects" },
    { "title": "3. Creating and Assigning Issues", "link": "contents/s-7.html#jira-issues" },
    { "title": "4. Custom Workflows", "link": "contents/s-7.html#jira-workflows" },
    { "title": "5. Scrum & Sprint Planning in JIRA", "link": "contents/s-7.html#jira-scrum" },
    { "title": "6. Reporting and Dashboards", "link": "contents/s-7.html#jira-reporting" },
    { "title": "7. Best Practices for Dev Teams", "link": "contents/s-7.html#jira-best-practices" }
  ],
  "Scrum Master Essentials": [
    { "title": "1. What is Scrum?", "link": "contents/s-7.html#what-is-scrum" },
    { "title": "2. Scrum Roles and Responsibilities", "link": "contents/s-7.html#scrum-roles" },
    { "title": "3. Scrum Events", "link": "contents/s-7.html#scrum-events" },
    { "title": "4. Scrum Artifacts", "link": "contents/s-7.html#scrum-artifacts" },
    { "title": "5. Servant Leadership", "link": "contents/s-7.html#servant-leadership" },
    { "title": "6. Scrum Master Challenges", "link": "contents/s-7.html#scrum-challenges" },
    { "title": "7. Scaling Scrum", "link": "contents/s-7.html#scaling-scrum" }
  ],

  "CI/CD with Jenkins": [
    { title: "1. Jenkins Overview", link: "contents/s-8.html#jenkins-overview" },
    { title: "2. Installing Jenkins", link: "contents/s-8.html#installing-jenkins" },
    { title: "3. Jenkins Pipelines", link: "contents/s-8.html#jenkins-pipelines" },
    { title: "4. Configuring Jobs", link: "contents/s-8.html#configuring-jobs" },
    { title: "5. Integrating with Git", link: "contents/s-8.html#integrating-git" },
    { title: "6. Automated Builds", link: "contents/s-8.html#automated-builds" },
    { title: "7. Notifications & Reports", link: "contents/s-8.html#notifications-reports" }
  ],
  "Kubernetes Hands-on": [
    { title: "1. Kubernetes Basics", link: "contents/s-8.html#kubernetes-basics" },
    { title: "2. Pods and Deployments", link: "contents/s-8.html#pods-deployments" },
    { title: "3. Services and Networking", link: "contents/s-8.html#services-networking" },
    { title: "4. ConfigMaps and Secrets", link: "contents/s-8.html#configmaps-secrets" },
    { title: "5. Volumes and Storage", link: "contents/s-8.html#volumes-storage" },
    { title: "6. Helm and Package Management", link: "contents/s-8.html#helm-packages" },
    { title: "7. Monitoring and Logging", link: "contents/s-8.html#monitoring-logging" }
  ],
  "Monitoring with Prometheus": [
    { title: "1. Introduction to Prometheus", link: "contents/s-8.html#prometheus-intro" },
    { title: "2. Setting Up Prometheus", link: "contents/s-8.html#setting-up-prometheus" },
    { title: "3. Metrics and Instrumentation", link: "contents/s-8.html#metrics-instrumentation" },
    { title: "4. Writing PromQL Queries", link: "contents/s-8.html#promql-queries" },
    { title: "5. Alerting Rules", link: "contents/s-8.html#alerting-rules" },
    { title: "6. Exporters and Integrations", link: "contents/s-8.html#exporters-integrations" },
    { title: "7. Visualization with Grafana", link: "contents/s-8.html#grafana-visualization" }
  ],
  "ML with Scikit-Learn": [
    { title: "1. Scikit-Learn Overview", link: "contents/s-9.html#sklearn-overview" },
    { title: "2. Data Preprocessing", link: "contents/s-9.html#data-preprocessing" },
    { title: "3. Supervised Learning Models", link: "contents/s-9.html#supervised-learning" },
    { title: "4. Model Evaluation", link: "contents/s-9.html#model-evaluation" },
    { title: "5. Hyperparameter Tuning", link: "contents/s-9.html#hyperparameter-tuning" },
    { title: "6. Pipelines and Workflows", link: "contents/s-9.html#pipelines" },
    { title: "7. Project: Real Data Classification", link: "contents/s-9.html#classification-project" }
  ],
  "Data Engineering with Spark": [
    { title: "1. Introduction to Spark", link: "contents/s-9.html#spark-intro" },
    { title: "2. Spark Architecture", link: "contents/s-9.html#spark-architecture" },
    { title: "3. Working with RDDs", link: "contents/s-9.html#working-rdds" },
    { title: "4. DataFrames and SQL", link: "contents/s-9.html#dataframes-sql" },
    { title: "5. Transformations and Actions", link: "contents/s-9.html#transformations-actions" },
    { title: "6. ETL with Spark", link: "contents/s-9.html#etl-spark" },
    { title: "7. Optimizing Spark Jobs", link: "contents/s-9.html#optimizing-spark" }
  ],
  "Data Wrangling in Python": [
    { title: "1. Data Cleaning Basics", link: "contents/s-9.html#data-cleaning" },
    { title: "2. Handling Missing Data", link: "contents/s-9.html#missing-data" },
    { title: "3. Normalization & Scaling", link: "contents/s-9.html#normalization-scaling" },
    { title: "4. Encoding Categorical Variables", link: "contents/s-9.html#categorical-encoding" },
    { title: "5. Feature Engineering", link: "contents/s-9.html#feature-engineering" },
    { title: "6. Pandas for Data Wrangling", link: "contents/s-9.html#pandas-wrangling" },
    { title: "7. Final Project: Data Cleanup Pipeline", link: "contents/s-9.html#cleanup-pipeline" }
  ],
  
  
  "OWASP Top 10": [
    { "title": "1. Overview of OWASP", "link": "contents/s-10.html#owasp-overview" },
    { "title": "2. Injection Attacks", "link": "contents/s-10.html#injection-attacks" },
    { "title": "3. Broken Authentication", "link": "contents/s-10.html#broken-authentication" },
    { "title": "4. Sensitive Data Exposure", "link": "contents/s-10.html#sensitive-data" },
    { "title": "5. Security Misconfiguration", "link": "contents/s-10.html#security-misconfig" },
    { "title": "6. Cross-Site Scripting (XSS)", "link": "contents/s-10.html#xss" },
    { "title": "7. Best Practices & Remediation", "link": "contents/s-10.html#owasp-remediation" }
  ],
  "Secure Coding in JavaScript": [
    { "title": "1. JavaScript Vulnerabilities", "link": "contents/s-10.html#js-vulnerabilities" },
    { "title": "2. Input Validation", "link": "contents/s-10.html#input-validation" },
    { "title": "3. Secure Authentication", "link": "contents/s-10.html#secure-auth" },
    { "title": "4. Avoiding XSS & CSRF", "link": "contents/s-10.html#xss-csrf" },
    { "title": "5. Secure APIs", "link": "contents/s-10.html#secure-apis" },
    { "title": "6. Using Security Libraries", "link": "contents/s-10.html#security-libraries" },
    { "title": "7. Auditing and Code Reviews", "link": "contents/s-10.html#code-audits" }
  ],
  "DevSecOps Fundamentals": [
    { "title": "1. What is DevSecOps?", "link": "contents/s-10.html#devsecops-intro" },
    { "title": "2. Security in CI/CD", "link": "contents/s-10.html#cicd-security" },
    { "title": "3. Automated Security Testing", "link": "contents/s-10.html#automated-testing" },
    { "title": "4. Threat Modeling", "link": "contents/s-10.html#threat-modeling" },
    { "title": "5. Secrets Management", "link": "contents/s-10.html#secrets-management" },
    { "title": "6. Secure Containers & Images", "link": "contents/s-10.html#secure-containers" },
    { "title": "7. Monitoring & Incident Response", "link": "contents/s-10.html#monitoring-response" }
  ],

     "Cloud Adoption Strategies": [
    { title: "1. Introduction to Cloud", link: "contents/s-11.html#introduction-to-cloud" },
    { title: "2. Business Drivers for Cloud", link: "contents/s-11.html#business-drivers" },
    { title: "3. Strategy and Planning", link: "contents/s-11.html#strategy-planning" },
    { title: "4. Organizational Readiness", link: "contents/s-11.html#organizational-readiness" },
    { title: "5. Migration Frameworks", link: "contents/s-11.html#migration-frameworks" },
    { title: "6. Governance in Cloud", link: "contents/s-11.html#governance" },
    { title: "7. Change Management", link: "contents/s-11.html#change-management" }
  ],
  "Cost Management in Cloud": [
    { title: "1. Introduction to Azure Cost Management", link: "contents/s-11.html#azure-cost-intro" },
    { title: "2. Understanding Azure Pricing", link: "contents/s-11.html#azure-pricing" },
    { title: "3. Setting Budgets", link: "contents/s-11.html#setting-budgets" },
    { title: "4. Cost Analysis Tools", link: "contents/s-11.html#cost-analysis-tools" },
    { title: "5. Cost Optimization Techniques", link: "contents/s-11.html#cost-optimization" },
    { title: "6. Alerts and Thresholds", link: "contents/s-11.html#alerts-thresholds" },
    { title: "7. Enterprise Agreements", link: "contents/s-11.html#enterprise-agreements" }
  ],
  "Managing Cloud Teams": [
    { title: "1. Building Cloud Teams", link: "contents/s-11.html#building-teams" },
    { title: "2. Cloud Team Roles", link: "contents/s-11.html#team-roles" },
    { title: "3. Remote Collaboration Tools", link: "contents/s-11.html#collaboration-tools" },
    { title: "4. Agile Practices for Cloud", link: "contents/s-11.html#agile-practices" },
    { title: "5. Measuring Team Productivity", link: "contents/s-11.html#measuring-productivity" },
    { title: "6. Communication Strategies", link: "contents/s-11.html#communication-strategies" },
    { title: "7. Handling Conflict Remotely", link: "contents/s-11.html#conflict-resolution" }
  ],
 "PMP Certification Prep": [
    { title: "1. Introduction to PMP", link: "contents/s-12.html#introduction-to-pmp" },
    { title: "2. Project Life Cycle", link: "contents/s-12.html#project-life-cycle" },
    { title: "3. Scope & Schedule", link: "contents/s-12.html#scope-schedule" },
    { title: "4. Cost & Quality", link: "contents/s-12.html#cost-quality" },
    { title: "5. Risk & Procurement", link: "contents/s-12.html#risk-procurement" },
    { title: "6. Stakeholder Management", link: "contents/s-12.html#stakeholder-management" },
    { title: "7. Mock Exam Prep", link: "contents/s-12.html#mock-exam-prep" }
  ],
  "Agile Leadership": [
    { title: "1. Agile Leadership Mindset", link: "contents/s-12.html#agile-leadership-mindset" },
    { title: "2. Leading Agile Teams", link: "contents/s-12.html#leading-agile-teams" },
    { title: "3. Servant Leadership", link: "contents/s-12.html#servant-leadership" },
    { title: "4. Empowering Team Members", link: "contents/s-12.html#empowering-team-members" },
    { title: "5. Organizational Agility", link: "contents/s-12.html#organizational-agility" },
    { title: "6. Facilitating Collaboration", link: "contents/s-12.html#facilitating-collaboration" },
    { title: "7. Conflict Resolution", link: "contents/s-12.html#conflict-resolution" }
  ],
  "Risk Management in Projects": [
    { title: "1. Introduction to Risk Management", link: "contents/s-12.html#introduction-to-risk-management" },
    { title: "2. Identifying Risks", link: "contents/s-12.html#identifying-risks" },
    { title: "3. Risk Assessment", link: "contents/s-12.html#risk-assessment" },
    { title: "4. Risk Response Planning", link: "contents/s-12.html#risk-response-planning" },
    { title: "5. Monitoring and Controlling Risk", link: "contents/s-12.html#monitoring-controlling-risk" },
    { title: "6. Risk Communication", link: "contents/s-12.html#risk-communication" },
    { title: "7. Project Risk Tools", link: "contents/s-12.html#project-risk-tools" }
  ],
  
  "DevOps Culture & Strategy": [
    { title: "1. DevOps Principles", link: "contents/s-13.html#devops-principles" },
    { title: "2. Culture of Collaboration", link: "contents/s-13.html#culture-of-collaboration" },
    { title: "3. Feedback Loops", link: "contents/s-13.html#feedback-loops" },
    { title: "4. Continuous Learning", link: "contents/s-13.html#continuous-learning" },
    { title: "5. Organizational Change", link: "contents/s-13.html#organizational-change" },
    { title: "6. Psychological Safety", link: "contents/s-13.html#psychological-safety" },
    { title: "7. DevOps Case Studies", link: "contents/s-13.html#devops-case-studies" }
  ],
  "Managing CI/CD Workflows": [
    { title: "1. CI/CD Basics", link: "contents/s-13.html#ci-cd-basics" },
    { title: "2. Jenkins Overview", link: "contents/s-13.html#jenkins-overview" },
    { title: "3. Pipeline as Code", link: "contents/s-13.html#pipeline-as-code" },
    { title: "4. Build Triggers", link: "contents/s-13.html#build-triggers" },
    { title: "5. Deployment Automation", link: "contents/s-13.html#deployment-automation" },
    { title: "6. Rollback Strategies", link: "contents/s-13.html#rollback-strategies" },
    { title: "7. CI/CD Troubleshooting", link: "contents/s-13.html#ci-cd-troubleshooting" }
  ],
  "DevOps Metrics for PMs": [
    { title: "1. Why Metrics Matter", link: "contents/s-13.html#why-metrics-matter" },
    { title: "2. Deployment Frequency", link: "contents/s-13.html#deployment-frequency" },
    { title: "3. Lead Time for Changes", link: "contents/s-13.html#lead-time-for-changes" },
    { title: "4. Change Failure Rate", link: "contents/s-13.html#change-failure-rate" },
    { title: "5. MTTR (Mean Time to Recovery)", link: "contents/s-13.html#mttr" },
    { title: "6. Availability & Reliability", link: "contents/s-13.html#availability-reliability" },
    { title: "7. Using Metrics for Improvement", link: "contents/s-13.html#metrics-for-improvement" }
  ],
  "Data-Driven Decision Making": [
    { title: "1. Introduction to Data Literacy", link: "contents/s-14.html#data-literacy" },
    { title: "2. Collecting Relevant Business Data", link: "contents/s-14.html#data-collection" },
    { title: "3. Data-Driven Culture in Organizations", link: "contents/s-14.html#data-culture" },
    { title: "4. Using Dashboards for Decisions", link: "contents/s-14.html#data-dashboards" },
    { title: "5. Data in Strategic Planning", link: "contents/s-14.html#data-strategy" },
    { title: "6. Case Studies in Decision Making", link: "contents/s-14.html#data-cases" },
    { title: "7. Tools & Techniques Summary", link: "contents/s-14.html#data-tools" }
  ],
  "AI for PMs": [
    { title: "1. AI Fundamentals for PMs", link: "contents/s-14.html#ai-fundamentals" },
    { title: "2. Applications of AI in Projects", link: "contents/s-14.html#ai-applications" },
    { title: "3. Managing AI-Driven Teams", link: "contents/s-14.html#ai-teams" },
    { title: "4. Risks and Ethics in AI", link: "contents/s-14.html#ai-risks" },
    { title: "5. Data & Model Selection Basics", link: "contents/s-14.html#ai-models" },
    { title: "6. AI Tools in PM Software", link: "contents/s-14.html#ai-tools" },
    { title: "7. Future Trends in AI & PM", link: "contents/s-14.html#ai-future" }
  ],
  "Business Analytics Overview": [
    { title: "1. Introduction to Analytics", link: "contents/s-14.html#analytics-intro" },
    { title: "2. Descriptive Statistics", link: "contents/s-14.html#descriptive-stats" },
    { title: "3. Predictive Modeling", link: "contents/s-14.html#predictive-modeling" },
    { title: "4. Data Visualization Tools", link: "contents/s-14.html#data-viz" },
    { title: "5. Case Study: Retail Analytics", link: "contents/s-14.html#retail-analytics" },
    { title: "6. Strategic Decision Support", link: "contents/s-14.html#decision-support" },
    { title: "7. Analytics Implementation", link: "contents/s-14.html#analytics-implementation" }
  ],
 
  "Security Governance": [
    { title: "1. Cybersecurity Leadership Intro", link: "contents/s-15.html#cybersecurity-leadership" },
    { title: "2. Risk Governance Models", link: "contents/s-15.html#risk-governance-models" },
    { title: "3. Roles & Responsibilities", link: "contents/s-15.html#roles-responsibilities" },
    { title: "4. Policy Development & Enforcement", link: "contents/s-15.html#policy-development" },
    { title: "5. Frameworks & Standards", link: "contents/s-15.html#frameworks-standards" },
    { title: "6. Compliance Management", link: "contents/s-15.html#compliance-management" },
    { title: "7. Board-Level Cyber Strategy", link: "contents/s-15.html#board-level-strategy" }
  ],
  "Cyber Risk Management": [
    { title: "1. Fundamentals of Risk", link: "contents/s-15.html#fundamentals-risk" },
    { title: "2. Risk Assessment Process", link: "contents/s-15.html#risk-assessment" },
    { title: "3. Threat Modeling", link: "contents/s-15.html#threat-modeling" },
    { title: "4. Risk Mitigation Planning", link: "contents/s-15.html#risk-mitigation" },
    { title: "5. Tools for Risk Management", link: "contents/s-15.html#risk-tools" },
    { title: "6. Compliance Integration", link: "contents/s-15.html#compliance-integration" },
    { title: "7. Case Studies", link: "contents/s-15.html#risk-case-studies" }
  ],
  "Compliance for Leaders": [
    { title: "1. Governance & IT Controls", link: "contents/s-15.html#governance-controls" },
    { title: "2. Understanding COBIT Framework", link: "contents/s-15.html#cobit-framework" },
    { title: "3. Integrating Compliance with Strategy", link: "contents/s-15.html#compliance-strategy" },
    { title: "4. Policy & Procedure Management", link: "contents/s-15.html#policy-management" },
    { title: "5. Control Objectives & Metrics", link: "contents/s-15.html#control-metrics" },
    { title: "6. Implementation Scenarios", link: "contents/s-15.html#implementation-scenarios" },
    { title: "7. Auditing and Governance Review", link: "contents/s-15.html#auditing-review" }
  ],

  
  "BigQuery for Analysts": [
    { title: "1. BigQuery Basics", link: "contents/s-16.html#bigquery-basics" },
    { title: "2. Setting Up Datasets", link: "contents/s-16.html#setting-datasets" },
    { title: "3. Writing SQL in BigQuery", link: "contents/s-16.html#writing-sql" },
    { title: "4. Working with Tables", link: "contents/s-16.html#working-tables" },
    { title: "5. Analytics Functions", link: "contents/s-16.html#analytics-functions" },
    { title: "6. Performance Optimization", link: "contents/s-16.html#performance-optimization" },
    { title: "7. Exporting and Reporting", link: "contents/s-16.html#exporting-reporting" }
  ],
  "Cloud Data Warehousing": [
    { title: "1. Introduction to DW Concepts", link: "contents/s-16.html#dw-concepts" },
    { title: "2. Architecture in Cloud DW", link: "contents/s-16.html#cloud-architecture" },
    { title: "3. ETL Processes", link: "contents/s-16.html#etl-processes" },
    { title: "4. Schema Design", link: "contents/s-16.html#schema-design" },
    { title: "5. Using Cloud DW Tools", link: "contents/s-16.html#cloud-dw-tools" },
    { title: "6. Query Optimization", link: "contents/s-16.html#query-optimization" },
    { title: "7. Visualization & Reporting", link: "contents/s-16.html#visualization-reporting" }
  ],
  "AWS Athena Basics": [
    { title: "1. Overview of Athena", link: "contents/s-16.html#athena-overview" },
    { title: "2. Creating and Querying Tables", link: "contents/s-16.html#creating-querying" },
    { title: "3. Using S3 with Athena", link: "contents/s-16.html#s3-integration" },
    { title: "4. Partitioning & Performance", link: "contents/s-16.html#partitioning-performance" },
    { title: "5. SQL Functions in Athena", link: "contents/s-16.html#sql-functions" },
    { title: "6. Integrations and APIs", link: "contents/s-16.html#integrations-apis" },
    { title: "7. Real-World Use Cases", link: "contents/s-16.html#use-cases" }
  ],
 "JIRA for Data Teams": [
    { title: "1. Introduction to JIRA", link: "contents/s-17.html#jira-intro" },
    { title: "2. Creating Projects & Boards", link: "contents/s-17.html#projects-boards" },
    { title: "3. Managing Backlogs", link: "contents/s-17.html#managing-backlogs" },
    { title: "4. Sprint Planning & Execution", link: "contents/s-17.html#sprint-planning" },
    { title: "5. Reporting & Dashboards", link: "contents/s-17.html#reporting-dashboards" },
    { title: "6. Issue Types & Workflows", link: "contents/s-17.html#issue-types" },
    { title: "7. Customization for Data Projects", link: "contents/s-17.html#customization-data" }
  ],
 
  "Trello for Workflow Tracking": [
    { title: "1. Trello Basics", link: "contents/s-17.html#trello-basics" },
    { title: "2. Board & Card Structures", link: "contents/s-17.html#board-structures" },
    { title: "3. Checklists and Labels", link: "contents/s-17.html#checklists-labels" },
    { title: "4. Automation with Butler", link: "contents/s-17.html#butler-automation" },
    { title: "5. Team Collaboration", link: "contents/s-17.html#team-collaboration" },
    { title: "6. Power-Ups and Extensions", link: "contents/s-17.html#power-ups" },
    { title: "7. Best Practices for Projects", link: "contents/s-17.html#best-practices" }
  ],
  "Project Reporting Techniques": [
    { title: "1. Importance of Reporting", link: "contents/s-17.html#reporting-importance" },
    { title: "2. KPIs and Metrics", link: "contents/s-17.html#kpis-metrics" },
    { title: "3. Creating Dashboards", link: "contents/s-17.html#creating-dashboards" },
    { title: "4. Visualizing Project Progress", link: "contents/s-17.html#visualizing-progress" },
    { title: "5. Tools for Reporting", link: "contents/s-17.html#reporting-tools" },
    { title: "6. Stakeholder Communication", link: "contents/s-17.html#stakeholder-communication" },
    { title: "7. Custom Reports & Templates", link: "contents/s-17.html#custom-reports" }
  ],
 "DataOps Fundamentals": [
    { title: "1. What is DataOps?", link: "contents/s-18.html#what-is-dataops" },
    { title: "2. Key Principles of DataOps", link: "contents/s-18.html#dataops-principles" },
    { title: "3. Agile & Lean in DataOps", link: "contents/s-18.html#agile-lean-dataops" },
    { title: "4. Collaboration Across Teams", link: "contents/s-18.html#team-collaboration-dataops" },
    { title: "5. Versioning & Monitoring", link: "contents/s-18.html#versioning-monitoring" },
    { title: "6. Automation & Orchestration", link: "contents/s-18.html#automation-orchestration" },
    { title: "7. Real-World Use Cases", link: "contents/s-18.html#dataops-use-cases" }
  ],
  "Automated ETL Pipelines": [
    { title: "1. Introduction to ETL", link: "contents/s-18.html#introduction-to-etl" },
    { title: "2. Designing ETL Workflows", link: "contents/s-18.html#designing-etl-workflows" },
    { title: "3. Automation Tools Overview", link: "contents/s-18.html#automation-tools-overview" },
    { title: "4. Data Cleaning Techniques", link: "contents/s-18.html#data-cleaning-techniques" },
    { title: "5. Scheduling & Triggers", link: "contents/s-18.html#scheduling-triggers" },
    { title: "6. Monitoring and Logging", link: "contents/s-18.html#monitoring-and-logging" },
    { title: "7. Case Studies & Projects", link: "contents/s-18.html#case-studies-projects" }
  ],
  "CI/CD for Data Teams": [
    { title: "1. CI/CD Concepts in Data", link: "contents/s-18.html#ci-cd-concepts-in-data" },
    { title: "2. Version Control for Pipelines", link: "contents/s-18.html#version-control-for-pipelines" },
    { title: "3. Testing in Data Workflows", link: "contents/s-18.html#testing-in-data-workflows" },
    { title: "4. Deployment Pipelines", link: "contents/s-18.html#deployment-pipelines" },
    { title: "5. Monitoring Deployments", link: "contents/s-18.html#monitoring-deployments" },
    { title: "6. GitHub Actions & Jenkins", link: "contents/s-18.html#github-actions-jenkins" },
    { title: "7. Real-World CI/CD in Data", link: "contents/s-18.html#real-world-ci-cd-in-data" }
  ],
  
  "Power BI Essentials": [
    { title: "1. Introduction to Power BI", link: "contents/s-19.html#powerbi-intro" },
    { title: "2. Data Import & Modeling", link: "contents/s-19.html#powerbi-data" },
    { title: "3. Creating Visuals", link: "contents/s-19.html#powerbi-visuals" },
    { title: "4. Using DAX for Calculations", link: "contents/s-19.html#powerbi-dax" },
    { title: "5. Filters and Slicers", link: "contents/s-19.html#powerbi-filters" },
    { title: "6. Publishing & Sharing Reports", link: "contents/s-19.html#powerbi-publishing" },
    { title: "7. Real-World Dashboards", link: "contents/s-19.html#powerbi-dashboards" }
  ],
  "Tableau for Business": [
    { title: "1. Tableau Interface Overview", link: "contents/s-19.html#tableau-interface" },
    { title: "2. Connecting to Data", link: "contents/s-19.html#tableau-data" },
    { title: "3. Building Basic Charts", link: "contents/s-19.html#tableau-charts" },
    { title: "4. Filters and Parameters", link: "contents/s-19.html#tableau-filters" },
    { title: "5. Calculated Fields", link: "contents/s-19.html#tableau-calculations" },
    { title: "6. Dashboards and Stories", link: "contents/s-19.html#tableau-dashboards" },
    { title: "7. Business Use Cases", link: "contents/s-19.html#tableau-business" }
  ],
  "Advanced Excel Analytics": [
    { title: "1. Advanced Formulas", link: "contents/s-19.html#excel-formulas" },
    { title: "2. Lookup Functions", link: "contents/s-19.html#excel-lookup" },
    { title: "3. Pivot Tables", link: "contents/s-19.html#excel-pivots" },
    { title: "4. Conditional Formatting", link: "contents/s-19.html#excel-formatting" },
    { title: "5. Macros & VBA Basics", link: "contents/s-19.html#excel-macros" },
    { title: "6. Forecasting Tools", link: "contents/s-19.html#excel-forecasting" },
    { title: "7. Dashboards in Excel", link: "contents/s-19.html#excel-dashboards" }
  ],
  "Data Privacy Essentials": [
    { title: "1. What is Data Privacy?", link: "contents/s-20.html#data-privacy-intro" },
    { title: "2. Key Privacy Laws", link: "contents/s-20.html#key-privacy-laws" },
    { title: "3. GDPR & CCPA Compliance", link: "contents/s-20.html#gdpr-ccpa-compliance" },
    { title: "4. Data Minimization Techniques", link: "contents/s-20.html#data-minimization-tech" },
    { title: "5. Privacy by Design", link: "contents/s-20.html#privacy-by-design" },
    { title: "6. User Consent & Transparency", link: "contents/s-20.html#user-consent-transparency" },
    { title: "7. Risk Mitigation Strategies", link: "contents/s-20.html#risk-mitigation-strategies" }
],
"Security in Data Pipelines": [
    { title: "1. Introduction to Pipeline Security", link: "contents/s-20.html#pipeline-security-intro" },
    { title: "2. Data Encryption Methods", link: "contents/s-20.html#data-encryption-methods" },
    { title: "3. IAM and Access Controls", link: "contents/s-20.html#iam-access-controls" },
    { title: "4. Secure Data Transfer", link: "contents/s-20.html#secure-data-transfer" },
    { title: "5. Auditing and Monitoring", link: "contents/s-20.html#auditing-monitoring" },
    { title: "6. Threat Detection in Pipelines", link: "contents/s-20.html#threat-detection" },
    { title: "7. Compliance Best Practices", link: "contents/s-20.html#compliance-best-practices" }
],
"SOC for Analysts": [
    { title: "1. Overview of a SOC", link: "contents/s-20.html#soc-overview" },
    { title: "2. Tools in a SOC", link: "contents/s-20.html#soc-tools" },
    { title: "3. Log Analysis Techniques", link: "contents/s-20.html#log-analysis" },
    { title: "4. Threat Intelligence", link: "contents/s-20.html#threat-intelligence" },
    { title: "5. Alert Prioritization", link: "contents/s-20.html#alert-prioritization" },
    { title: "6. Incident Response Basics", link: "contents/s-20.html#incident-response" },
    { title: "7. Reporting & Documentation", link: "contents/s-20.html#reporting-documentation" }
],
   "Azure Admin Basics": [
    { title: "1. Introduction to Azure", link: "contents/s-21.html#azure-intro" },
    { title: "2. Resource Groups & Subscriptions", link: "contents/s-21.html#resource-groups" },
    { title: "3. Azure Identity Services", link: "contents/s-21.html#identity-services" },
    { title: "4. Managing VMs in Azure", link: "contents/s-21.html#vm-management" },
    { title: "5. Storage & Backup", link: "contents/s-21.html#storage-backup" },
    { title: "6. Network Configuration", link: "contents/s-21.html#network-config" },
    { title: "7. Monitoring and Alerts", link: "contents/s-21.html#monitoring-alerts" }
  ],
  "Managing VMs on AWS": [
    { title: "1. Launching EC2 Instances", link: "contents/s-21.html#ec2-instances" },
    { title: "2. Security Groups and Key Pairs", link: "contents/s-21.html#security-groups" },
    { title: "3. Connecting to Instances", link: "contents/s-21.html#connecting-instances" },
    { title: "4. Using AMIs", link: "contents/s-21.html#using-amis" },
    { title: "5. Elastic IPs and Storage", link: "contents/s-21.html#elastic-ips" },
    { title: "6. Monitoring and Metrics", link: "contents/s-21.html#monitoring-metrics" },
    { title: "7. Auto Scaling Basics", link: "contents/s-21.html#auto-scaling" }
  ],
  "Cloud Networking Essentials": [
    { title: "1. Basics of Cloud Networks", link: "contents/s-21.html#cloud-networks" },
    { title: "2. IP Addressing in the Cloud", link: "contents/s-21.html#ip-addressing" },
    { title: "3. DNS and Load Balancing", link: "contents/s-21.html#dns-loadbalancing" },
    { title: "4. Virtual Private Cloud (VPC)", link: "contents/s-21.html#vpc-config" },
    { title: "5. Firewalls and Gateways", link: "contents/s-21.html#firewalls-gateways" },
    { title: "6. Monitoring & Logging", link: "contents/s-21.html#monitoring-logging" },
    { title: "7. Troubleshooting Networking Issues", link: "contents/s-21.html#troubleshooting" }
  ],
  
  
 
  "Help Desk Ticketing Tools": [
    { title: "1. Introduction to Ticketing", link: "contents/s-22.html#ticketing-intro" },
    { title: "2. Setting Up a Help Desk", link: "contents/s-22.html#helpdesk-setup" },
    { title: "3. Ticket Lifecycle", link: "contents/s-22.html#ticket-lifecycle" },
    { title: "4. Automation Rules", link: "contents/s-22.html#automation-rules" },
    { title: "5. SLA Management", link: "contents/s-22.html#sla-management" },
    { title: "6. Reporting and Analytics", link: "contents/s-22.html#helpdesk-analytics" },
    { title: "7. Integration with Other Tools", link: "contents/s-22.html#helpdesk-integrations" }
  ],
  "ServiceNow for IT Support": [
    { title: "1. Introduction to ServiceNow", link: "contents/s-22.html#servicenow-intro" },
    { title: "2. Navigating the UI", link: "contents/s-22.html#servicenow-ui" },
    { title: "3. Incident Management", link: "contents/s-22.html#incident-management" },
    { title: "4. Change and Problem Mgmt", link: "contents/s-22.html#change-problem-mgmt" },
    { title: "5. Service Catalog Setup", link: "contents/s-22.html#service-catalog" },
    { title: "6. Reporting and Dashboards", link: "contents/s-22.html#servicenow-reporting" },
    { title: "7. Automation and Workflows", link: "contents/s-22.html#servicenow-automation" }
  ],
  "ITIL Foundation": [
    { title: "1. ITIL Overview", link: "contents/s-22.html#itil-overview" },
    { title: "2. The 7 Guiding Principles", link: "contents/s-22.html#guiding-principles" },
    { title: "3. Service Value System", link: "contents/s-22.html#service-value-system" },
    { title: "4. ITIL Practices", link: "contents/s-22.html#itil-practices" },
    { title: "5. Continual Improvement", link: "contents/s-22.html#continual-improvement" },
    { title: "6. Service Management Concepts", link: "contents/s-22.html#service-mgmt-concepts" },
    { title: "7. Preparing for Certification", link: "contents/s-22.html#itil-certification" }
  ],
 "Infrastructure as Code": [
    { "title": "1. Intro to IaC", "link": "contents/s-23.html#iac-intro" },
    { "title": "2. IaC vs Traditional Provisioning", "link": "contents/s-23.html#iac-vs-traditional" },
    { "title": "3. Tools Overview: Terraform, CloudFormation", "link": "contents/s-23.html#iac-tools" },
    { "title": "4. Writing Basic Configs", "link": "contents/s-23.html#iac-basic-configs" },
    { "title": "5. Version Control in IaC", "link": "contents/s-23.html#iac-version-control" },
    { "title": "6. Testing and CI/CD Integration", "link": "contents/s-23.html#iac-testing-cicd" },
    { "title": "7. Case Studies", "link": "contents/s-23.html#iac-case-studies" }
],
"Monitoring with Grafana": [
    { "title": "1. Introduction to Grafana", "link": "contents/s-23.html#grafana-intro" },
    { "title": "2. Setting Up Grafana", "link": "contents/s-23.html#grafana-setup" },
    { "title": "3. Connecting Data Sources", "link": "contents/s-23.html#grafana-data-sources" },
    { "title": "4. Building Dashboards", "link": "contents/s-23.html#grafana-dashboards" },
    { "title": "5. Creating Alerts", "link": "contents/s-23.html#grafana-alerts" },
    { "title": "6. User Access & Sharing", "link": "contents/s-23.html#grafana-access" },
    { "title": "7. Real-time Monitoring Use Cases", "link": "contents/s-23.html#grafana-use-cases" }
],
"Automation with Ansible": [
    { "title": "1. Intro to Ansible", "link": "contents/s-23.html#ansible-intro" },
    { "title": "2. Inventory Files", "link": "contents/s-23.html#ansible-inventory" },
    { "title": "3. Writing Playbooks", "link": "contents/s-23.html#ansible-playbooks" },
    { "title": "4. Variables and Templates", "link": "contents/s-23.html#ansible-variables-templates" },
    { "title": "5. Roles and Modules", "link": "contents/s-23.html#ansible-roles-modules" },
    { "title": "6. Running Ad-Hoc Commands", "link": "contents/s-23.html#ansible-ad-hoc" },
    { "title": "7. Real-World Use Cases", "link": "contents/s-23.html#ansible-use-cases" }
],

  "Excel for Support Engineers": [
    { "title": "1. Excel UI Overview", "link": "contents/s-24.html#excel-ui" },
    { "title": "2. Formulas & Functions", "link": "contents/s-24.html#excel-formulas" },
    { "title": "3. Data Filtering & Sorting", "link": "contents/s-24.html#excel-filtering" },
    { "title": "4. Charts & Visualizations", "link": "contents/s-24.html#excel-charts" },
    { "title": "5. Pivot Tables", "link": "contents/s-24.html#excel-pivot" },
    { "title": "6. Conditional Formatting", "link": "contents/s-24.html#excel-formatting" },
    { "title": "7. Reporting Use Cases", "link": "contents/s-24.html#excel-reporting" }
  ],
  "Intro to SQL Logs": [
    { "title": "1. Basics of SQL", "link": "contents/s-24.html#sql-basics" },
    { "title": "2. SELECT and FROM", "link": "contents/s-24.html#sql-select" },
    { "title": "3. WHERE Clauses", "link": "contents/s-24.html#sql-where" },
    { "title": "4. Aggregations", "link": "contents/s-24.html#sql-aggregations" },
    { "title": "5. Joins & Relationships", "link": "contents/s-24.html#sql-joins" },
    { "title": "6. Log Querying Examples", "link": "contents/s-24.html#sql-log-examples" },
    { "title": "7. Practice Queries", "link": "contents/s-24.html#sql-practice" }
  ],
  "Basic Scripting with Python": [
    { "title": "1. Python Syntax Basics", "link": "contents/s-24.html#python-syntax" },
    { "title": "2. Variables and Types", "link": "contents/s-24.html#python-variables" },
    { "title": "3. Lists and Dictionaries", "link": "contents/s-24.html#python-lists" },
    { "title": "4. Conditional Statements", "link": "contents/s-24.html#python-conditionals" },
    { "title": "5. Loops", "link": "contents/s-24.html#python-loops" },
    { "title": "6. Functions", "link": "contents/s-24.html#python-functions" },
    { "title": "7. File Operations", "link": "contents/s-24.html#python-files" }
  ],
  
  "Network Security Essentials": [
    { "title": "1. Basics of Network Security", "link": "contents/s-25.html#network-basics" },
    { "title": "2. Threats and Vulnerabilities", "link": "contents/s-25.html#threats-vulnerabilities" },
    { "title": "3. Firewalls and VPNs", "link": "contents/s-25.html#firewalls-vpns" },
    { "title": "4. IDS and IPS", "link": "contents/s-25.html#ids-ips" },
    { "title": "5. Authentication Methods", "link": "contents/s-25.html#authentication-methods" },
    { "title": "6. Wireless Security", "link": "contents/s-25.html#wireless-security" },
    { "title": "7. Security Best Practices", "link": "contents/s-25.html#security-best-practices" }
  ],
  "CompTIA Security+ Prep": [
    { "title": "1. Security+ Overview", "link": "contents/s-25.html#security-overview" },
    { "title": "2. Threats, Attacks & Vulnerabilities", "link": "contents/s-25.html#threats-attacks" },
    { "title": "3. Architecture and Design", "link": "contents/s-25.html#architecture-design" },
    { "title": "4. Identity & Access Management", "link": "contents/s-25.html#identity-access" },
    { "title": "5. Risk Management", "link": "contents/s-25.html#risk-management" },
    { "title": "6. Cryptography", "link": "contents/s-25.html#cryptography" },
    { "title": "7. Exam Practice & Tips", "link": "contents/s-25.html#exam-practice" }
  ],
  "Incident Response Basics": [
    { "title": "1. Intro to Incident Response", "link": "contents/s-25.html#ir-intro" },
    { "title": "2. Incident Types", "link": "contents/s-25.html#incident-types" },
    { "title": "3. Preparation Phase", "link": "contents/s-25.html#preparation-phase" },
    { "title": "4. Detection and Analysis", "link": "contents/s-25.html#detection-analysis" },
    { "title": "5. Containment Strategies", "link": "contents/s-25.html#containment-strategies" },
    { "title": "6. Eradication & Recovery", "link": "contents/s-25.html#eradication-recovery" },
    { "title": "7. Lessons Learned & Reporting", "link": "contents/s-25.html#lessons-reporting" }
  ]




};

