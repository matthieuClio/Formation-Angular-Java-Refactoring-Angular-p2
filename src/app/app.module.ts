import { provideHttpClient } from '@angular/common/http';
import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { DashboardPage } from './pages/home/dashboardPage.component';
import { NotFoundComponent } from './pages/not-found/not-found.component';
import { CountryDetailPage } from './pages/country/countryDetailPage.component';
import { BuildPieChartComponent } from './components/build-pie-chart/build-pie-chart.component';
import { BuildChartComponent } from './components/build-chart/build-chart.component';
import { LoaderComponent } from './components/loader/loader.component';
import { HeaderComponent } from './layouts/header/headerComponent.component';
import { ButtonComponent } from './components/button/button.component';
import { ErrorMessageComponent } from './components/error-message/error-message.component';
import { MenuComponent } from './layouts/menu/menu.component';

@NgModule({
  declarations: [AppComponent, DashboardPage, NotFoundComponent, CountryDetailPage],
  imports: [
    BrowserModule, 
    AppRoutingModule, 
    BuildPieChartComponent, 
    BuildChartComponent, 
    LoaderComponent, 
    HeaderComponent, 
    ButtonComponent, 
    ErrorMessageComponent,
    MenuComponent
  ],
  providers: [provideHttpClient()],
  bootstrap: [AppComponent],
})
export class AppModule {}
