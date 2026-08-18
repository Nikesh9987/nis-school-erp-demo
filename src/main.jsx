
import React, {useState} from "react";
import {createRoot} from "react-dom/client";
import {LayoutDashboard,Users,GraduationCap,ClipboardCheck,BookOpen,CalendarDays,FileText,WalletCards,BusFront,Megaphone,BarChart3,Settings,Search,Bell,ChevronDown,Plus,MoreHorizontal,ArrowUpRight,ArrowDownRight,IndianRupee,Menu,X,CircleUserRound,AlertCircle,Route,ReceiptIndianRupee} from "lucide-react";
import "./styles.css";

const nav=[
["Dashboard",LayoutDashboard],["Students",Users],["Teachers",GraduationCap],["Attendance",ClipboardCheck],["Academics",BookOpen],["Timetable",CalendarDays],["Homework",FileText],["Examinations",BarChart3],["Fees & Payments",WalletCards],["Transport",BusFront],["Announcements",Megaphone],["Reports",FileText],["Documents",FileText],["Settings",Settings]
];
const students=[
["NIS-24018","Aarav Sharma","10-A","98.2%"],["NIS-24106","Ananya Singh","9-B","96.8%"],["NIS-23871","Vivaan Kumar","12-A","94.1%"],["NIS-24532","Myra Verma","6-C","99.0%"]
];

function App(){
 const [active,setActive]=useState("Dashboard"),[mobile,setMobile]=useState(false);
 return <div className="app">
  <aside className={"sidebar "+(mobile?"open":"")}>
   <div className="brand"><div className="logo">NIS</div><div><b>Nikesh International</b><span>School ERP</span></div><button className="close" onClick={()=>setMobile(false)}><X size={18}/></button></div>
   <div className="school-badge">ACADEMIC SESSION<strong>2026–27</strong></div>
   <nav>{nav.map(([label,Icon])=><button key={label} className={active===label?"active":""} onClick={()=>{setActive(label);setMobile(false)}}><Icon size={18}/><span>{label}</span>{["Academics","Reports"].includes(label)&&<ChevronDown size={14} className="navchev"/>}</button>)}</nav>
   <div className="sidebar-bottom"><div className="admin-card"><CircleUserRound size={34}/><div><b>School Admin</b><small>Administrator</small></div><MoreHorizontal size={17}/></div></div>
  </aside>
  <main className="main">
   <header><button className="mobile-menu" onClick={()=>setMobile(true)}><Menu/></button><div className="crumb">School Management <span>/</span> <b>{active}</b></div><div className="header-actions"><div className="search"><Search size={17}/><input placeholder="Search students, teachers..."/></div><button className="icon-btn"><Bell size={19}/><i/></button><div className="profile"><div className="avatar">SA</div><div><b>School Admin</b><small>Administrator</small></div><ChevronDown size={15}/></div></div></header>
   {active==="Dashboard"?<Dashboard/>:<Module title={active}/>}
  </main>
 </div>
}

