# From Zero to Hero (with SDD superpowers)
**Ricardo Samaniego**  
_February 27, 2026_  
ricardo.samaniego.lopez@gmail.com  

## Introduction
This document is simply a log record of my dive into the Spec Driven Development (SDD) methodology. My knowledge of AI-driven software development prior to what is described here does not go beyond generating a few random snippets of C++ code through isolated queries to ChatGPT (call it “_kindergarten vibe coding_”).  

This story began when a business manager at a software company asked me if I had any previous experience with SDD. Although I was aware of the existence of AI-based development methodologies beyond vibe coding, I had to admit that I had none. The truth is that, at the time of writing this document, virtually no product managers have meaningful experience in this area. These methodologies have only existed for about six months. GitHub's Spec Kit was launched in September 2025; Amazon launched Kiro, its AI-based IDE, in July 2025; and Tessl incorporated SDD into its framework through Spec Registry, launched in open beta in September 2025. In this document, we are referring, of course, to “AI-driven SDD”, not traditional specification methodologies.  

Following this conversation, and driven by curiosity, I began to do some research on SDD. As a Product Manager, what I read about this methodology appealed to me deeply, and since I tend to think better by playing and tinkering than by solely reasoning abstractly, I began to run some tests and play around with some tools. To my surprise, in about eight hours of total dedication, I had a prototype of a coherent solution running on my computer (an order picking solution for warehouse PDAs), with impeccable screen design, full responsiveness, and seamless user flows. All this after having to notify the AI model of bugs in the program only two or three times throughout the entire process. What's more, I didn't write a single line of code. I couldn't have, since I chose a technology stack that I don't master, with languages and development frameworks that I don't fully understand (although I come from a technical background, I haven't written a single line of code in over seven years, and in any case, I've never been a full-stack developer).  

**So what is SDD all about?** You may have read that SDD is a methodology that places specifications (functional, technical, and design) at the center of the development process, rather than focusing on source code. Thus, a change in the product requires a change in the formal specification, from which the code is subsequently derived.

Yes, this also happens in most other development methodologies, but the key difference is that in this case you don't use the specification to program and then throw it away. It's not even a matter of keeping it up to date for the evolution and maintenance of the solution. In this case, **the specification IS the source**. You only edit the specification; you never touch the source code directly. If you want to modify or add functionality, you update the specification based on that and then regenerate the code from it. That's why the rise of this methodology is happening at the same time as the rise of AI-driven development.  

In this document, I want to highlight two key aspects of SDD that are closely related: **procedure** and **context**. The main objective is to solve most of the major problems of software development using AI: unstructured code, screens that look like they were made by different designers, a mixture of paradigms and standards in the same project, scalability issues, poor code readability, lack of overall consistency in the developed application, etc. In fact, every time we ask an AI agent to develop a method, class, screen, or functionality, it does so in the way it considers most appropriate at that moment, without taking into account everything that has been done previously, or the project goals as a whole. Most of these problems are not due to the limitations of the agent itself, but rather to the fact that the agent is assuming everything it does not know (we have not provided it with that information due to the lack of an adequate **procedure**), nor is it taking into account the **context** of the project (since it is unaware of it).  

When I say that both issues, procedure and context, are closely related, it is precisely because the procedures we follow when applying SDD are primarily aimed at generating all the context necessary for the development of each screen and each functionality, while also ensuring that at each individual step (at each prompt), the AI model has access to the necessary information (which does not necessarily have to be all the information, given the context window limitations inherent in any AI model). Of course, in SDD, specifications are generated in a machine-readable format, typically in markdown and with a folder structure suitable for subsequent management by the IDE and the AI model. In addition, an SDD methodology clearly defines how this specification data must be structured.  

All SDD methodologies cover at least four stages in the creation of a software product:  

- **Specification** - We have discussed this above: what problem does the application solve? For whom? What results should it produce?
- **Plan** - How are we going to meet the above requirements? With what technology stack? What architecture will we use? What are our standards?
- **Tasks** - This involves generating the instructions to carry out the above, task by task. As in traditional methodologies, a task must generate a result in the form of a functional modification and be testable. The approach is very similar to TDD in the sense that it is important not to leave functional gaps for the AI agent to fill, and validation tests must be explicit.
- **Implementation** - The agent performs the tasks one by one, runs the validation tests, and provides the developer with the results report. The developer reviews it and, if there is anything to modify, gives new instructions to the agent that modify the specification to regenerate the code from it and repeat the cycle.

