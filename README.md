# OlympicGamesStarter

This project was generated with [Angular CLI](https://github.com/angular/angular-cli) version 18.0.6.

Don't forget to install your node_modules before starting (`npm install`).

## Development server

Run `ng serve` for a dev server. Navigate to `http://localhost:4200/`.  
The application will automatically reload if you change any of the source files.

## Build

Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory.

## Where to start

As you can see, an architecture has already been defined for the project. It is just a suggestion, you can choose to use your own. The predefined architecture includes (in addition to the default angular architecture) the following:

- `components` folder: contains every reusable components.
- `pages` folder: contains components used for routing.
- `layout` folder: contains specifics components dedicated to the page interface.
- `models` folder: contains interface or type for define specifics necessary TypeScript types.
- `services` folder: contains files who doesn't need html template and correspond to a service.
<!-- - `core` folder: contains the business logic (`services` and `models` folders) -->

I suggest you to start by understanding this starter code. Pay an extra attention to the `app-routing.module.ts` and the `data.service.ts`.

Once mastered, you should continue by creating the typescript interfaces inside the `models` folder. As you can see I already created two files corresponding to the data included inside the `olympic.json`.

You can have supplementary informations in look to notes-architecture.md for understand the previous problematics and the solutions provided.

# The main tree structure
-> src
    -> app
        - app-routing.module.ts
        - app.module.ts
        -> pages
            -> country
            -> home
        -> services
            -> data
        -> components
            -> build-chart
            -> build-pie-chart
        -> models
            -> olympic-data
        -> layouts
            -> headerComponent
    