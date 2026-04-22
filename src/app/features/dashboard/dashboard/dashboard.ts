import { AfterViewInit, Component } from '@angular/core';
import { Chart } from 'chart.js/auto';

@Component({
  selector: 'app-dashboard',
  imports: [],
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css',
})
export class Dashboard implements AfterViewInit{

  ngAfterViewInit() {
    new Chart('chart', {
      type: 'bar',
      data: {
        labels: ['Users', 'Orders', 'Revenue'],
        datasets: [{
          label: 'Stats',
          data: [120, 75, 50000],
          backgroundColor: ['blue', 'green', 'orange']
        }]
      }
    });
  }

}