The developer's job, therefore, is not to write code, but to provide specification, instructions, and verification.  

## The SDD framework and toolkit
I searched the internet for different tools that implement the SDD methodology and found the following:  

- Spec Kit (GitHub) - https://github.com/github/spec-kit
- Kiro (Amazon) - https://kiro.dev/
- BMAD - https://github.com/bmad-code-org/BMAD-METHOD
- Tessl - https://tessl.io/
- OpenSpec (Fission) - https://github.com/Fission-AI/OpenSpec
- Agent OS (Builder Methods) - https://buildermethods.com/agent-os

Let me be clear: this is not meant to be an exhaustive comparison of all SDD tools. I simply skimmed through the documentation, as well as the opinions expressed in some analyses I found here and there, before deciding on one of the available options. In the end, I chose Design OS and Agent OS, from BuilderMethods.com  

The main reason was the comprehensiveness of its methodology for professional environments. It is a lightweight system for defining and managing coding standards in AI-powered software development, based on a three-layer approach:  

1. **Standards**:
    - **Tech stack** - Languages, frameworks, libraries, tools.
    - **Code style** - Formatting rules, naming conventions, preferences.
    - **Best programming practices** - Development philosophy, patterns, testing.
2. **Product**:
    - **Mission** - What, for whom, why.
	- **Roadmap** - Features, progress plan.
	- **Decisions** - Key architectural and technical choices.
	- **Product-specific stack** - Specific versions and configurations for this project.
3. **Specification**:
    - **Requirements** - Goals, user stories, success criteria.
	- **Technical specifications** - API design, database changes, UI requirements.
	- **Tasks breakdown** - Step-by-step trackable implementation plan with dependencies.

Note that the standards layer can be as comprehensive as you want it to be, allowing you to include your organization's entire development methodology: code style guide, programming best practices, design parameters, recommended (or prohibited) technologies/frameworks, and much more. You could even potentially include some of the aspects imposed by the standards your organization is certified in.  

So, your company/team can maintain a set of **standards** for different product types (different architectures, different stacks, different clients, or a combination of these). For each single project you simply fork these standards, modify or refine those aspects that you deem appropriate, thus ensuring that your project will be in line with the desired practices.  

I also find the separation between the **product** functionality layer and the **detailed** specifications layer to be very appropriate and natural, as is assigning functions to a **Product Manager** (product functionality, strategic decisions, roadmap) and a **Technical Product Owner** (specification details, tasks, sprints).  

Another important advantage of Agent OS is that it is designed to complement tools like Claude Code, Cursor, and other AI coding assistants, not to replace them. Agent OS is completely agnostic when it comes to other tools. Although it is optimized for use with Cursor and Claude Code, you can use whichever IDE you prefer, your favorite development stack, or the AI models you like best (Claude Code, Copilot, Composer, etc.). What's more, it is completely open source (MIT license).  

It should be noted, however, that while other solutions such as Spec Kit or Kiro are backed by software development giants (GitHub, Amazon, etc.), Builder Methods is a micro-company that seems operated as a “_one-man army_”. As SDD methodology and tools evolve, we will see many changes throughout this ecosystem, and it is important to bear in mind that some players are much better positioned than others. That said, today the Agent OS methodology is the one that appeals to me the most, and hey, at the end of the day it's open source. It's not as if someone is going to shut down what I already have, although of course the developer could disappear completely, discontinue its development, and maybe no one picks it up from there.  

## The project
The project I chose was an order picking solution for warehouses, which I will call "**Simple Picker**", with client-server architecture. I chose this solution because it met several requirements I found interesting:  

