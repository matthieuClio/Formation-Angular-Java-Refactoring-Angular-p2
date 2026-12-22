# Informations

## Two main pages :
Dashboard page (home page) - Default route:
(1) Will present the application's context.
(2) Will contain a chart (bar or pie chart, as shown in the Figma design).
(3) This chart will visualize the number of medals for each country, across all years.
To display this chart, the home page must automatically trigger the retrieval of the necessary data.
(4) Clicking on a country will redirect the user to a "details" page for that country.

Country detail page:
(1) When loaded, this page must automatically retrieve data specific to the country selected by the user.
(2) The page must then display data for that country, including: 
- the number of times it has participated in the Olympic Games; 
- the total number of medals won; 
- the total number of athletes sent to the Olympic Games.
(3) Finally, a chart (either a line or bar graph) must be included, allowing the user to visualize the number of medals won by the country in each edition of the Olympic Games.
(4) It must, of course, be possible to return to the home page from this page. Additionally, since users may specify a country directly via the URL, the system must verify that the requested country exists.

## Changes
### Smooth navigation
### Responsive UI

### TypeScript interface - src/app/models/ :
export interface Participation { 
    id: number, 
    year: number, 
    city: string, 
    medalsCount: number, 
    athleteCount: number 
} 
export interface Olympic { 
    id: number, 
    country: string, 
    participations: Participation[] 
}
### DataService iun src/app/services/data.service.ts 

### HeaderComponent (reusable composant) :
It can be observed that the home page and the country details page share a similar header structure.  
● Both include a page title and a set of indicators specific to each page, with each indicator consisting of a label and a value.  
● Therefore, create a reusable `HeaderComponent` that displays a title and iterates through a list of indicators to render them (for each indicator, the component displays its label and value).

### DashboardPage (container page) 
● use the reusable HeaderComponent developed previously: 
page title + KPIs (number of countries, number of Olympic Games) 
● add a pie chart representing the countries

### CountryDetailPage (container page) 
● use a previously developed reusable component, `HeaderComponent` (page title containing the country name + KPIs: participations, athletes, total) 
● a line/area chart by year

### Display rules 
● Totals = gold + silver + bronze
● Flexible sorting (alphabetical or by total), with consistency between the dashboard and the detail view
● Clicking an element in the dashboard graph navigates to `/country/:id`
● "Back" button on the detail page (`routerLink="/"`)

### Stats, acceaccessibility & responsive
● Loading: simple skeletons (gray boxes) or a spinner 
● Empty: "No data" message 
● Error: clear message + back button 
● Responsive: 
○ Desktop ≥ 1200px: 12 columns, content side-by-side 
○ Tablet ~ 768–1199px: 8 columns, full-width graph 
○ Mobile ≤ 767px: 4 columns, vertical stack 
● A11y: AA-level contrast, visible focus states, `aria-label` attributes on buttons/icons, text descriptions for graphs

## Expected result
Charts (bar charts for totals; line/area charts for trends)
Simple sorting/filtering and click-based navigation
State management: loading, empty, error (at a minimum, visual indicators)
Basic accessibility (contrast, visible focus states, simple ARIA attributes)

## Outside the scope
Authentication, roles 
● Data entry/editing 
● Actual server-side persistence

## Non-functional constraints
● Style: consistent, understated (use the CSS/SCSS provided by the starter or default Angular styles)
● Code: no `any` types, extract constants, files ideally under 300 lines
● Git: atomic commits with clear messages (feat, fix, refactor, docs)

## Acceptance criteria (checklist)
● `ng serve` runs without errors 
● `/` displays a functional graph of countries and totals 
● Clicking a country navigates to `/country/:id` 
● `/country/:id` displays KPIs and trends 
● Invalid IDs are handled (via error message or redirect) 
● Responsive design tested (desktop/tablet/mobile) 
● `DataService` centralizes all data (no hardcoded arrays in components) 
● TypeScript types defined (interfaces) 
● `README.md` documents installation, structure, and design decisions 
● `ARCHITECTURE.md` is included and easy to understand

# Proposed structure
-> src
    -> app
        -> pages (It will be used to group together the various pages of the site.)
        -> services (It will serve to separate various services—such as API calls and the like—from components or pages.)
        -> components (Will allow certain features to be reused across different pages.)
        -> layouts (reusable layout element, for example a header or a footer).

# Evolution of the tree structure 
-> src
    -> app
        -> pages
            -> country (Country page)
            -> home (Home page)
        -> services
            -> data (get data)
        -> components
            -> build-chart (generates a line graph)
            -> build-pie-chart (generates a pie chart)
        -> models (location where the types and interfaces will be placed)
            -> olympic-data (explains the type of data retrieved)

# Bad practices finded

## Architecture - 1
There does not appear to be a well-defined design pattern.

## Service - 2
Elements such as HTTP calls should be placed in services.

Currently, it is located in the home component:
export class HomeComponent implements OnInit {
    ...
    ...
    ngOnInit() {
        this.http.get<any[]>(this.olympicUrl).pipe().subscribe(
        (data) => {
            console.log(`Liste des données : ${JSON.stringify(data)}`);
            if (data && data.length > 0) {
            this.totalJOs = Array.from(new Set(data.map((i: any) => i.participations.map((f: any) => f.year)).flat())).length;
            const countries: string[] = data.map((i: any) => i.country);
            this.totalCountries = countries.length;
            const medals = data.map((i: any) => i.participations.map((i: any) => (i.medalsCount)));
            const sumOfAllMedalsYears = medals.map((i) => i.reduce((acc: any, i: any) => acc + i, 0));
            this.buildPieChart(countries, sumOfAllMedalsYears);
            }
        },
        (error:HttpErrorResponse) => {
            console.log(`erreur : ${error}`);
            this.error = error.message
        }
        )
    }
}

## Composant - 3
Components should be placed in a `component` folder so that they can be reused on other pages.
Currently, the directory structure is as follows:
Pages :
-> country
-> home
-> not-found

## Layout - 4
There is no layout for the different pages.

## Writing - 5
Lack of comments (no comments in the current code).
TypeScript: excessive use of `any`; Example: `this.totalJOs = Array.from(new Set(data.map((i: any) => i.participations.map((f: any) => f.year)).flat())).length;`
`console.log()` statements in the final version; Example: `console.log(\`List of data: ${JSON.stringify(data)}\`);`

## HTML structure - 6
Having a structure that makes it easier to incorporate responsiveness.
