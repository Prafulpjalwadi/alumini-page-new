/* ============================================================
   SVIT ALUMNI PORTAL — MOCK DATA LAYER
   Stand-in content layer. In production this would be served
   by the Node/Express + MongoDB API described in the brief;
   here it's static so the prototype runs entirely client-side.
   ============================================================ */

const DEPARTMENTS = ['Computer Science', 'AI & Machine Learning', 'Electronics & Comm.', 'Mechanical', 'Civil', 'Information Science'];

const ALUMNI = [
  { id:1, name:'Ananya Rao', dept:'AI & Machine Learning', batch:2022, company:'Google', role:'ML Engineer', location:'Bengaluru', img:'https://i.pravatar.cc/300?img=47', linkedin:'#', skills:['Python','TensorFlow','MLOps'] },
  { id:2, name:'Rohan Mehta', dept:'Computer Science', batch:2021, company:'Microsoft', role:'SDE II', location:'Hyderabad', img:'https://i.pravatar.cc/300?img=12', linkedin:'#', skills:['C++','Azure','Distributed Systems'] },
  { id:3, name:'Sneha Patil', dept:'Electronics & Comm.', batch:2020, company:'Qualcomm', role:'RF Design Engineer', location:'Bengaluru', img:'https://i.pravatar.cc/300?img=32', linkedin:'#', skills:['RF Design','VLSI'] },
  { id:4, name:'Karthik Iyer', dept:'AI & Machine Learning', batch:2023, company:'Sprinklr', role:'Data Scientist', location:'Chennai', img:'https://i.pravatar.cc/300?img=51', linkedin:'#', skills:['NLP','PyTorch'] },
  { id:5, name:'Divya Shenoy', dept:'Information Science', batch:2019, company:'Amazon', role:'Engineering Manager', location:'Seattle, USA', img:'https://i.pravatar.cc/300?img=44', linkedin:'#', skills:['Leadership','AWS','System Design'] },
  { id:6, name:'Arjun Nair', dept:'Mechanical', batch:2018, company:'Tesla', role:'Manufacturing Engineer', location:'California, USA', img:'https://i.pravatar.cc/300?img=14', linkedin:'#', skills:['CAD','Automation'] },
  { id:7, name:'Priya Bhat', dept:'Computer Science', batch:2022, company:'Flipkart', role:'Frontend Engineer', location:'Bengaluru', img:'https://i.pravatar.cc/300?img=29', linkedin:'#', skills:['React','TypeScript'] },
  { id:8, name:'Vikram Achar', dept:'Civil', batch:2017, company:'L&T Construction', role:'Project Lead', location:'Mumbai', img:'https://i.pravatar.cc/300?img=15', linkedin:'#', skills:['Structural Design','PMP'] },
  { id:9, name:'Meghana Gowda', dept:'AI & Machine Learning', batch:2024, company:'NVIDIA', role:'AI Research Intern', location:'Bengaluru', img:'https://i.pravatar.cc/300?img=48', linkedin:'#', skills:['CUDA','Deep Learning'] },
  { id:10, name:'Siddharth Rao', dept:'Computer Science', batch:2020, company:'Atlassian', role:'Senior SDE', location:'Sydney, Australia', img:'https://i.pravatar.cc/300?img=11', linkedin:'#', skills:['Java','Kubernetes'] },
  { id:11, name:'Ishita Kulkarni', dept:'Electronics & Comm.', batch:2021, company:'Texas Instruments', role:'Hardware Engineer', location:'Bengaluru', img:'https://i.pravatar.cc/300?img=39', linkedin:'#', skills:['Embedded C','PCB Design'] },
  { id:12, name:'Nikhil Joshi', dept:'Information Science', batch:2023, company:'Razorpay', role:'Backend Engineer', location:'Bengaluru', img:'https://i.pravatar.cc/300?img=13', linkedin:'#', skills:['Node.js','PostgreSQL'] },
  { id:13, name:'Aishwarya Desai', dept:'AI & Machine Learning', batch:2021, company:'Adobe', role:'Applied Scientist', location:'Noida', img:'https://i.pravatar.cc/300?img=45', linkedin:'#', skills:['Computer Vision','Research'] },
  { id:14, name:'Rahul Verma', dept:'Mechanical', batch:2019, company:'Toyota Kirloskar', role:'Design Engineer', location:'Bengaluru', img:'https://i.pravatar.cc/300?img=33', linkedin:'#', skills:['SolidWorks','Six Sigma'] },
  { id:15, name:'Pooja Hegde', dept:'Civil', batch:2022, company:'Shapoorji Pallonji', role:'Site Engineer', location:'Pune', img:'https://i.pravatar.cc/300?img=26', linkedin:'#', skills:['AutoCAD','Site Mgmt'] },
  { id:16, name:'Aditya Kamath', dept:'Computer Science', batch:2024, company:'Goldman Sachs', role:'Technology Analyst', location:'Bengaluru', img:'https://i.pravatar.cc/300?img=17', linkedin:'#', skills:['Java','Trading Systems'] },
];

