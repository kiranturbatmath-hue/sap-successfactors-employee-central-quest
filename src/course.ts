import { primary, references } from "./references.ts";
export const levels = [
  [
    "SAP & HR fundamentals",
    "Discover how SAP SuccessFactors works and what it means to be an Employee Central consultant.",
    "The system blueprint",
    "t10",
  ],
  [
    "Platform fundamentals",
    "Set up a safe test instance and find your way around the administration tools.",
    "Access audit",
    "t02",
  ],
  [
    "Foundation Objects",
    "Connect NovaCorp’s legal, organizational, job and pay structures.",
    "The missing department",
    "t13",
  ],
  [
    "Data models & MDF",
    "Design the fields and objects that keep employee records consistent.",
    "The badge registry",
    "t11",
  ],
  [
    "Employee data",
    "Trace personal and employment records through time.",
    "Preserve the past",
    "t14",
  ],
  [
    "Employee lifecycle",
    "Manage hiring, job changes and departures at NovaCorp.",
    "Priya’s first day",
    "t15",
  ],
  [
    "Role-Based Permissions",
    "Give the right people access to the right records and fields.",
    "The salary leak",
    "t03",
  ],
  [
    "Business rules",
    "Turn business policies into executable logic and test the boundaries.",
    "The silent rule",
    "t16",
  ],
  [
    "Workflows",
    "Build an approval route and resolve stalled requests.",
    "The lost approval",
    "t15",
  ],
  [
    "Position management",
    "Plan seats, connect reporting lines and keep Job Information aligned.",
    "A seat at NovaCorp",
    "t21",
  ],
  [
    "Migration & integrations",
    "Validate a data load and connect HR to downstream systems.",
    "Rescue the import",
    "t10",
  ],
  [
    "Implementation & support",
    "Translate requirements, test the solution and support go-live.",
    "Launch day",
    "t10",
  ],
  [
    "Interview & certification prep",
    "Defend your decisions in original practice cases and mock interviews.",
    "The panel interview",
    "t20",
  ],
] as const;
export const ranks = [
  "SAP Explorer",
  "EC Trainee",
  "Junior EC Consultant",
  "EC Functional Consultant",
  "Implementation Specialist",
  "EC Solution Architect",
];
export const help =
  "https://help.sap.com/docs/SAP_SUCCESSFACTORS_EMPLOYEE_CENTRAL";
export const journey =
  "https://learning.sap.com/learning-journeys/configuring-sap-successfactors-employee-central-core-and-position-management";
export const ref = (n: number, id: string) =>
  primary(id) ||
  references[
    (
      { prov: "t01", rbp: "t12", self: "t15", job: "t20" } as Record<
        string,
        keyof typeof references
      >
    )[id] || levels[n][3]
  ];
