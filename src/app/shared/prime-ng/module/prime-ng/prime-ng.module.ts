import { CommonModule } from '@angular/common';
import { NgModule } from '@angular/core';
import { MessageService } from 'primeng/api';
import { ButtonModule } from 'primeng/button';
import { CalendarModule } from 'primeng/calendar';
import { ChipsModule } from 'primeng/chips';
import { DropdownModule } from 'primeng/dropdown';
import { InputTextareaModule } from 'primeng/inputtextarea';
import { MessageModule } from 'primeng/message';
import { MessagesModule } from 'primeng/messages';
import { MultiSelectModule } from 'primeng/multiselect';
import { ProgressBarModule } from 'primeng/progressbar';
import { SelectButtonModule } from 'primeng/selectbutton';
import { SliderModule } from 'primeng/slider';
import { TableModule } from 'primeng/table';
import { ToastModule } from 'primeng/toast';
import { TreeSelectModule } from 'primeng/treeselect';

@NgModule({
  declarations: [],
  imports: [
    CommonModule,
    CalendarModule,
    ChipsModule,
    SelectButtonModule,
    MultiSelectModule,
    InputTextareaModule,
    ButtonModule,
    TreeSelectModule,
    MessagesModule,
    MessageModule,
    ToastModule,
    TableModule,
    DropdownModule,
    SliderModule,
    ProgressBarModule,
  ],
  exports: [
    CommonModule,
    CalendarModule,
    ChipsModule,
    SelectButtonModule,
    MultiSelectModule,
    InputTextareaModule,
    ButtonModule,
    TreeSelectModule,
    MessagesModule,
    MessageModule,
    ToastModule,
    TableModule,
    DropdownModule,
    SliderModule,
    ProgressBarModule,
  ],
  providers: [MessageService],
})
export class PrimeNgModule {}
