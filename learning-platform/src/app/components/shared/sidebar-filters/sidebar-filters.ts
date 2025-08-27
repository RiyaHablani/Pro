import { Component, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface FilterOption {
  id: string;
  label: string;
  count?: number;
  selected?: boolean;
}

export interface FilterGroup {
  title: string;
  key: string;
  options: FilterOption[];
  multiSelect: boolean;
}

export interface FilterState {
  [key: string]: string[] | string;
}

@Component({
  selector: 'app-sidebar-filters',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './sidebar-filters.html',
  styleUrl: './sidebar-filters.scss'
})
export class SidebarFiltersComponent {
  @Output() filtersChanged = new EventEmitter<FilterState>();

  searchQuery = '';
  
  filterGroups: FilterGroup[] = [
    {
      title: 'Duration',
      key: 'duration',
      multiSelect: false,
      options: [
        { id: 'all', label: 'All', count: 160, selected: true },
        { id: 'less-than-week', label: '<1 week', count: 10 },
        { id: '1-4-weeks', label: '1-4 weeks', count: 20 },
        { id: '1-3-months', label: '1-3 Months', count: 30 },
        { id: '3-6-months', label: '3-6 Months', count: 50 },
        { id: '6-12-months', label: '6-12 Months', count: 50 }
      ]
    },
    {
      title: 'Rating',
      key: 'rating',
      multiSelect: false,
      options: [
        { id: 'all', label: 'All', count: 120, selected: true },
        { id: '4.5', label: '★★★★☆ 4.5 & up', count: 20 },
        { id: '4', label: '★★★★☆ 4 & up', count: 30 },
        { id: '3.5', label: '★★★☆☆ 3.5 & up', count: 20 },
        { id: '3', label: '★★★☆☆ 3 & up', count: 50 }
      ]
    },
    {
      title: 'Published Date',
      key: 'publishedDate',
      multiSelect: false,
      options: [
        { id: 'all', label: 'All', count: 110, selected: true },
        { id: 'this-week', label: 'This week', count: 10 },
        { id: 'this-month', label: 'This Month', count: 20 },
        { id: 'last-6-months', label: 'Last 6 Months', count: 30 },
        { id: 'this-year', label: 'This year', count: 50 }
      ]
    },
    {
      title: 'Course Level',
      key: 'level',
      multiSelect: false,
      options: [
        { id: 'all', label: 'All', count: 100, selected: true },
        { id: 'beginner', label: 'Beginner', count: 40 },
        { id: 'intermediate', label: 'Intermediate', count: 30 },
        { id: 'advanced', label: 'Advanced', count: 20 },
        { id: 'expert', label: 'Expert', count: 10 }
      ]
    }
  ];

  currentFilters: FilterState = {
    duration: 'all',
    rating: 'all',
    publishedDate: 'all',
    level: 'all'
  };

  onFilterChange(groupKey: string, optionId: string, isMultiSelect: boolean): void {
    if (isMultiSelect) {
      const currentValues = this.currentFilters[groupKey] as string[];
      const index = currentValues.indexOf(optionId);
      
      if (index > -1) {
        currentValues.splice(index, 1);
      } else {
        currentValues.push(optionId);
      }
    } else {
      this.currentFilters[groupKey] = optionId;
      
      // Update selected state for single select
      const group = this.filterGroups.find(g => g.key === groupKey);
      if (group) {
        group.options.forEach(option => {
          option.selected = option.id === optionId;
        });
      }
    }

    this.filtersChanged.emit({ ...this.currentFilters });
  }

  isOptionSelected(groupKey: string, optionId: string, isMultiSelect: boolean): boolean {
    if (isMultiSelect) {
      return (this.currentFilters[groupKey] as string[]).includes(optionId);
    } else {
      return this.currentFilters[groupKey] === optionId;
    }
  }

  clearFilters(): void {
    this.currentFilters = {
      duration: 'all',
      rating: 'all',
      publishedDate: 'all',
      level: 'all'
    };

    // Reset selected states
    this.filterGroups.forEach(group => {
      group.options.forEach(option => {
        if (option.id === 'all') {
          option.selected = true;
        } else {
          option.selected = false;
        }
      });
    });

    this.filtersChanged.emit({ ...this.currentFilters });
  }

  getActiveFiltersCount(): number {
    let count = 0;
    Object.keys(this.currentFilters).forEach(key => {
      const value = this.currentFilters[key];
      if (value !== 'all') {
        count += 1;
      }
    });
    return count;
  }
}
