import { Component } from '@angular/core';

@Component({
  selector: 'app-talenthub',
  templateUrl: './talenthub.component.html',
  styleUrls: ['./talenthub.component.css']
})
export class TalenthubComponent {
tabs = [
    { label: 'Home', key: 'home' },
    { label: 'Jobs', key: 'jobs' },
    { label: 'Message Center', key: 'messages' },
    { label: 'Feedback', key: 'feedback' }
  ];

  activeTab: string = 'home';
  isLoading: boolean = false;

  searchTerm: string = '';
  pageSize: number = 10;
  currentPage: number = 1;

  feedbacks = [
    { name: 'B. Krishna Chaitanya', comment: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.',description:'Student at GGU' },
    { name: 'B. Krishna Chaitanya', comment: 'Curabitur vehicula orci nec ante luctus tincidunt.',description:'Student at GGU' },
    { name: 'B. Krishna Chaitanya', comment: 'Suspendisse potenti. Vivamus feugiat eros at orci luctus.',description:'Student at GGU' }
  ];

  feedbackText: string = '';
  feedbackSuccess: boolean = false;

  jobCards = [
    { title: 'Full Stack Dev', company: 'Auton Industries', salary: '₹5.2LPA', type: 'Full-Time', location: 'Hyderabad, AP', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.' },
    { title: 'Full Stack Dev', company: 'Auton Industries', salary: '₹5.2LPA', type: 'Full-Time', location: 'Hyderabad, AP', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.' },
    { title: 'Full Stack Dev', company: 'Auton Industries', salary: '₹5.2LPA', type: 'Full-Time', location: 'Hyderabad, AP', description: 'Lorem ipsum dolor sit amet, consectetur adipiscing elit.' }
  ];

  chatRooms = [
    { title: 'AWS - GenAI', tag: 'Free Seat' },
    { title: 'Java - Full Stack', tag: 'Batch 7' }
  ];
  selectedRoom = 'Java - Full Stack';
  messages = [
    { from: 'Albert', text: 'Lorem ipsum dolor sit amet...', time: '13hr ago', self: false },
    { from: 'Robert', text: 'Lorem ipsum dolor sit amet...', time: '13hr ago', self: false },
    { from: 'You', text: 'Lorem ipsum dolor sit amet...', time: '13hr ago', self: true },
    { from: 'You', text: 'Lorem ipsum dolor sit amet...', time: '13hr ago', self: true }
  ];
  newMessage: string = '';

  switchTab(tab: string) {
    this.isLoading = true;
    setTimeout(() => {
      this.activeTab = tab;
      this.isLoading = false;
      this.currentPage = 1;
    }, 600);
  }

  filteredFeedbacks() {
    return this.feedbacks.filter(f =>
      f.name.toLowerCase().includes(this.searchTerm.toLowerCase()) ||
      f.comment.toLowerCase().includes(this.searchTerm.toLowerCase())
    );
  }

  paginatedFeedbacks() {
    const start = (this.currentPage - 1) * this.pageSize;
    return this.filteredFeedbacks().slice(start, start + this.pageSize);
  }

  nextPage() {
    if (this.currentPage * this.pageSize < this.filteredFeedbacks().length) {
      this.toggleLoading(() => this.currentPage++);
    }
  }

  prevPage() {
    if (this.currentPage > 1) {
      this.toggleLoading(() => this.currentPage--);
    }
  }

  toggleLoading(callback: () => void) {
    this.isLoading = true;
    setTimeout(() => {
      callback();
      this.isLoading = false;
    }, 500);
  }

  submitFeedback() {
    if (this.feedbackText.trim()) {
      this.feedbackSuccess = false;
      setTimeout(() => {
        console.log('Feedback submitted:', this.feedbackText);
        this.feedbackText = '';
        this.feedbackSuccess = true;
      }, 800);
    }
  }

  sendMessage() {
    if (this.newMessage.trim()) {
      this.messages.push({ from: 'You', text: this.newMessage, time: 'now', self: true });
      this.newMessage = '';
    }
  }

  selectRoom(room: string) {
    this.selectedRoom = room;
  }
}
