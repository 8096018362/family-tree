
import { Component, OnInit } from '@angular/core';
import { FAMILY_DATA } from './family-data';
import { RouterOutlet } from '@angular/router';
import { CommonModule } from '@angular/common';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet, CommonModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})


export class AppComponent implements OnInit {
  data = FAMILY_DATA;

  birthdaysToday: any[] = [];
  anniversariesToday: any[] = [];
  upcomingEvents: any[] = [];

  totalMembers = 0;

  ngOnInit() {
    this.processData();
  }

  processData() {
    const today = new Date();
    const todayStr = this.formatDate(today);

    this.totalMembers = 0;
    this.birthdaysToday = [];
    this.anniversariesToday = [];
    this.upcomingEvents = [];

    this.data.forEach(family => {

      const members = [...family.parents, ...family.kids];

      // Count members
      this.totalMembers += members.length;

      // Birthdays
      members.forEach(member => {
        const dob = new Date(member.dob);

        if (this.formatDate(dob) === todayStr) {
          this.birthdaysToday.push(member);
        }

        this.addUpcomingEvent(member.name + "'s Birthday", dob, "birthday");
      });

      // Anniversary
      const marriageDate = new Date(family.marriage.date);

      if (this.formatDate(marriageDate) === todayStr) {
        this.anniversariesToday.push(family);
      }

      this.addUpcomingEvent(
        `${family.parents[0].name} & ${family.parents[1].name} Anniversary`,
        marriageDate,
        "anniversary"
      );

    });
  }

  formatDate(date: Date): string {
    return `${date.getMonth()}-${date.getDate()}`;
  }

  addUpcomingEvent(title: string, date: Date, type: 'birthday' | 'anniversary') {
    // const today = new Date();

    // const eventDate = new Date(
    //   today.getFullYear(),
    //   date.getMonth(),
    //   date.getDate()
    // );

    // const diff =
    //   (eventDate.getTime() - today.getTime()) / (1000 * 3600 * 24);

    // if (diff >= 0 && diff <= 15) {
    //   this.upcomingEvents.push({ title, date: eventDate });
    // }

    const today = new Date();

    const eventDate = new Date(
      today.getFullYear(),
      date.getMonth(),
      date.getDate()
    );

    const diff =
      (eventDate.getTime() - today.getTime()) / (1000 * 3600 * 24);

    if (diff >= 0 && diff <= 15) {
      this.upcomingEvents.push({
        title,
        date: eventDate,
        type
      });
    }

  }

  showFamilies = true; // 👈 control visibility

  expandedFamilyIndex: number | null = null;
  expandedParentIndex: number | null = null;
  // 👉 CLICK ON MEMBERS CARD
  toggleMembersView() {
    this.showFamilies = !this.showFamilies;
  }

  toggleFamily(i: number) {
    this.expandedFamilyIndex =
      this.expandedFamilyIndex === i ? null : i;

    this.expandedParentIndex = null;
  }

  toggleParents(i: number) {
    this.expandedParentIndex =
      this.expandedParentIndex === i ? null : i;
  }

  getMemberCount(family: any) {
    return family.parents.length + family.kids.length;
  }

  getAge(dob: string): number {
    const birthDate = new Date(dob);
    const today = new Date();

    let age = today.getFullYear() - birthDate.getFullYear();

    const monthDiff = today.getMonth() - birthDate.getMonth();

    if (
      monthDiff < 0 ||
      (monthDiff === 0 && today.getDate() < birthDate.getDate())
    ) {
      age--;
    }

    return age;
  }

  getAnniversaryYears(date: string): number {
    const marriageDate = new Date(date);
    const today = new Date();

    let years = today.getFullYear() - marriageDate.getFullYear();

    const monthDiff = today.getMonth() - marriageDate.getMonth();

    if (
      monthDiff < 0 ||
      (monthDiff === 0 && today.getDate() < marriageDate.getDate())
    ) {
      years--;
    }

    return years;
  }
}