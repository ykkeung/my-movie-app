import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { CategoryService, Category } from '../../services/category.service';

@Component({
  selector: 'app-category-list',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './category-list.html'
})
export class CategoryListComponent implements OnInit {
  categories: Category[] = [];

  constructor(private categoryService: CategoryService) {}

  // ngOnInit(): void {
  //   this.categoryService.getCategories().subscribe(data => (this.categories = data));
  // }


  ngOnInit(): void {
    this.categoryService.getCategories().subscribe({
      next: data => {
        console.log('getCategories ___________API response:', data);
        this.categories = data;
      },
      error: err => console.error('getCategories ___________________API call failed:', err)
    });
  }
}
