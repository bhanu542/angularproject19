import { Component } from '@angular/core';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { MatSidenavModule } from '@angular/material/sidenav';
import { MatListModule } from '@angular/material/list';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatExpansionModule } from '@angular/material/expansion';
import { MatMenuModule } from '@angular/material/menu';






@Component({
  selector: 'app-layout',
  imports: [MatToolbarModule,MatIconModule,MatSelectModule,MatButtonModule,MatSidenavModule,MatListModule,MatFormFieldModule,MatIconModule,MatExpansionModule,MatMenuModule ],
  templateUrl: './layout.component.html',
  styleUrl: './layout.component.css'
})
export class LayoutComponent {
  activeSubmenu: string | null = null;

  openSubmenu(menu: string) {
    this.activeSubmenu = menu;
  }

  closeSubmenu() {
    this.activeSubmenu = null;
  }

  keepSubmenuOpen() {
    // prevents flickering when hovering submenu
    this.activeSubmenu = 'marketing';
  }
   
}










