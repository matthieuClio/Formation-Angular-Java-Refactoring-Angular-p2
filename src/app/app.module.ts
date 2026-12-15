import { provideHttpClient } from '@angular/common/http';
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { HomeComponent } from './pages/home/home.component';
import { NotFoundComponent } from './pages/not-found/not-found.component';
import { CountryComponent } from "./pages/country/country.component";
import { BuildPieChartComponent } from './components/build-pie-chart/build-pie-chart.component';
import { BuildChartComponent } from './components/build-chart/build-chart.component';
import { LoaderComponent } from './components/loader/loader.component';
import { HeaderComponent } from './layouts/header/header.component';

@NgModule({
  declarations: [AppComponent, HomeComponent, NotFoundComponent, CountryComponent],
  imports: [BrowserModule, AppRoutingModule, BuildPieChartComponent, BuildChartComponent, LoaderComponent, HeaderComponent],
  providers: [provideHttpClient()],
  bootstrap: [AppComponent],
})
export class AppModule {}