const EVENTS = [
  { id:1, title:'Alumni Homecoming 2026', type:'Reunion', date:'2026-08-15', time:'10:00 AM', venue:'SVIT Main Campus, Auditorium', status:'upcoming', desc:'A full day of campus tours, batch meetups, and the annual alumni awards night.' },
  { id:2, title:'AI & Future of Work — Webinar', type:'Webinar', date:'2026-07-20', time:'6:00 PM', venue:'Online (Zoom)', status:'upcoming', desc:'Industry alumni from Google, NVIDIA and Adobe discuss how AI is reshaping engineering careers.' },
  { id:3, title:'Resume & Interview Bootcamp', type:'Workshop', date:'2026-07-05', time:'4:00 PM', venue:'Seminar Hall 2', status:'upcoming', desc:'Alumni-led mock interviews and resume reviews for the graduating batch.' },
  { id:4, title:'Class of 2016 — 10 Year Reunion', type:'Reunion', date:'2026-06-10', time:'11:00 AM', venue:'SVIT Main Campus, Lawn', status:'past', desc:'Batch of 2016 returned to celebrate a decade since graduation.' },
  { id:5, title:'Startup Founders Meetup', type:'Meetup', date:'2026-05-22', time:'5:30 PM', venue:'Innovation Lab, Block C', status:'past', desc:'Alumni founders shared lessons from building and scaling their startups.' },
  { id:6, title:'Women in Tech Panel', type:'Panel', date:'2026-04-18', time:'3:00 PM', venue:'Online (Zoom)', status:'past', desc:'A panel of senior women alumni in engineering leadership roles.' },
];

const GALLERY = [
  { id:1, img:'https://picsum.photos/seed/svit1/700/520', title:'Homecoming 2025', tag:'Reunion', likes:128 },
  { id:2, img:'https://picsum.photos/seed/svit2/700/520', title:'Convocation Day', tag:'Campus', likes:96 },
  { id:3, img:'https://picsum.photos/seed/svit3/700/520', title:'AI Lab Inauguration', tag:'Campus', likes:74 },
  { id:4, img:'https://picsum.photos/seed/svit4/700/520', title:'Founders Meetup', tag:'Event', likes:61 },
  { id:5, img:'https://picsum.photos/seed/svit5/700/520', title:'Cultural Fest', tag:'Campus', likes:142 },
  { id:6, img:'https://picsum.photos/seed/svit6/700/520', title:'Placement Drive', tag:'Event', likes:53 },
  { id:7, img:'https://picsum.photos/seed/svit7/700/520', title:'Batch of 2016 Reunion', tag:'Reunion', likes:88 },
  { id:8, img:'https://picsum.photos/seed/svit8/700/520', title:'Sports Day', tag:'Campus', likes:71 },
  { id:9, img:'https://picsum.photos/seed/svit9/700/520', title:'Tech Symposium', tag:'Event', likes:64 },
];

const STORIES = [
  { id:1, name:'Divya Shenoy', batch:2019, company:'Amazon', title:'From campus labs to leading engineering teams in Seattle', img:'https://i.pravatar.cc/300?img=44', tag:'Leadership' },
  { id:2, name:'Arjun Nair', batch:2018, company:'Tesla', title:'Building the manufacturing line for the next generation of EVs', img:'https://i.pravatar.cc/300?img=14', tag:'Engineering' },
  { id:3, name:'Aishwarya Desai', batch:2021, company:'Adobe', title:'Publishing computer vision research used by millions', img:'https://i.pravatar.cc/300?img=45', tag:'Research' },
  { id:4, name:'Nikhil Joshi', batch:2023, company:'Razorpay (Co-founder, sold to)', title:'Built a fintech tool as a final-year project, sold it two years later', img:'https://i.pravatar.cc/300?img=13', tag:'Startup' },
];

const PLACEMENT_STATS = {
  year:'2025-26', placed:412, highestLPA:58, averageLPA:9.4, companies:86,
  byDept:[
    { dept:'CSE', placed:128, avg:11.2 },
    { dept:'AI & ML', placed:96, avg:12.6 },
    { dept:'ISE', placed:84, avg:9.8 },
    { dept:'ECE', placed:62, avg:7.4 },
    { dept:'Mech', placed:24, avg:6.1 },
    { dept:'Civil', placed:18, avg:5.6 },
  ],
  recruiters:['Google','Microsoft','Amazon','NVIDIA','Adobe','Goldman Sachs','Atlassian','Razorpay','Qualcomm','L&T']
};

function seedLocalStorage(){
  if(!localStorage.getItem('svit_users')){
    localStorage.setItem('svit_users', JSON.stringify([
      { name:'Ananya Rao', email:'demo@svit.edu', password:'demo1234', dept:'AI & Machine Learning', batch:2022, company:'Google', img:'https://i.pravatar.cc/300?img=47' }
    ]));
  }
}
seedLocalStorage();