- It is not an overly complex solution, so I should be able to implement something reasonable in a short time, if the tools and methodology allow me to do so.
- It is a solution that I have already created in the past, so I am very aware of the functional problems to be solved in the process, both obvious and hidden. Will we be able to create a good specification using SDD? Or, on the contrary, will we have to put in a lot of manual effort to ensure that there are no gaps in the specification that could lead to subsequent inconsistencies?
- It has the three minimum components of a professional solution: front, back, and persistence. I felt that a SaaS solution or something with a microservices architecture would be beyond the scope of this test. Furthermore, I thought that more complex architectures would require the participation of a Technical Lead, given my limitations.

Simple Picker is a warehouse picking app that guides operators through order fulfillment using PDAs or smartphones. It drives productivity by leading operators to exact locations and enforces barcode validation to prevent picking errors. Orders are loaded via simple JSON, and the app tracks the full lifecycle from pending to served.  

**Screens/sections**:  
1. **Order List** — Browse and manage orders. View pending, in-progress, cancelled, and served orders; take an order (reserving it for me, so other operators will not serve again the same order while I am doing it); see which orders are blocked by other operators; retake unfinished orders or cancel orders.
2. **Picking View** — Active picking flow. Shows order metadata (client, priority, comments, type), guides the operator line by line with location codes, validates barcode scans (by product or by location, depending on the order type), tracks quantity picked per line, and allows closing the order at completion or leaving it unfinished.
3. **Dashboard** — Warehouse progress overview. Displays orders pending, orders completed today, orders cancelled today, and orders received today. Acts as a home screen for accessing the other sections.
4. **Order Import** — Load orders into the system. Accepts JSON format with order metadata, lines (reference, quantity, location), and order type (by reference or by location).
5. **User menu** - User identification, password change, language selection and logout.

## The tools

So, to get started I needed to set up my development environment. Keep in mind that I haven't written code in many years and have never been a full-stack developer, so not only did I not have any of the tools I needed installed on my PC, but I wasn't even entirely sure what I needed.  

The first thing was to install an IDE. Since this project was focused on AI-driven development and Cursor was recommended by Agent OS, the decision was clear. I also installed Claude Code, again on the recommendation of Agent OS (but I ended up using the AI chat integrated in Cursor, with the agent set to "_auto_"):  