export const pad = (i: number) => String(i).padStart(2, "0");
// A field, two configurations and two observable outcomes form a tiny, testable case.
// Good values are kept explicit so the engine can test workbook and Studio changes together.
const content = `
#1
erp|What is SAP?|Think of one shared ledger instead of separate shop notebooks. SAP provides business software. Enterprise resource planning (ERP) connects functions such as purchasing and finance through shared processes and records.|Finance needs purchasing commitments and actual payments in one process. Which system should own it?|Finance backbone|Integrated ERP|HR directory|A list of people has no purchasing commitments to reconcile.|Finance can match a payment to the purchase order.|Why would a company connect HR to an ERP system?
hris|HRIS and HCM|A personnel filing cabinet tells you who works here. A coach also helps them grow. A human resource information system (HRIS) stores workforce records. Human capital management (HCM) also covers areas such as development and performance.|The board wants career development alongside staff records. What scope fits?|Program scope|Broader HCM suite|Core records only|Names and dates alone cannot support development planning.|HR can plan for growth alongside record keeping.|What can HCM include beyond core HR records?
cloud|Cloud computing|Renting a maintained workspace saves you from fixing the roof. With cloud software as a service (SaaS), the provider operates the application while customers still manage data, roles and configuration.|NovaCorp subscribes to SuccessFactors. Who operates the underlying cloud service?|Service operations|Cloud provider|NovaCorp HR team|HR manages business configuration and access, without operating the hosted service.|HR plans release testing while SAP operates the service.|Which customer responsibilities remain in a cloud deployment?
suite|The SuccessFactors suite|A campus has different offices for admissions and student records. SAP SuccessFactors brings together applications for recruiting, onboarding, core HR, learning and more. Configured handoffs connect these areas.|Choose where to track applicants before they become hires.|Candidate pipeline|Recruiting|Employee Central|A workforce record alone does not manage job applications.|A selected candidate can move into the configured hire process.|What needs to pass from recruiting into core HR?
ec|Meet Employee Central|Imagine one staff register shared by every office. Employee Central (EC) is the core HR application for workforce and organization data. Dated records help teams answer who worked where and when.|Two spreadsheets disagree about a worker’s current department. Which source should NovaCorp maintain as authoritative?|Workforce master|Employee Central|Local spreadsheet|The other office still sees a conflicting assignment.|HR and connected systems can use the same dated job record.|Why is a shared employee record useful to payroll?
life|The employee lifecycle|Think of chapters in one book. The employee lifecycle spans hiring, internal changes and leaving. Events record the kind of change so HR can follow a worker over time.|A current employee moves to another team without leaving. Choose the lifecycle action.|Team move|Transfer|New hire|A second hire risks duplicate records for one continuous employment.|A dated job change preserves the earlier team.|How does a transfer differ from hiring?
consult|The consultant’s role|Like an architect interviewing a family before drawing plans, a functional consultant discovers business needs, maps them to supported configuration and tests results with users.|A manager asks for a new approval step without saying when it applies. What should happen first?|First workshop|Clarify scope and exceptions|Activate for every change|All changes now face an extra approval including low-risk edits.|You can document the affected events and agree on a test case.|How do you convert a request into a testable requirement?
#2
admin|Admin Center|Think of a school office with separate keys for each drawer. Admin Center exposes management tools inside an instance according to enabled features and permissions.|An authorized HR administrator needs to update a permission role. Where should they look?|Administration area|Admin Center|People Profile|A profile shows information about a person, without the role editor.|Manage Permission Roles is available with the right admin access.|Why might two admins see different tools?
prov|Provisioning|The building control room is separate from the front office. Provisioning contains restricted implementation settings. Access requires authorized SAP or partner personnel and applicable customer approval. An ordinary admin login is insufficient.|A required company switch is available only in Provisioning. Who should handle it?|Restricted change|Authorized implementation partner|Any HR administrator|Admin Center access alone cannot open Provisioning.|The authorized specialist checks approvals and prerequisites before changing the switch.|How do you handle a Provisioning-only requirement as a customer admin?
profile|People Profile|Like a digital staff folder, People Profile organizes a person’s details into sections. Layout, data configuration and permissions influence what appears.|A manager wants to review the current assignment of an employee they may view. Which record should appear?|Profile section|Job Information|Personal Information|Name and birth details do not show the current reporting line.|The manager sees the permitted department and supervisor.|Why can a configured profile field still be invisible?
pick|Picklists|Like a menu, a picklist limits choices to maintained values. Labels can be translated while codes provide stable references for interfaces.|An integration must recognize the same option after translation. What should the mapping use when the template expects an external code?|Option key|External code|Displayed label|A translated label breaks a literal text match.|The same code resolves across languages.|What happens when labels are translated?
instance|Instance environments|Use a rehearsal stage before opening night. A test instance lets teams validate changes separately from production. Do not assume settings or data are identical.|Test a new termination rule safely. Which environment should receive the first trial?|Trial environment|Test instance|Production|A trial can disrupt actual records and approvals.|The team can test exceptions on fictional records and plan deployment.|What should be compared before moving a tested change?
tools|Finding admin tools|A library catalog locates a shelf, while a key grants access. Action Search helps find available tasks. Search cannot grant missing permissions.|An enabled tool is missing for one administrator only. What should you compare first?|Diagnostic step|Effective permissions|Company logo|Branding does not grant tool access.|A role comparison reveals the missing access grant.|How would you investigate a missing admin tool?
#3
entity|Legal Entity|Like the registered owner of a school, a Legal Entity identifies an employing organization. Its country or region helps determine local data requirements. It can appear as Company in Job Information.|Priya’s contract names NovaCorp India as employer. Which entity belongs on her record?|Legal Entity|NovaCorp India|NovaCorp UK|A UK company selects the wrong employing context for this contract.|The Indian employer can be linked to the Bengaluru assignment.|How does Legal Entity differ from work location?
unit|Business Unit|A retailer might run distinct business lines. A Business Unit represents a major function. NovaCorp groups internal services together in its own hierarchy.|People Operations serves internal teams. Select the parent unit defined by NovaCorp.|Business Unit|Corporate Services|Retail|Retail reporting now includes internal service teams.|The division rolls into the internal services branch.|Is a Business Unit always a geographical region?
division|Division|Like the arts wing within a college, a Division groups related functions. Associations can link divisions to business units and departments.|NovaCorp places the HR team in the division responsible for people operations. Pick its division.|Division|People Operations|Product Design|The chart groups HR with designers.|The HR department can be offered in the people branch.|How do associations help filter departments?
dept|Department|Like a classroom grouping students, a Department groups workers into a team. A valid department code allows consistent staffing reports.|Assign Priya to the team that manages personnel records.|Department|Human Resources|Engineering|Staffing reports overstate engineering headcount.|The HR team count includes the new hire.|Why use a department code instead of typing its name?
location|Location|A building address tells you where someone works. A Location represents a work site, which can be different from the employer’s registered office.|Priya works at the Bengaluru office. The registered office is in Mumbai. Select her work site.|Location|Bengaluru|Mumbai|The site report would send Priya’s desk request to Mumbai.|Bengaluru receives the seat request.|Can employees of one Legal Entity work at different Locations?
cost|Cost Center|Like an expense envelope, a Cost Center assigns costs to a budget unit for finance. It is separate from the reporting hierarchy.|Finance charges HR payroll to CC-410. The product budget uses CC-820. Choose the HR posting code.|Cost Center|CC-410|CC-820|HR cost is charged to the product budget.|The accounting interface can post HR expense to CC-410.|Why might cost centers differ from departments?
job|Job Classification|Like a reusable job description, a Job Classification defines a type of work shared by many employees. A position represents a specific seat.|The new seat uses NovaCorp’s HR Executive job description. Which job code should be attached?|Job Classification|HR Executive|Software Engineer|The job catalog supplies engineering attributes to an HR seat.|Several seats can now reference one HR job definition.|Why can several positions share a job classification?
grade|Pay grades and ranges|A pay grade is a shelf for comparable jobs. A pay range can specify minimum, midpoint and maximum for a combination of criteria. A grade by itself does not set salary.|The approved HR Executive band is G4, while HR leads use G6. Select the grade for an executive.|Pay Grade|G4|G6|A lead range could be used to evaluate an executive’s pay.|The job can reference the approved executive band.|How is a grade different from a pay range or actual salary?
assoc|Object associations|Like choosing a city after choosing a state, an association links objects. When configured for filtering, a parent choice narrows valid child values. NovaCorp uses one division per department in this lab.|HR has disappeared after People Operations was selected. Link HR to the division it belongs to.|HR linked to|People Operations|Product Design|The filter excludes HR because it points to a different division.|HR is available under People Operations.|How would you diagnose a valid department missing from a dropdown?
#4
cdm|Corporate Data Model|Like a building plan, the Corporate Data Model (CDM) defines the structure of legacy XML-based Foundation Objects. A definition is distinct from its saved records.|A legacy XML Foundation Object needs a supported field label change. Which definition should the specialist inspect?|Legacy structure|Corporate Data Model|Manage Data|Manage Data maintains MDF records and cannot redefine this legacy field.|An authorized specialist can check the XML field definition.|Which foundation objects still require XML configuration?
csc|Country-Specific Corporate Data Model|A regional building code adds local requirements to a general blueprint. Country-specific corporate XML extends supported legacy Foundation Object definitions by country or region.|A supported legacy location field applies in one country only. Choose the appropriate extension.|Local foundation XML|Country-Specific Corporate Data Model|Global Succession Data Model|The employee model is the wrong structure for this legacy object.|The specialist can inspect the local foundation field configuration.|When is a local corporate extension appropriate?
sdm|Succession Data Model|Like a blank staff form, the Succession Data Model (SDM) defines employee HRIS elements and fields in EC. Other platform elements can also use this model.|Trace a standard employee Job Information field to its underlying model.|Employee structure|Succession Data Model|Corporate Data Model|The corporate XML covers legacy foundation structures.|The team finds the jobInfo element in the employee model.|Why does a model called Succession matter to EC?
css|Country-Specific Succession Data Model|A local insert in a staff form collects details needed for one country. Country-specific employee model definitions support localized fields in applicable HRIS elements.|A supported employee field should apply in one region. Find the employee model extension.|Local employee XML|Country-Specific Succession Data Model|Country-Specific Corporate Data Model|The corporate extension describes foundation data, not employee elements.|The localized employee definition can be checked against the base model.|Why avoid making a local field mandatory worldwide?
mdf|Metadata Framework|Like a form designer, Metadata Framework (MDF) supports configurable objects, relationships and rules through metadata. It lets administrators maintain supported definitions without editing their XML.|NovaCorp needs a custom registry of access badges. Choose a framework for a custom object.|Registry design|MDF|Static picklist|A list of options cannot hold each badge’s issue data and owner as structured records.|The team can define a badge object and store multiple records.|What is metadata in a custom object?
generic|Generic Objects|Like a reusable library card template, an MDF Generic Object defines a kind of record with fields. An external code identifies a record within the chosen design.|Two badges can have the same display name. Choose a unique identifier for each.|Badge key|Unique badge code|Shared label|Two records called Visitor cannot be distinguished by label alone.|The code BADGE-01 identifies one badge record.|How would you design a stable object key?
hrisField|HRIS elements and fields|Like a form section containing boxes, an HRIS element groups related fields. Job Information uses the jobInfo element and includes department and location.|Find the employee element containing a department assignment.|HRIS element|jobInfo|personalInfo|The personal section holds biographical details instead of the job assignment.|The department field is reviewed in the employment context.|How do elements and fields relate?
bcui|Manage Business Configuration|Like a control panel for a form, Manage Business Configuration (BCUI) exposes supported employee model settings through Admin Center. Availability depends on permissions and configuration.|Review the enabled status of a supported Job Information field through the admin interface.|Field tool|Manage Business Configuration|Manage Data|Editing an MDF record does not enable an employee HRIS field.|An authorized admin can inspect the jobInfo field settings.|What else should you check after enabling a field in BCUI?
definition|Configure Object Definitions|Like adding a column to a blank form, Configure Object Definitions changes the structure of an MDF object. A field type controls which values fit.|Store a badge expiry date with date checks. Choose its data type in Configure Object Definitions.|Expiry field type|Date|Free text|Free text accepts impossible dates and inconsistent formats.|The date field can be checked before storing a record.|Where would you add a field to a custom MDF object?
data|Manage Data|A completed form is an instance of a template. Manage Data maintains individual MDF records where the user has permission. Legacy XML foundation records use Manage Organization, Pay, and Job Structures.|The badge object already exists. HR needs to add record BADGE-01. Select the record editor.|Record tool|Manage Data|Configure Object Definitions|Changing the template creates no individual badge.|HR can enter a specific badge code and expiry.|How do you distinguish an object definition from a record?
#5
person|Person and employment|A reader can have one identity and several library memberships. A person holds identity data while employment describes a work relationship. Multiple employments may be supported.|Sam starts a second permitted assignment. Where should shared identity details live?|Identity owner|Person|One job record|A job-specific copy can disagree with another assignment.|Both assignments can reference the same person.|Can a person have more than one employment?
personal|Personal Information|Like a dated name on an ID card, Personal Information holds details such as a legal name that can change over time. Permissions protect these fields.|A legal name changes from May. Where should the new name be recorded?|Name record|Personal Information|Job Information|The job section does not update the person’s legal name.|The name history can reflect the effective change.|Which data follows the person across employments?
employment|Employment Information|Think of a contract cover sheet. Employment Information contains relationship details such as hire date. Job changes can occur within one employment.|A worker moves desks in June after joining in January. Which date remains the hire date?|Hire date|1 January|1 June|The desk move incorrectly restarts service in this example.|The original start of the employment is preserved.|How do hire date and job effective date differ?
jobInfo|Job Information|A dated seating chart shows the team, role and manager at a particular point. Job Information holds assignments and references organizational objects.|A supervisor changes next month. Where should a new manager assignment be recorded?|Manager record|Job Information|Compensation Information|The pay record does not update the reporting line.|The dated assignment shows the supervisor from the intended date.|What foundation data does Job Information reference?
comp|Compensation Information|Like a pay agreement with separate lines, Compensation Information holds pay-related data with associated pay components. Payroll calculates actual pay using the relevant inputs.|A monthly base amount changes, with no job change. What should HR update?|Base amount|Recurring pay component|Job title|Renaming the role does not change the base amount.|The configured recurring component carries the new value.|How does EC compensation data relate to payroll processing?
relations|Job Relationships|A dotted line on a team chart may represent a second contact. Job Relationships can identify people such as an HR manager in addition to the line manager.|Add an HR contact while retaining the supervisor. What should HR maintain?|HR contact|HR manager relationship|Overwrite supervisor|The worker loses their correct direct reporting line.|Both the supervisor and separate HR contact remain identifiable.|How can a workflow find an HR contact?
dated|Effective dating|Like scheduling a new timetable for Monday, effective dating marks when information applies. On a given date the applicable row is the latest valid one starting on or before it.|A promotion starts 1 July 2027. Keep the old role throughout June. Choose the start.|Change starts|2027-07-01|2027-06-01|June now reports the higher role a month early.|The job switches at the July boundary.|How would you test both sides of an effective date?
history|History and future records|A calendar can include past and future appointments. A future row can exist without replacing the current one. As-of reporting asks what applies on a specific date.|A promotion starts in July. Which snapshot confirms the previous role on the day before it starts?|As-of date|2027-06-30|2027-07-01|The new row already applies on 1 July.|The June snapshot still shows the prior role.|Why might a saved future change be absent today?
insert|Correction or insertion|Fix a spelling error on an old page, but add a page for a new chapter. Correct edits an existing slice. Insert creates a new effective-dated slice. Permissions differ.|A real promotion occurs in July. The original hire row was accurate. Preserve it.|History operation|Insert|Correct|Correcting the original slice rewrites the previous assignment.|The old and new jobs have separate start dates.|When is correcting a historical record appropriate?
#6
hire|Hiring an employee|Like enrolling a new student, hiring connects identity, employment and job details. Required fields and duplicate checks depend on setup.|Priya Sharma is joining for the first time. A duplicate check finds no match. Choose the transaction.|Hire transaction|Add New Employee|Rehire|There is no previous employment to reactivate.|A new employment can be created after validation.|Which references should exist before a hire?
event|Events and Event Reasons|An event is a folder such as Hire. An Event Reason is a labeled document inside it, such as New Hire. Configuration connects reasons to events and relevant status behavior.|Priya is joining for the first time. Select the reason mapped to Hire.|Event Reason|New Hire|Internal Promotion|The selected reason describes a change for an existing worker.|The reason matches the Hire event.|Why should event reasons match business actions?
promotion|Promotion|A step up a ladder changes responsibility. A promotion is a dated job change. A pay adjustment may also be needed depending on policy.|An HR Executive becomes an HR Lead with greater responsibility. Pick the reason for this change.|Job change reason|Promotion|Location transfer|Analytics count a site move instead of advancement.|Career reports can identify the promotion.|What should you review alongside a promotion?
transfer|Transfer|Changing seats on the same train preserves the ticket. A transfer within one employment can change department or location while keeping service history.|Sam changes teams at the same employer without a break. What must remain intact?|Transfer handling|Keep employment|Terminate and rehire|A false break appears in the service history.|A new Job Information record can reflect the move.|When might a transfer require additional employment analysis?
salary|Salary changes|Like changing a subscription from the next billing cycle, a salary increase has an effective date. Currency, frequency and pay component all matter.|Finance approves a permanent monthly base increase. Select the kind of payment.|Pay change|Recurring base pay|One-time bonus|Only one bonus would be passed on.|The monthly rate can apply from the approved date.|How do recurring and non-recurring pay differ?
termination|Termination|Checking out of a hotel ends a stay but keeps the receipt. A termination ends an employment and preserves its history. Downstream access and payroll need review.|An employee resigns. HR must retain service records under its retention policy. What should it do?|Departure|Record termination|Delete person|Deletion could remove history required for reporting.|Employment can end while historic service is retained.|What would you test downstream of termination?
rehire|Rehire|A returning library member can reuse an identity. Rehire decisions depend on the existing person match and whether new employment is appropriate.|A former employee returns with the same verified identity. What is the first check?|Returning worker|Review matching person|Create duplicate person|Employment history is split across duplicate identities.|HR can evaluate rehire with the appropriate employment option.|Why might a rehire use a new employment?
self|Employee and manager self-service|Like updating your own address at a bank, Employee Self-Service (ESS) enables personal changes. Manager Self-Service (MSS) allows authorized team actions. Permissions and workflows still apply.|A line manager initiates a report’s transfer. Which self-service scope fits?|Initiator|Manager Self-Service|Employee Self-Service|A self-only permission cannot target the direct report.|The authorized manager can initiate a team change.|How would you prevent employees editing another person’s details?
#7
role|Permission roles and groups|A role is a key ring of actions. A group is a list of people who can receive it. Role-Based Permissions (RBP) connect actions to users and, where relevant, target records.|HR already has a group. Where should you define the actions its members can perform?|Action container|Permission role|Permission group|A membership list alone grants no action.|The role can bundle the approved HR actions.|How do permission groups differ from roles?
granted|Granted users|A door pass is issued to a person. Granted users receive a role through its assignment. They can differ from the people whose records are affected.|Only HR operators should receive NovaCorp’s hiring role. Who gets the role?|Hiring role granted to|HR operators|All employees|Every employee would receive the hiring role.|Only members of the HR operator group receive the grant.|Who acts in an RBP assignment?
target|Target populations|A teacher can mark papers in their own class. The target population defines whose records the role can act on for target-based permissions.|Line managers should see only direct reports. Prevent access to peers and unrelated staff.|Manager target|Direct reports|All employees|Managers can open unrelated worker records.|A manager sees their own reports while an unrelated colleague is excluded.|How would you test a target population?
field|Field-level permissions|A folder may open while one page stays covered. Field permissions can distinguish viewing from editing and can protect sensitive pay data.|HR operators need to read salary for a review but must not change it through this grant.|HR salary field|View only|Hidden|The reviewer sees no salary field.|HR can inspect salary without editing through this grant.|What do you check if a visible record has one missing field?
rbp|Administrator access|An office key does not automatically unlock the payroll safe. Administrative tools and employee data may have separate permissions. Check the exact operation.|Approved HR operators must initiate hires. Select the action for this simulated grant.|HR hire action|Allow hire|Read only|The operator can inspect data but cannot start a hire.|The authorized operator passes the action check.|Why does opening Admin Center fail to prove hiring access?
audit|Troubleshooting access|Check every key a person carries. Permissions can accumulate across roles. Removing one grant may leave another path to the same record.|A manager still sees peer pay after the manager role was narrowed. What should happen to an unintended second grant?|Additional broad grant|Remove after review|Leave active|The extra role continues to grant broad access.|The direct-report restriction can now be tested in isolation.|How would you explain an unexpected positive access test?
#8
logic|IF, ELSE IF and THEN|Like sorting mail by the first matching address, rule conditions select an action. IF checks a condition, THEN acts, and ELSE IF can cover another case.|NovaCorp wants a warning only for hours over 40, with 40 allowed. Which comparison fits?|Hours comparison|Greater than|At least|Exactly 40 also triggers the action.|40 passes and 41 reaches the over-limit branch.|Why test the exact boundary of a condition?
base|Scenarios and base objects|Like choosing the right worksheet before a formula, a rule scenario determines available behavior. The base object gives the rule its starting data context.|The validation reads standard weekly hours on the job. Which context should the designer start from?|Base context|Job Information|Personal Information|The selected context does not expose the job hours directly.|The rule can inspect the configured job hours field.|How does a scenario constrain rule design?
defaulting|Default values|A prefilled form suggests a starting point. Defaults can reduce typing, but should preserve valid user input when the business requires it.|Propose 40 hours only for an empty entry. Preserve a valid 24-hour schedule.|Default policy|Only when blank|Always overwrite|A part-time schedule is replaced by 40.|A supplied 24-hour value survives the default step.|How could a default overwrite intentional data?
validate|Validation rules|A gate can stop a vehicle that exceeds a limit. An error can block an invalid transaction, while a warning can allow it to continue.|NovaCorp forbids records above the agreed weekly limit. Choose a blocking response instead of an advisory message.|Over-limit action|Block save|Warn only|The user can still save excessive hours.|Over-limit entries must be corrected.|When should a warning become an error?
derive|Derivation|A postcode can supply a city. Derivation calculates a value from other facts. Success depends on reliable inputs and the rule assignment.|Map Bengaluru to its site code using the assigned work location. Choose the input for the lookup.|Site source|Location|First name|People with the same name may work at different sites.|The work site maps consistently to BLR.|How is derivation different from a fixed default?
trigger|Rule assignment and triggers|A doorbell needs wiring as well as a button. Rule assignment connects logic to supported events. onChange can react to a field edit while onSave runs on saving in supported scenarios.|A configured validation must run at the save step. Choose the trigger for this supported example.|Validation trigger|onSave|Unassigned|The rule exists but never runs.|Saving evaluates the conditions.|How would you diagnose a rule that never fires?
debug|Rule troubleshooting|A test drive needs a speedometer. A rule trace and known input values help separate a missing trigger from a false condition.|A rule runs but gives the wrong result. Choose a way to identify the branch taken.|Diagnostic evidence|Rule trace with inputs|Rule name alone|A title cannot show runtime values or branch order.|The analyst can compare the actual values to each condition.|Which cases would you include in a rule test?
#9
route|Approval routing|Like a document moving between desks, a workflow defines steps to review a change. The route depends on the configured business process.|NovaCorp requires the hiring manager to check a new hire before HR confirms it. Choose the first desk.|First approver|Hiring manager|Finance director|The request goes to finance instead of the responsible manager.|The manager gets the first decision.|How would you confirm the order of approvals?
approver|Approvers and contributors|An editor can comment while a publisher signs off. Contributors provide input. Approvers make decisions in approval steps.|HR must provide final authorization after the manager. Choose the final approver.|Final approver|HR manager|No second step|The process finishes without HR sign-off.|A second decision is required from HR.|How is a contributor different from an approver?
dynamic|Dynamic roles and groups|Address a letter to a duty officer instead of a personal name. A dynamic role can resolve a participant from business context. A dynamic group is a pool in which one eligible member can approve the step.|Bengaluru hires need the local HR manager even when staffing changes. Choose the resolver.|HR resolution|By work site|Fixed former manager|The old manager receives requests after leaving the assignment.|Bengaluru resolves to the local HR manager in the lab.|How would you investigate a missing dynamic approver?
workflow|Workflow triggers|Like a mail sorter choosing an envelope, a workflow derivation rule can select an approval process for a supported transaction. Defining steps alone does not start it.|Select the event that should trigger the new-hire review in this case.|Route on|Hire|Promotion|New hires miss their required review.|A hire enters the review chain.|Why might a configured workflow fail to start?
decision|Approval and rejection|Like signing or returning a form, approval advances a request. Rejection or sending back can stop or return it according to process settings.|The submitted hire has the wrong start date. Do not authorize it. Choose the reviewer response.|Invalid request|Return for correction|Approve|The wrong date advances to the next stage.|The initiator can correct the proposed date in this simulation.|How do you test a negative approval path?
escalation|Escalation and stalled requests|Like a backup contact for an unanswered call, escalation can help resolve overdue requests when configured and supported. Check the current step and recipient first.|A valid request is overdue. Policy allows escalation to a designated backup. Choose the response.|Overdue action|Escalate to backup|Silently approve|A required decision is bypassed.|The backup can review the request under the configured policy.|Which evidence distinguishes an overdue item from misrouting?
#10
seat|Position creation|Think of a numbered desk in a staffing plan. A Position is an MDF object that can exist before anyone fills it. Position Management and authorizations must be in place.|Create the approved HR opening P-104 before the candidate starts. Which state should it have?|Position status|Active|Inactive|An inactive opening cannot be selected for this hire in the lab.|The open seat is available on the staffing plan.|What needs to exist before assigning a position?
classification|Position versus job|A job describes the work while a seat describes one place to do it. Multiple positions can reference the same job classification.|Two HR Executives need separate reporting lines. How should NovaCorp model the seats?|Seat plan|Two distinct positions|One job code alone|A shared job code does not identify each reporting seat.|Both positions can share one job definition.|Can a position exist without an incumbent?
parent|Position hierarchy|Like branches on a tree, positions connect to higher-level positions. The hierarchy can support manager derivation depending on configuration.|The new HR seat reports to HR manager position P-100. Connect the reporting line.|Parent position|P-100 · HR manager|P-104 · Self|A position cannot report to itself.|P-104 becomes a child of the HR manager seat.|Why is a circular hierarchy invalid?
vacancy|Incumbents and vacancies|A reserved theatre seat can be occupied or open. An incumbent is the person filling a position. NovaCorp allows one person in this seat.|Priya needs an approved, currently empty position. Choose from P-104 and occupied P-102.|Hire position|P-104|P-102|A second occupant would exceed this seat’s capacity.|The vacancy can be filled without displacing anyone.|Why check capacity as well as position status?
sync|Position synchronization|Like copying a revised address to selected forms, configured synchronization can propagate mapped position changes to Job Information. Direction, events and rule setup matter.|The position is authoritative for the incumbent’s department. Choose the intended mapping direction.|Department sync|Position to Job Information|No mapping|Changing the seat leaves the employee’s department unchanged.|The mapped department can update in the supported sync process.|Which fields would you exclude from automatic synchronization?
chart|Organizational charts|A seating plan shows available chairs while a guest list shows people. Position Org Chart helps visualize the hierarchy including vacant seats when permissions allow.|Planning wants to see unfilled posts. Select the view designed for seats.|Planning view|Position Org Chart|Employee list|A list of people omits unoccupied positions.|The planner sees vacancies beside occupied seats.|How can position and employee hierarchies differ?
#11
template|CSV import templates|A spreadsheet stencil fixes the column layout. A comma-separated values (CSV) template should match the entity and instance. Check required columns, encoding and accepted formats.|A customer enabled new required fields. Select the starting file for an employee import.|Template source|Current instance template|Old project export|The export may lack required fields or use different identifiers.|The current template exposes the expected columns.|Why download a fresh import template?
sequence|Import sequence|Install shelves before stacking books. References must exist on the relevant date before dependent rows load. Exact object order varies by design.|Job rows reference a new department. Choose the first load.|First load|Department records|Dependent job rows|The referenced department cannot be resolved.|Job rows can resolve the new department after it is effective.|How do you determine import dependencies?
load|Employee data imports|Updating a contact book is different from replacing its contents. Available import modes vary by entity. Full purge can remove existing records within its scope.|Update selected existing records while retaining untouched history. Select the supported mode for this exercise.|Import mode|Incremental|Full purge|Existing history in scope may be lost.|Updates can target the intended keys while retaining other rows.|Why review purge scope before an import?
csv|Validation and error resolution|Like a dress rehearsal, validation catches problems before committing changes. Inspect row-level errors and retry corrected data.|The validator reports an unknown department code. What should you verify first?|Import repair|Reference code and date|Change file name|Renaming the file leaves the bad reference in place.|The corrected code can resolve to an active department.|What should happen after a successful import?
integration|Integration Center|A scheduled courier can take selected records to another system. Integration Center supports configured integration jobs with field selection, filters and schedules.|A supported nightly file is needed for an external service. Choose an automation tool.|Scheduled extract|Integration Center|People Profile|A profile is an individual view without a file schedule.|A configured job can deliver the permitted fields.|How do you limit data in a scheduled export?
odata|OData API|Like ordering specific pages from a library, Open Data Protocol (OData) lets authorized clients work with exposed entities through an application programming interface (API). Check metadata and permissions.|A client needs only permitted job identifiers. Choose the data request strategy.|API scope|Filter and select needed fields|Request every field|The transfer contains unnecessary information and may hit access restrictions.|The interface retrieves only its approved data set.|Why check entity metadata before mapping fields?
payroll|Payroll, Time Off and benefits|Three teams read different parts of one calendar. Payroll needs pay inputs, Time Off uses absence and work schedule data, and benefits may depend on eligibility rules. Integration depends on setup.|A worker changes hours. Identify the safe follow-up before payroll close.|Impact review|Test pay, leave and eligibility|Check display name only|Pay, accrual and eligibility issues can go undetected.|Each connected process can reconcile the dated change.|What should be reconciled after a change in work schedule?
#12
requirements|Requirement gathering|Like taking measurements before tailoring a suit, ask who acts, what changes, when and with which exceptions.|HR says approvals are slow. Find out which requests stall before redesigning the workflow.|Discovery|Review examples and timings|Remove every approver|Required controls are lost without identifying the delay.|A measurable bottleneck can be isolated.|What would you ask in a first workshop?
workbook|Configuration workbooks|A shared recipe records quantities and decisions. A configuration workbook tracks fields, codes, owners, dependencies and agreed settings.|Several teams disagree on a code change. Where should the approved decision be traceable?|Decision record|Versioned workbook|Private chat only|Other teams cannot reliably identify the approved version.|Testers can trace configuration to an owner and decision.|What belongs in a configuration workbook?
fit|Fit-to-standard|Try the standard size before tailoring. Fit-to-standard compares business requirements to supported processes, then documents real gaps and tradeoffs.|A client requests a custom approval engine before seeing the available workflow. What should you demonstrate first?|Design review|Standard workflow|Custom development|The team may rebuild a supported capability unnecessarily.|The team can identify exceptions the standard route cannot meet.|How would you justify a customization?
sit|System Integration Testing|A relay rehearsal checks every handoff. System Integration Testing (SIT) validates connected applications and data flows.|A promotion saves in EC. Which test proves that the payroll interface receives the updated code?|SIT evidence|Reconcile payroll output|Check EC screen only|The interface could still be dropping the change.|The input and payroll-side result can be compared.|What does an end-to-end SIT case include?
uat|User Acceptance Testing|A restaurant owner samples the final menu. User Acceptance Testing (UAT) lets business representatives check the solution against agreed real-world requirements.|Who should confirm the hiring journey meets HR’s acceptance criteria?|UAT sign-off|Business process owner|Developer alone|Technical completion does not prove business acceptance.|The authorized user validates the agreed scenario.|How is UAT different from SIT?
defect|Defect resolution|A reproducible route helps a mechanic hear a rattle. A defect needs steps, expected and observed results, environment, impact and retesting.|A manager reports the wrong approval. What evidence should the support record contain?|Ticket evidence|Anonymized steps and route|Unredacted payroll file|Sensitive data is exposed without showing the routing steps.|Support can reproduce the issue using test records.|What should be retested after a defect fix?
launch|Go-live and hypercare|Like opening a new airport, cutover requires a checklist and an early support team. Hypercare is heightened monitoring after launch.|A payroll-critical defect remains unresolved at the launch review. Choose the responsible response.|Go-live decision|Escalate for go or no-go review|Ignore until next quarter|Workers could be paid incorrectly.|Owners can evaluate a fix, fallback or delay with evidence.|What indicators would you monitor during hypercare?
ticket|Production support|A triage desk prioritizes urgent symptoms before treatment. Confirm impact, reproduce safely, seek approval, test and document the fix.|Ticket NC-72 reports peer salary exposure. Which response protects people first?|Incident action|Contain and escalate access incident|Wait for routine release|Unauthorized exposure may continue.|An approved containment process begins while the team investigates roles.|How do severity and priority influence support?
#13
concept|Concept interviews|Explain the blueprint and the actual building separately. An interviewer may test whether you can distinguish an object definition from a saved record.|A customer wants a new field on every badge, not just a new badge. What should change?|Interview design|MDF object definition|Single badge record|Changing a record cannot add a new field to the object.|The field becomes part of the structure subject to configuration and permissions.|How would you explain metadata to a first-time client?
scenario|Scenario interviews|Think like a detective checking clues. Separate an access issue from an absent record by comparing affected and unaffected users on the same date.|Only one manager cannot see a direct report. HR can see the record. What should you inspect first?|Investigation|Role assignment and hierarchy|Delete employee record|Deleting the record removes the evidence and risks data loss.|A controlled comparison isolates access and reporting scope.|How would you test the fix without exposing unrelated records?
config|Configuration challenges|Like testing both ends of a bridge, a configuration case should include a valid and invalid input. Verify the actual behavior at the boundary too.|The maximum is 40 hours. Choose the most informative test set for that boundary.|Boundary sample|39, 40 and 41|Only 20|An off-by-one error at 40 can go unnoticed.|The tests distinguish below, exactly at and above the limit.|How would you test an hours validation rule?
mock|Mock interviews|Tell a short case story. Connect the business need to a decision, its tradeoff and test evidence. Be clear when describing simulated experience.|The panel asks how you resolved a missing department in the lab. Which explanation is credible?|Evidence|Association fix and retest|Claim a live rollout|A simulated exercise cannot establish production experience.|The interviewer can evaluate your reasoning and the observed result.|How would you walk through a missing-department incident from diagnosis to retest?
assessment|Practice and revision|Like reviewing a game replay, revisit mistakes by topic. Original practice cases help you find gaps. Official learning and hands-on experience are still important.|The last practice run missed two workflow cases. What should you practice next?|Study plan|Rebuild the approval route|Memorize answer order|Reordered cases expose the same gap.|Replaying both valid and misrouted cases builds diagnostic skill.|Which configuration topic would you practice next and why?
`;
export type Lesson = {
  id: string;
  title: string;
  idea: string;
  goal: string;
  label: string;
  good: string;
  bad: string;
  fail: string;
  pass: string;
  interview: string;
  n: number;
  index: number;
};
let n = 0;
export const lessons: Lesson[] = content
  .trim()
  .split("\n")
  .filter(Boolean)
  .flatMap((line, index) => {
    if (line.startsWith("#")) {
      n = Number(line.slice(1)) - 1;
      return [];
    }
    const [id, title, idea, goal, label, good, bad, fail, pass, interview] =
      line.split("|");
    return [
      {
        id,
        title,
        idea,
        goal,
        label,
        good,
        bad,
        fail,
        pass,
        interview,
        n,
        index,
      },
    ];
  });
