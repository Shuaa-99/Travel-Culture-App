# React + Vite

# 🌍 Travel & Culture App | تطبيق السفر والثقافة

تطبيق ويب يعرض المؤلفين، قصصهم، والوجهات السياحية حول العالم، مع إمكانية البحث عن وجهة معينة.  
A web application showcasing authors, their stories, and travel destinations worldwide, with search functionality.

---

## 🌟 المميزات / Features

* عرض المؤلفين وسيرتهم الذاتية / Display authors and their bio.  
* عرض جميع القصص لكل مؤلف / View all stories of each author.  
* عرض الوجهات السياحية مع صور ووصف تفصيلي / View travel destinations with images and detailed descriptions.  
* إمكانية البحث عن وجهة سياحية / Search for a destination.  
* واجهة مستخدم متجاوبة وسهلة الاستخدام / Responsive and easy-to-use UI.

---

## 🛠️ التقنيات المستخدمة / Technologies Used

* React.js  
* React Router  
* JavaScript  
* CSS  
* Vite 

---

## 📂 هيكل المشروع / Project Structure

```
src/
 ├── data/                  
 │    ├── authors.js         # بيانات المؤلفين / Authors data
 │    ├── destinations.js    # بيانات الوجهات / Destinations data
 │    └── stories.js         # بيانات القصص / Stories data
 ├── pages/
 │    ├── Home.jsx
 │    ├── Destinations.jsx
 │    ├── DestinationDetail.jsx
 │    ├── Story.jsx
 │    └── AuthorStories.jsx
 ├── router/
 │    └── AppRouter.jsx
 ├── App.jsx
 └── App.css
```
---


## ▶️ طريقة التشغيل / How to Run

1. تثبيت الحزم / Install dependencies:

```bash
npm install