- Cursor (https://cursor.com/). AI-assisted IDE (integrated development environment). It is a fork of Visual Studio Code.  
- Claude Code (https://code.claude.com/). AI-powered coding assistant with a command-line interface.  

Next, I chose to use the **PERN** stack for this development. Why? Because I needed to use one, and I assumed this was just as valid for this project as any other. Don't ask, it wasn't a deeply reasoned choice. Let's just move on.  

Being unsure of what I needed to start with PERN, I followed up [this](https://medium.com/@ritapalves/get-started-with-the-pern-stack-an-introduction-and-implementation-guide-e33c55d09994) online introduction and implementation guide.  

So, following that article, I ended up installing the following:  

- Docker (and docker-cli) - https://www.docker.com/
- Node.js - https://nodejs.org/en/download/
- npx - https://www.npmjs.com/package/npx
- pgAdmin - https://www.pgadmin.org/

PostgreSQL is not necessary, as it will be installed as a Docker container. pgAdmin is not mandatory, but useful to create the database schema and manage it later.  

I already had other technical tools and packages installed, such as git, Python, a markdown editor, etc.  

**NOTE:** I have been a Windows user for the last seven years, although I come from Linux. Therefore, when it comes to the command line, I have always felt much more comfortable with bash than with PowerShell, so I usually work with WSL2. For this adventure, I ended up using a mixture of both (git in WSL2, npm in PowerShell...), which actually gave me a few problems. Although I don't think this should be very relevant, it is possible that some of the steps I mention may be slightly different if you do everything entirely from PowerShell. Keep in mind that the Agent OS scripts that must be executed by a human, not by an AI agent, are written in bash, so you will need WSL for that, even if you do everything else in PowerShell.  

## Let's get to work!

So far, I have been talking exclusively about Agent OS, but in fact I have used two related tools from the same author: **Agent OS** and **Design OS**. Design OS is best used for new products. Then you switch to Agent OS after the initial build with Design OS components. Everything I mentioned in the introductory chapter about Agent OS applies to both.  

### The design

So, let's begin with Design OS. You can follow the installation instructions [here](https://buildermethods.com/design-os/installation).

As I mentioned earlier, I used the Cursor's integrated chat to advance through the design procedure of Design OS (with agent set to "_auto_"), so I assume that many of my prompts, if not most, ended up in Composer, although it's possible that others went to Claude Code. Actually, since I used “_auto_” mode, I have no way of knowing. Official Design OS documentation instructs to use directly the Claude Code interface. Use whatever suits you better.  

Design OS provides a web interface that shows the progress of the design process. It is great for browsing the process and the generated screen and documentation, but most of the work will be done through your AI chat window, and all the documentation is created in a tidy structure of markdown documents, ready to be consumed later by your AI agents.  

Once I installed Design OS, I started the design flow by executing the "_/product-vision_" command in the AI agent chat. This command instructs the agent to guide the product vision description, following a conversational process. There are very specific guidelines about the process it has to follow and the aspects that have to be covered. You can review the prompt for that command in the Design OS GitHub ([here](https://github.com/buildermethods/design-os/blob/main/.claude/commands/design-os/product-vision.md)). Another great aspect of Design OS (and Agent OS) is that you can edit all these commands to adapt them to your specific taste. I used the default commands for all the steps of this example.  

After executing this command, the agent first asked me for a briefing about the general product objectives and goals, the problem it aims to solve and who is it for. I provided a short general description covering all these aspects (~300 words). The agent then continued asking about the desired app name and very specific details about the description given, with the clear goal of filling in the gaps I left in it. Specifically, it asked about order types, how to handle barcode scanning, concurrency of operators (good point), and other aspects. In general, from the questions asked by the AI agent throughout the process, it appears that it is quite good at anticipating problems and detecting gaps in the given specification. It also made a proposal about the main areas of the solution, covered by a set of proposed screens and user workflows, which I refined, modified, and clarified throughout the conversation. At the end of this conversation, the agent created the following specification documents (all in markdown format):

1. **Product Overview** - descriptions, problems to solve, solutions given by the product, and key features.
2. **Product Roadmap** - high level milestones.
3. **Data Shape** - data that the frontend components expect to receive.

The agent itself told me to review those files, indicating any modifications I considered necessary, and telling me that as soon as I was satisfied with the content, we could move on to discuss the design of the app using the “_/design-tokens_” command and then shaping each screen using the “_/shape-section_” command.

The **conversational process** for all these steps is similar: the agent guides the process step by step, following the methodology indicated by the guides that make up each Design OS command (as in the case of the product-vision command). Sometimes the agent simply starts by asking questions, beginning with general ones and then refining them to more specific ones. On other occasions, the agent makes assumptions and offers an initial suggestion, which you can accept, modify, or reject entirely. Gradually, the application takes shape in terms of color palette, typography, layout, and navigation. In my case, I opted for an app with a minimalist header and no side menu. The header would simply contain the logo on the left (which acts as a link to return to the home screen at any time) and the user menu on the right (with a drop-down menu for actions such as changing the language and password, or logging out). A main screen would act as the home screen, where users could view a dashboard of general data and, through a series of cards, access the rest of the important sections of the app (order list, order import). From there, the main workflow would always be a round trip between the order list and the picking view, as operators select orders and serve them line by line.  

Once the agent no longer had any questions about the general aspects of the UI and I was happy with the design, several more markdown documents were generated. Along with these specification documents, Design OS generated **mock-ups** for the app shell, the main navigation bar, and the user menu. In reality, the term mock-up does not do justice to what the AI agent generated at the end of this process, since we are talking about functional React components, each with its own _tsx_ file, although without any logic behind them. These mock-ups were accessible through the Design OS frontend, where it was possible to interact with them, switch between different screen sizes to check their responsiveness, etc. Notably, at this stage the AI agent did not make a single mistake. I thoroughly tested these components without finding a single bug, a single misaligned component, a scroll bar appearing where it shouldn't, or a single error, however small, in the responsive behavior of the application.   

Once these specifications and screen designs were reviewed and accepted, we moved on to discussing each **user workflow** and each **screen** one by one (order list, picking view, dashboard, order import, and preferences menu). Here, the conversation process was similar to what had been done so far. The questions, however, became increasingly specific in order to avoid gaps and ambiguities. My corrections and clarifications also became more abundant and specific. We discussed workflows, screen formats, which data must be shown and how to show it in each section, data filtering, data ordering, pagination, order lifecycle, user actions and their outcomes, error management, data models, specific details about components and aspects of UX/UI, and many other things. After each step, Design OS provided a summary of the specifications, generating the detailed markdown specification documents and the React screens for each section so that I could review them and, once satisfied, move on to the next screen/process.  

Throughout this design process, the React application only threw an error once, specifically in the order list view. I copied the exception and reported it to the AI agent, which quickly identified a redundant type import issue, corrected it, and we were able to continue without further interruption. At no point did I need to review a single line of code, open any _tsx_ file, or go into technical implementation details directly related to the code or architecture.  

Once fully satisfied with the overall result, I executed the command "_/export-product_", which generated a _product-plan.zip_ file containing a directory structure with the product overview, the detailed functional documentation for every milestone (with each milestone assigned to one of the screens and covering all the user workflows that can be performed on them), UI components, callbacks, design tokens, instructions for building each screen, specific tests for every milestone/screen and user flow, sample data, and prompts for the AI agent to execute these instructions.  

At that point, the first complete version of the application specification was finished, and we could move on to implementation.  

### The coding standards

As stated above, for the implementation part we moved to Agent OS. Agent OS has two parts:  

- **Base installation** - Typically resides in the user's home directory (_~/agent-os/_). Stores profiles, scripts, and commands for the AI Agent. These are the source files for every new project. Holds the general company/team instructions, standards, commands and agents.
- **Project installation** - Lives in each project directory (_your-project/agent-os/_). Typically, it starts with a copy of the base installation, modifies that base and adds specifications and product documentation specific to that project.

The base installation supports the definition of different sets of coding standards for different project types. Install it just by following the [instructions](https://buildermethods.com/agent-os) provided in the documentation.  

Remember what we talked about regarding the three layers of specification that AgentOS works with (standards, product, and specification)? That's when I started working on it.  

Not being a competent Technical Leader, in my case, I was going to have a lot of difficulty establishing adequate and comprehensive programming standards, so I opted for another approach. A very interesting feature of Agent OS is that it allows you to explore your code base in one or multiple projects to extract your standards from there. Simply by looking at how you have implemented other solutions, it can infer your usual programming practices, your usual technology stack, your code formatting criteria, how you structure code in directories, how you perform testing, your naming conventions, and much other information. Based on this information, Agent OS creates a series of documents as an initial draft of your standards, which you can then refine and polish to the level you want.  

So, in my case, to have a minimal code base, I created the initial project structure, according to the PERN stack. The little I did in this regard, following the instructions in the article about PERN I referenced above, can be summarized as follows:  

- I created the project directory ("_simple-picker_").
- I created a “_server_” directory and a “_client_” directory within the root project directory.
- I initialized the server project by running _npm init_ in the server directory.
- Using npm, I installed [express](https://www.npmjs.com/package/express), [pg](https://www.npmjs.com/package/pg), and [dotenv](https://www.npmjs.com/package/dotenv) in the server directory.
- I initialized the client project by running _npx create-react-app_ in the client directory.
- I installed [axios](https://www.npmjs.com/package/axios) using npm in the client directory.

Once I had followed the above steps, I had the directory structure and minimum code base according to my “standards,” which were nothing more than the standards used by the tools I had installed, since I didn't have any standards of my own, but it had to be good enough to “feed” Agent OS for the purposes of this experiment.  

So, I installed the Agent OS base and executed the command "_/discover-standards_" in my minimal project directory. You can check the details of this command's prompt on AgentOS's GitHub, but broadly speaking, what it does is analyze the structure of the codebase (folders, file types, patterns), identifying different key elements (UI components, styling/CSS, state management, forms, routing, API routes, database/models, authentication, background jobs, error handling, validation, testing, naming conventions, file structure, etc.). In each of these areas, the AI agent identifies patterns, paying special attention to those that deviate from standard conventions or aspects for which standard best practice guides propose different approaches. It looks for consistencies (patterns repeated in different files) and inconsistencies, and then presents the results to the user, asking questions to find out the reason behind each design decision and, finally, arriving at a common pattern, or a few different patterns in which it can determine when to use each one.  

In my case, the AI agent identified that the only thing I had in the directory was a fresh create-react-app setup, mainly with framework defaults but without opinionated patterns. It warned me that this could greatly limit how much information could be converted into appropriate standards and asked me if I wanted to provide new codebases or continue "_drafting standards for things that might evolve_". Given my limitations, I had no choice but to choose the second option, asking it to move forward with what it had and, as far as possible, to use its knowledge of commonly accepted best practices for this technology stack.  

The AI agent proposed focusing on five major areas: project structure, API layer, React components, Testing and "entry and app setup" ("_index.js_" bootstrapping, StrictMode, routing, and top-level layout). We moved forward, area by area, using proposals made by the AI agent and key questions that it asked me as we progressed through each topic, placing special emphasis on those topics where it found gaps or even inconsistencies. Some examples of the questions asked were:  

- Will the API use a consistent envelope (e.g. _{ success, data, error }_), or raw JSON responses?
- Where should the API base URL live (env var like _REACT_APP_API_URL_, config file, or something else)?
- Use function components only (no class components)?
- For styles, prefer separate _.css_ files colocated with the component, or CSS Modules / other approach?
- How should API errors be surfaced in the UI? (e.g. inline error messages, toast/notification, error boundary fallback)

And many more questions for which I provided a decision (sometimes asking for additional clarification on the question or the possible options). There were quite a few times when I simply replied, “Use your knowledge about the commonly accepted best practices for this topic and derive my standards from that”, which is clearly not ideal when defining an organization's standards, but in many topics, that was all I could provide.  

Despite starting from a very small codebase (or perhaps because of it), this became a fairly long conversational process, but it eventually concluded with a series of drafts proposed by the AI agent, which were transformed into an orderly set of markdown files, along with an index of standards in YAML format. Specifically, the following structure was generated in the Agent OS base installation directory:  

- standards
    - index.yml
	- api
	    - axios-layer.md
	- global
	    - entry-setup.md
		- naming-conventions.md
		- project-structure.md
		- tech-stack.md
	- javascript
	    - auth.md
		- error-handling.md
		- forms.md
		- react-componentes.md
		- routing.md
		- state-management.md
	- testing
	    - testing-library.md

As you can see, it is a very comprehensive set of standards covering different programming practices in all major areas.  

After this, I asked the AI agent to review all the generated standards documentation one last time as a whole, to detect any gaps or inconsistencies. During this review, it raised some minor issues that we resolved in a few minutes.  

Once satisfied with the result, I proceeded to inject these standards into my project using the “_/inject-standards_” command, and we were finally able to launch the implementation of the application.  

### The implementation

The first thing I did was copy the “product plan” folder to the project directory, also importing the Agent OS base installation standards using the “_project-install.sh_” script included in the toolkit. I now had a prompt with detailed instructions for executing each milestone of the project, which in turn referred to all the documentation generated and where each piece of this documentation could be found within the project structure.  

So, I executed the prompt corresponding to each milestone one by one. These milestones were as follows:  

1. Shell
2. Order-list
3. Picking view
4. Dashboard
5. Order import

At each milestone, the AI agent raised questions about integration (how to connect one section to others, if it was not sufficiently clear in the specifications), requirements or user flows that needed clarification, and other issues that had been left out during the specification process.  

Since we did not go into detail about user management and persistence during the specification process, these were two issues that the AI agent raised intermediately: how to manage user/auth data and how to manage order and other entities data in the absence of a backend API for this in the codebase. To move quickly towards a first evaluable prototype, I decided to use a single hardcoded user and persistence via localStorage, so that I would add a connection to PostgreSQL and an authentication system in a second version of the application, once full picking functionality had been achieved.  

Once all the questions had been resolved, the agent presented me with a detailed work plan, including the following:  

- Current status (information, resources, and dependencies already available).
- Architecture of components to be implemented.
- Step-by-step details of the tasks to be performed, with technical details about the execution of each one.
- Summary of files to be generated (js/tsx code, html, css, JSON data files, etc.).
- Definition of done for this milestone.

This plan was also exported to markdown format in real time in the project directory. At this point, I could make comments about any of the previous sections that I wanted to modify, or ask for clarification before deciding to modify something. Once I was satisfied with the details of the plan, I simply proceeded to authorize its execution.  

The execution of the plan can be viewed in real time, although many details happen too quickly to be understood. The commands executed by the AI agent must be approved with a simple click of the mouse. This can be configured to give it modification and execution permissions by default, for which it is advisable to isolate the agent from the rest of the equipment for security reasons (for example, working in a Docker container).  

After executing each milestone plan, the AI agent presented a summary containing the following information:  

- A detailed summary of what was accomplished in each task.
- Done criteria met.
- A list of files created or modified.

It also instructed me to relaunch the project using _npm start_ in the _client_ directory.  

Once again, the quality of the generated product was excellent, producing a very polished application in each iteration, with a clean, functional and fully responsive user interface. Rarely any done criteria was not met and I only had to report a couple of minor bugs to the agent during the entire process. Usually, when I detected a flaw or shortcoming in the application, it was due to some aspect that I had forgotten to specify or clarify properly. For example, after implementing the order list view (a view divided into four tabs, according to the status of the order, and where its entire lifecycle is managed), the only thing I had to correct for the agent was the following: “_Canceling an order from the ‘Pending’ tab in the order list should also raise a pop-up asking for confirmation, similar to the one shown when canceling from the ‘In Progress’ tab, but without instructing the operator to return the picked goods to their original locations._”  

On a few occasions, I decided to introduce some minor additional functionality in the middle of the implementation process to find out if this “minor violation of the methodology” would cause a problem. For example, after finishing the implementation of the picking screen, I asked the AI agent to add audio feedback in the form of a short high-pitched beep to confirm a correct barcode reading and a long low-pitched beep in case of an error. As I expected, given the simplicity of the new feature, despite not being included in the specification process, it posed no problem and was implemented smoothly in a matter of seconds. On another occasion, I requested some minor changes to the interface (little more than a simple reorganization of components), etc.  

I did not make any major changes to the specifications during this stage, assuming that part of the SDD methodology is that these changes should occur in the specification between iterations, not in the middle of the iteration itself (just as we avoid making drastic changes in the middle of a sprint in traditional agile methodologies).  

At this point, I had a fully functional application. It could import orders in a documented JSON format, manage them through responsive views, allow operators interact with them according to the order's lifecycle, serve orders pick by pick using barcode readers, update order status in real time, and display a dashboard with completed and pending work. All this with just eight hours of dedication from a Product Manager plus around fifteen euros invested in AI agent tokens. All this with tons of perfectly structured information, which gave me the peace of mind of being able to make functionality changes and expand the application at any time. What's more, if any technician wants to manually review the project, they don't have to dive directly into scattered source code files, but can simply start by reviewing the technical implementation logs step by step. It's as if every programmer working on a project kept a perfectly detailed and updated activity log, in which every time they made a change to a code file, they wrote not only the “diff” of the change, but also the justification for it.  

### Completing the Experiment

I decided to complete my experiment by finishing the application, so that I would have something ready to put into production. To do this, I structured my roadmap into three additional phases (assuming that the current MVP meant the end of phase 1):  

- Phase 2 - Persistence. Connect the backend to a PostgreSQL server to persist all information related to orders, products, dashboard indicators, etc.
- Phase 3 - Auth. Include real user management, with an administrator profile (to add users, remove them, modify their information, and reset passwords), login screen, etc.
- Phase 4 - Localization. Translation of the application into multiple languages, in this case with the bundles stored in JSON format on the server.

From this point on, I used Agent OS exclusively to specify, instead of Design OS. To do this, I ran the command “_/plan-product_”, indicating to the AI agent that this was a project already in progress for which it could find all the information in the file “_product-plan/README.md_” (remember that this is the project summary file created by Design OS, which references the entire documentation structure). I also indicated that the initial phase (MVP) was complete and where it could consult all the documentation on this progress. With this, the AI agent should have had all the information it needed to continue the project, with a high level of detail. To check this, I asked it to summarize the shortcuts that had been taken so far in the construction of the MVP. The AI agent correctly identified that they focused on two areas (persistence and auth), detailing the use of localStorage for orders, purely in-memory management of products (references), client-only dashboard data management, the existence of a single hard-coded user (“operator”),fields in the user menu without logic behind them (password change, log-out, language change), and the lack of an auth flow. At this point, I provided the agent with a detailed description of the objectives and functionality I expected to achieve in each of the three additional phases mentioned above.  

With all the above information, Agent OS prepared a new product documentation structure, including a detailed roadmap. It was then time to tackle the detailed specification for the next phase.  

I ran the “_/shape-spec_” command, indicating that I wanted to start with phase 2 (this time with the agent in “_plan_” mode). The agent examined the project documentation, and we once again entered into a process of conversational design and refinement, similar to that discussed above for the previous phases of the project. For this phase, the agent prepared a summary of the plan, the tasks to be performed, and the standards to be used for this purpose. Eventually, when I was satisfied with the work plan, I instructed it to begin building the new version. The agent then modified the source code and prepared the SQL scripts for both the creation of the database schema and the migration of the small amount of data existing so far. As in the previous steps, it also created a record of all the actions and changes made to the application code and the project file structure. It also reminded me where I had to provide the database connection data before starting the server (URI, port, user and password). In this case, I noticed that the agent had forgotten to update the roadmap to indicate that this phase had been completed, which I asked it to do.  

So, for each of these additional phases, I repeated the same process I described above for phase 2, then performed the required manual actions, ran the application, and checked the results. In one case, the AI agent asked me to manually edit files that were in the project directory, so I asked it to run that manual process itself, which it did successfully. Otherwise, the result of all these modifications to the application was satisfactory, producing the expected results in all three cases.  

However, at the end of the process, I ran a series of tests and found a very basic bug. I am sure that this bug did not exist in the MVP, which I tested extensively, at least not for all orders, as was now the case, so at some point during the modifications made, this bug was introduced by an AI agent. This bug consisted of the fact that, when serving any order, simply by confirming the pick of the first unit of any order line, the solution moved on to the next one, regardless of the quantity to be picked. Once it reached the last line, it considered the order served, having served only one unit of each product!  

I opened a new conversation with the agent and notified it of the bug, indicating the steps I followed to reproduce it and the correct expected behavior. I asked it to prepare a diagnosis, indicating the possible causes and preparing an action plan to resolve the situation. After a few minutes of exploring the code and thinking, the agent found the cause, presented a complete explanation (indicating the code fragments that caused it), and proposed a fix. Using again the Agent OS command “_/shape-spec_,” I asked the agent to plan a new version of the software with this bug fix as the only change. The agent explored the documentation and standards again, then planned the necessary actions to implement the fix. Once I accepted it, it was carried out without any major problems, generating the update summary and updating the roadmap accordingly.  

So at this point, I finally had a complete solution, ready to go into production. In total, this development took around fourteen hours of Product Manager time and around twenty euros invested in AI agent tokens.  

## The conclusion

What surprised me most about this experiment was how structured the entire process became once the specification was treated as the real source of truth.  

For years, software development has struggled with the gap between what we intend to build and what actually ends up implemented. Specifications become outdated, documentation diverges from reality, and new developers must reverse-engineer the system by diving deep into the source code. With SDD, that relationship changes. The specification is no longer just a reference; it becomes the central artifact that drives everything else.  

From the perspective of a Product Manager, this shift is particularly interesting. Traditionally, product roles operate somewhat upstream of engineering: defining requirements, clarifying workflows, and prioritizing features. With SDD, the boundary becomes less rigid. Product thinking, system design, and implementation are tied together through the same structured specification.  

Of course, this experiment was small. A simple warehouse picking solution is far from the complexity of a large production platform. Many questions remain open: how SDD scales to large teams, how specifications evolve over long-lived products, and how governance and review processes should adapt to this new workflow.  

Still, after spending about fourteen hours building a complete working application, without writing code and with a clear, traceable specification, it is hard not to feel that something fundamental is changing.  

If this is what software development looks like at the very beginning of AI-driven engineering, the next few years are going to be fascinating.  