function Dashboard(){
 return <section className="content">
  <div className="welcome"><div><p className="eyebrow">TUESDAY, AUGUST 18, 2026</p><h1>Good morning, Admin 👋</h1><p>Here’s what’s happening at Nikesh International School today.</p></div><button className="primary"><Plus size={17}/> Quick Action</button></div>
  <div className="stats"><Stat icon={Users} label="Total Students" value="4,286" change="+4.8%"/><Stat icon={GraduationCap} label="Teachers & Staff" value="186" change="+3.1%"/><Stat icon={ClipboardCheck} label="Attendance Today" value="94.6%" change="+1.2%"/><Stat icon={IndianRupee} label="Fee Collection" value="₹18.42L" change="+8.4%"/></div>
  <div className="grid2">
   <div className="card chart-card"><div className="card-head"><div><h3>Attendance Overview</h3><span>Last 7 school days</span></div><button className="select">This Week <ChevronDown size={14}/></button></div><div className="chart"><div className="ylabels"><span>100%</span><span>75%</span><span>50%</span><span>25%</span><span>0%</span></div><div className="chartarea"><div className="gridlines">{[1,2,3,4].map(x=><i key={x}/>)}</div><svg viewBox="0 0 700 220" preserveAspectRatio="none"><polyline points="0,76 115,61 230,82 345,52 460,70 575,45 700,58" fill="none" stroke="currentColor" strokeWidth="4"/><polyline points="0,76 115,61 230,82 345,52 460,70 575,45 700,58 700,220 0,220" fill="currentColor" opacity=".08"/></svg><div className="xlabels">{["Mon","Tue","Wed","Thu","Fri","Sat","Today"].map(x=><span key={x}>{x}</span>)}</div></div></div></div>
   <div className="card"><div className="card-head"><div><h3>Fee Collection</h3><span>Academic year 2026–27</span></div><button className="select">Monthly <ChevronDown size={14}/></button></div><div className="donut-wrap"><div className="donut"><div><b>₹18.42L</b><small>Collected</small></div></div><div className="legend"><p><i/>Tuition <b>₹11.2L</b></p><p><i/>Transport <b>₹3.8L</b></p><p><i/>Annual & Other <b>₹3.42L</b></p><p className="total">Outstanding <b>₹3.21L</b></p></div></div></div>
  </div>
  <div className="grid3">
   <div className="card"><div className="card-head"><div><h3>Recent Admissions</h3><span>Latest student registrations</span></div><button className="text-btn">View all <ArrowUpRight size={15}/></button></div><div className="table-wrap"><table><thead><tr><th>Student</th><th>Class</th><th>Admission No.</th><th>Status</th></tr></thead><tbody>{students.map(s=><tr key={s[0]}><td><div className="student"><div className="mini-avatar">{s[1].split(" ").map(x=>x[0]).join("")}</div><b>{s[1]}</b></div></td><td>{s[2]}</td><td>{s[0]}</td><td><span className="pill success">Active</span></td></tr>)}</tbody></table></div></div>
   <div className="card"><div className="card-head"><div><h3>Today’s Tasks</h3><span>School operations</span></div></div><div className="tasks"><Task icon={ClipboardCheck} title="Attendance pending" sub="3 classes" tone="warn"/><Task icon={ReceiptIndianRupee} title="Fee follow-ups" sub="28 students" tone="bad"/><Task icon={BookOpen} title="Exam schedules" sub="Review by 5 PM" tone="ok"/><Task icon={BusFront} title="Route documents" sub="2 expiring soon" tone="warn"/></div></div>
  </div>
  <div className="grid2">
   <div className="card"><div className="card-head"><div><h3>Upcoming Events</h3><span>Next 7 days</span></div><button className="text-btn">Calendar <ArrowUpRight size={15}/></button></div><div className="events"><Event date="22" month="AUG" title="Parent–Teacher Meeting" sub="Classes 9–12 • 10:00 AM"/><Event date="25" month="AUG" title="Half Yearly Examination" sub="Class 6–12 • Main Block"/><Event date="28" month="AUG" title="Independence Day Activity" sub="All classes • Auditorium"/></div></div>
   <div className="card"><div className="card-head"><div><h3>Transport Overview</h3><span>Operational summary</span></div><button className="text-btn">Manage <ArrowUpRight size={15}/></button></div><div className="transport-stats"><div><BusFront/><b>24</b><span>Active buses</span></div><div><Route/><b>18</b><span>Routes</span></div><div><Users/><b>1,146</b><span>Students</span></div></div><div className="alert"><AlertCircle size={17}/><span><b>2 vehicle documents</b> expire within 30 days.</span></div></div>
  </div>
 </section>
}
function Stat({icon:Icon,label,value,change}){return <div className="stat card"><div className="stat-icon"><Icon size={20}/></div><div><span>{label}</span><h2>{value}</h2><small className="up"><ArrowUpRight size={13}/>{change} <em>vs last month</em></small></div></div>}
function Task({icon:Icon,title,sub,tone}){return <div className="task"><div className={"task-icon "+tone}><Icon size={17}/></div><div><b>{title}</b><span>{sub}</span></div><ChevronDown size={15}/></div>}
function Event({date,month,title,sub}){return <div className="event"><div className="date"><b>{date}</b><span>{month}</span></div><div><b>{title}</b><span>{sub}</span></div></div>}
function Module({title}){return <section className="content"><div className="module-title"><div><p className="eyebrow">NIS SCHOOL ERP</p><h1>{title}</h1><p>Manage and monitor {title.toLowerCase()} from one place.</p></div><button className="primary"><Plus size={17}/> Add New</button></div><div className="module-banner"><div className="module-symbol"><Settings size={26}/></div><div><h2>{title} module</h2><p>This interactive client demo shows the planned production experience. Data shown here is sample data and will be replaced by live database records in the final ERP.</p></div></div><div className="card"><div className="card-head"><div><h3>Sample {title} Records</h3><span>Demo data for client presentation</span></div><div className="search small"><Search size={16}/><input placeholder="Search..."/></div></div><div className="demo-list">{students.map(s=><div className="demo-row" key={s[0]}><div className="mini-avatar">{s[1].split(" ").map(x=>x[0]).join("")}</div><div><b>{s[1]}</b><span>{title} record • Demo</span></div><span className="pill success">Active</span><MoreHorizontal size={18}/></div>)}</div></div></section>}
createRoot(document.getElementById("root")).render(<App/>);
