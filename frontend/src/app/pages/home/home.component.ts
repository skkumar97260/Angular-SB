import { Component, OnInit } from '@angular/core';
// import { DashboardComponent } from '../dashboard/dashboard.component';
import { headerComponent } from '../../layout/header/header.component';
// import { ApiService } from '../../services';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [headerComponent],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent   {

}
    