export const course = levels.map((_, i) => lessons.filter((l) => l.n === i));
export const byId: Record<string, Lesson> = Object.fromEntries(
  lessons.map((l) => [l.id, l]),
);
export const ids = (i: number) => course[i].map((l) => l.id);
export const mentors = [
  ["Asha Rao", "Senior consultant"],
  ["Priya Sharma", "HR Executive"],
  ["Dev Mehta", "IT administrator"],
  ["Maya Chen", "HR manager"],
  ["Omar Aziz", "Project manager"],
  ["Leena Shah", "Client sponsor"],
];
export const glossary = [
  [
    "SAP",
    "Systems, Applications and Products in Data Processing. A provider of enterprise software.",
  ],
  ["HR", "Human resources. The function that supports people at work."],
  [
    "ERP",
    "Enterprise resource planning. Connected processes for core business operations.",
  ],
  [
    "HCM",
    "Human capital management. The practices and systems supporting the workforce from hiring to development.",
  ],
  ["HRIS", "Human resource information system. A system of workforce records."],
  ["EC", "Employee Central. The core HR application in SAP SuccessFactors."],
  [
    "SaaS",
    "Software as a service. The provider hosts and operates the application.",
  ],
  [
    "FO",
    "Foundation Object. Shared reference data for organization, pay and job structures.",
  ],
  [
    "MDF",
    "Metadata Framework. A framework to define and maintain configurable objects.",
  ],
  [
    "XML",
    "Extensible Markup Language. A structured text format used for some data models.",
  ],
  [
    "BCUI",
    "Business Configuration User Interface. Also called Manage Business Configuration.",
  ],
  [
    "RBP",
    "Role-Based Permissions. Grants actions to users with a defined scope where applicable.",
  ],
  ["ESS", "Employee Self-Service. Authorized actions on your own data."],
  ["MSS", "Manager Self-Service. Authorized manager actions for a team."],
  [
    "CSV",
    "Comma-separated values. A plain text format for exchanging tabular data.",
  ],
  [
    "API",
    "Application programming interface. A contract for applications exchanging data.",
  ],
  [
    "OData",
    "Open Data Protocol. A standard for working with data through web APIs.",
  ],
  ["SIT", "System Integration Testing. Verifying connected processes."],
  ["UAT", "User Acceptance Testing. Business validation of requirements."],
  ["Tenant", "An organization’s isolated environment for a cloud service."],
  ["Incumbent", "A worker who occupies a position."],
  [
    "Propagation",
    "Using values from a source object to populate related fields.",
  ],
  ["SDM", "Succession Data Model. Defines employee elements and fields."],
  ["CDM", "Corporate Data Model. Defines XML-based foundation structures."],
  [
    "FTE",
    "Full-time equivalent. A measure of work capacity relative to full-time hours.",
  ],
];
