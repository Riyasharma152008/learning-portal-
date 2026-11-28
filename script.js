/* =========================================================
   LearnPath | shared logic for every page
   (Browser-storage version. Step 6 replaces this with API calls.)
   ========================================================= */

/* ---------- Sample data (from the project guidance) ---------- */
const COURSES = [
  {id:1,title:"Python for Beginners",instructor:"Mr. Kumar",duration:"4 weeks",tile:"var(--t1)",letter:"Py",
   desc:"Write your first programs and learn the core ideas behind almost every language.",
   lessons:[
    {id:1,title:"Introduction to Python",content:"Learn what Python is and print your first message with print()."},
    {id:2,title:"Variables and Data Types",content:"Store values in variables and work with numbers, text and True/False."},
    {id:3,title:"Conditions and Loops",content:"Make decisions with if and else, and repeat work with for and while loops."},
    {id:4,title:"Functions",content:"Bundle steps into reusable functions that take inputs and return results."}]},
  {id:2,title:"HTML and CSS Essentials",instructor:"Ms. Meera",duration:"3 weeks",tile:"var(--t2)",letter:"<>",
   desc:"Structure pages with HTML and style them with CSS so they look good on any screen.",
   lessons:[
    {id:5,title:"Page Structure",content:"Use headings, paragraphs, lists and links to build a clear page."},
    {id:6,title:"Styling with CSS",content:"Change colours, fonts and spacing with selectors and properties."},
    {id:7,title:"Layouts with Flexbox",content:"Arrange items in rows and columns with Flexbox."},
    {id:8,title:"Responsive Design",content:"Use media queries so the layout adapts to phones and laptops."}]},
  {id:3,title:"JavaScript Fundamentals",instructor:"Mr. Arjun",duration:"4 weeks",tile:"var(--t3)",letter:"JS",
   desc:"Make pages respond to clicks and fetch data, one small step at a time.",
   lessons:[
    {id:9,title:"Arrays and Objects",content:"Group related data in arrays and objects and loop over them."},
    {id:10,title:"DOM Manipulation",content:"Find elements on a page and change their text and style."},
    {id:11,title:"Events",content:"Run code when a user clicks, types or submits."},
    {id:12,title:"Calling an API",content:"Use fetch() to load data and show loading, success and error messages."}]},
  {id:4,title:"Build a Learning Portal",instructor:"Ms. Priya",duration:"3 weeks",tile:"var(--t4)",letter:"Fs",
   desc:"Connect a frontend, a backend and a database into one working full-stack app.",
   lessons:[
    {id:13,title:"Designing the Database",content:"Plan users, courses, lessons, enrollments and progress tables with keys."},
    {id:14,title:"Registration and Login",content:"Validate input, hash passwords and protect private pages."},
    {id:15,title:"Building the API",content:"Create endpoints for courses, enrollment and lesson completion."},
    {id:16,title:"Tracking Progress",content:"Calculate completed lessons divided by total lessons, times 100."}]}
];
const LESSONS = COURSES.flatMap(c => c.lessons.map(l => ({...l, courseId:c.id})));

const DETAILS = {
  1:{outcomes:["Install Python and run your first program","Use variables, numbers, text and True/False","Write decisions with if/else and repeat work with loops","Build reusable functions"],prereq:"No experience needed. A computer and about an hour a day is enough."},
  2:{outcomes:["Structure a page with semantic HTML","Style text, colours and spacing with CSS","Build rows and columns with Flexbox","Make pages work on phones and laptops"],prereq:"Basic computer use. No coding experience needed."},
  3:{outcomes:["Organise data with arrays and objects","Change page content with the DOM","React to clicks and form submissions","Load data from a server with fetch()"],prereq:"Complete Python for Beginners or know basic HTML and CSS."},
  4:{outcomes:["Design a database with linked tables","Register and log in users safely","Build a REST API with correct status codes","Track progress and test the full workflow"],prereq:"Finish JavaScript Fundamentals and understand functions."}
};

const NOTES = {
  1:{video:"https://www.youtube.com/results?search_query=introduction+to+python+beginners",notes:["Python is a readable programming language used for websites, data analysis, automation and games. Install it from python.org, then open IDLE or the terminal.","Python runs each line from top to bottom. The print() function shows text on screen, and text must sit inside quotes.","$ print(\"Hello, Priya!\")","Change the message and run it again to see the output update."]},
  2:{video:"https://www.youtube.com/results?search_query=python+variables+and+data+types",notes:["A variable is a name that holds a value. Use = to assign it, and Python works out the type on its own.","$ name = \"Priya\"\nage = 19\nis_student = True\nprint(type(age))","Strings hold text, int holds whole numbers, float holds decimals, and bool holds True or False."]},
  3:{video:"https://www.youtube.com/results?search_query=python+if+else+loops+tutorial",notes:["An if statement runs code only when its condition is True. Indentation with four spaces tells Python which lines belong to the block.","$ if marks >= 40:\n    print(\"Pass\")\nelse:\n    print(\"Try again\")","A for loop repeats code for each item in a sequence. A while loop repeats until its condition becomes False.","$ for i in range(3):\n    print(i)"]},
  4:{video:"https://www.youtube.com/results?search_query=python+functions+tutorial",notes:["A function is a named block of code you can call many times. Define it with def, pass in parameters, and use return to send a result back.","$ def add(a, b):\n    return a + b\n\nprint(add(2, 3))","Good function names are verbs, such as calculate_total. Small functions are easier to test."]},
  5:{video:"https://www.youtube.com/results?search_query=html+page+structure+tutorial",notes:["Every web page is built from HTML elements. Headings use h1 to h6, paragraphs use p, and links use a with an href attribute.","$ <h1>My Learning Portal</h1>\n<p>Welcome, learner.</p>\n<a href=\"courses.html\">Browse courses</a>","Use one h1 per page and keep headings in order, so screen readers and search engines understand the page."]},
  6:{video:"https://www.youtube.com/results?search_query=css+basics+tutorial",notes:["CSS controls how elements look. A rule has a selector that picks elements, and declarations that set properties.","$ h1 {\n  color: #1b1640;\n  font-size: 2rem;\n}\n\n.card {\n  padding: 20px;\n}","Use classes for styles you reuse, and keep spacing consistent, such as multiples of 8px."]},
  7:{video:"https://www.youtube.com/results?search_query=css+flexbox+tutorial",notes:["Flexbox arranges items in a row or a column. Set display: flex on the parent, then control spacing with justify-content and alignment with align-items.","$ .navbar {\n  display: flex;\n  justify-content: space-between;\n  align-items: center;\n  gap: 12px;\n}","The gap property adds space between items without extra margins."]},
  8:{video:"https://www.youtube.com/results?search_query=css+responsive+design+media+queries",notes:["Responsive design lets one layout work on phones and laptops. Use max-width and flexible units, then add media queries for small screens.","$ @media (max-width: 600px) {\n  .grid {\n    grid-template-columns: 1fr;\n  }\n}","Test by resizing the browser or using device mode in developer tools. Buttons should be at least 44px tall for easy tapping."]},
  9:{video:"https://www.youtube.com/results?search_query=javascript+arrays+and+objects",notes:["An array is an ordered list of values. An object stores named properties, such as one course with a title and lesson count.","$ const courses = [\n  { title: \"Python for Beginners\", lessons: 4 },\n  { title: \"HTML and CSS\", lessons: 4 }\n];\ncourses.forEach(c => console.log(c.title));","Methods like forEach, map and filter let you work with every item without writing a manual loop."]},
  10:{video:"https://www.youtube.com/results?search_query=javascript+dom+manipulation",notes:["The DOM is the page as JavaScript sees it. Select elements with querySelector, then read or change their text, classes and styles.","$ const title = document.querySelector(\"h1\");\ntitle.textContent = \"Welcome, Priya\";\ntitle.classList.add(\"highlight\");","Use textContent instead of innerHTML for text that comes from users, so no unexpected markup is inserted."]},
  11:{video:"https://www.youtube.com/results?search_query=javascript+events+tutorial",notes:["An event is something that happens on the page, such as a click or a form submit. addEventListener runs a function when the event fires.","$ const btn = document.querySelector(\"#enroll\");\nbtn.addEventListener(\"click\", () => {\n  alert(\"Enrolled!\");\n});","Call event.preventDefault() on a form to stop the page from reloading before your code runs."]},
  12:{video:"https://www.youtube.com/results?search_query=javascript+fetch+api+tutorial",notes:["fetch() sends a request to a URL and returns data, usually JSON. Use async and await to wait for the result, and always handle errors.","$ async function loadCourses() {\n  try {\n    const res = await fetch(\"/courses\");\n    const data = await res.json();\n    console.log(data);\n  } catch (err) {\n    console.error(\"Could not load courses\", err);\n  }\n}","Show a loading message while waiting, a success message when data arrives, and a clear error message if something fails."]},
  13:{video:"https://www.youtube.com/results?search_query=database+design+primary+foreign+keys",notes:["A database stores data in tables. Each row has a primary key, a unique id. A foreign key links one table to another, such as enrollments.user_id pointing to users.id.","$ users(id, name, email, password_hash)\ncourses(id, title, description, instructor, duration)\nlessons(id, course_id, title, content, lesson_order)\nenrollments(id, user_id, course_id, enrolled_date)\nprogress(id, user_id, lesson_id, completed)","Add a UNIQUE rule on (user_id, course_id) in enrollments so a student cannot enroll in the same course twice."]},
  14:{video:"https://www.youtube.com/results?search_query=flask+user+login+password+hashing",notes:["Validate input before saving: the name must not be empty, the email must look valid, and the password must be long enough. Never store plain passwords. Hash them first.","$ from werkzeug.security import generate_password_hash, check_password_hash\nhashed = generate_password_hash(\"mypass123\")\ncheck_password_hash(hashed, \"mypass123\")  # True","After login, create a session or token and protect private pages such as My courses. Return 401 for wrong details, and 409 when an email is already registered."]},
  15:{video:"https://www.youtube.com/results?search_query=flask+rest+api+tutorial",notes:["A REST API uses URLs and HTTP methods. GET reads data and POST creates it. Return JSON with the right status code: 200 OK, 201 Created, 400 bad input, 401 not logged in, 404 not found, 409 conflict.","$ @app.route(\"/courses/<int:id>/enroll\", methods=[\"POST\"])\ndef enroll(id):\n    # check login, then save the enrollment\n    return jsonify({\"message\": \"Enrolled\"}), 201","Test every endpoint in Postman and record the result in your test cases."]},
  16:{video:"https://www.youtube.com/results?search_query=progress+bar+javascript",notes:["Progress is completed lessons divided by total lessons, multiplied by 100. Two completed out of four lessons is 50 percent.","$ def course_progress(completed, total):\n    if total == 0:\n        return 0\n    return round(completed / total * 100)","At 100 percent, show a Completed status. Otherwise, show the next lesson so the student can keep going."]}
};

/* ---------- Storage (persists across pages in this browser) ---------- */
const store = {
  get(key, fallback) {
    try { const v = JSON.parse(localStorage.getItem(key)); return v ?? fallback; }
    catch { return fallback; }
  },
  set(key, value) {
    try { localStorage.setItem(key, JSON.stringify(value)); } catch {}
  }
};

let users    = store.get("lp_users", [{id:1,name:"Priya",email:"priya@example.com",password:"priya123"}]);
let session  = store.get("lp_session", null);
let enrolled = store.get("lp_enrolled", {});   // userId -> [courseId]
let done     = store.get("lp_done", {});       // userId -> [lessonId]
const saveAll = () => {
  store.set("lp_users", users);
  store.set("lp_session", session);
  store.set("lp_enrolled", enrolled);
  store.set("lp_done", done);
};

/* ---------- Helpers ---------- */
const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const param = name => new URLSearchParams(location.search).get(name);
const courseById = id => COURSES.find(c => c.id == id);
const courseOfLesson = lid => courseById(LESSONS.find(l => l.id == lid).courseId);
const myEnrolled = () => (session && enrolled[session.id]) || [];
const myDone = () => (session && done[session.id]) || [];
const isEnrolled = cid => !!session && myEnrolled().includes(Number(cid));
const doneCount = c => c.lessons.filter(l => myDone().includes(l.id)).length;
const pct = c => Math.round(doneCount(c) / c.lessons.length * 100);
const nextLesson = c => c.lessons.find(l => !myDone().includes(l.id)) || c.lessons[0];

const toast = (msg, type = "ok") => {
  document.querySelectorAll(".toast").forEach(t => t.remove());
  const t = document.createElement("div");
  t.className = "toast " + type;
  t.textContent = msg;
  t.setAttribute("role", "status");
  document.body.appendChild(t);
  setTimeout(() => t.remove(), 2600);
};
// Messages that must survive a page change (e.g. "Log in first")
const flash = (msg, type = "error") => store.set("lp_flash", {msg, type});
const goTo = page => { location.href = page; };
const redirect = (page, msg) => { flash(msg, "error"); goTo(page); return ""; };
const notFound = () => `<div class="panel empty"><h2>Page not found</h2><p class="muted" style="margin:8px 0 16px">This page does not exist.</p><a class="btn btn-main" href="index.html">Back to courses</a></div>`;

/* ---------- Views (one per page) ---------- */
function catalogView() {
  return `
  <section class="hero view">
    <div>
      <h1>Learn at your own pace.</h1>
      <p>Pick a course, study one lesson at a time, and watch your progress fill up as you go.</p>
      <div class="row"><a class="btn btn-main" href="register.html">Start learning</a><a class="btn" href="login.html">I have an account</a></div>
    </div>
    <div class="stack" aria-hidden="true"><div>Py</div><div>&lt;/&gt;</div><div>JS</div></div>
  </section>
  <div class="head view"><div><h2>All courses</h2><p class="muted">${COURSES.length} courses and ${LESSONS.length} lessons</p></div></div>
  <div class="grid view">${COURSES.map(c => `
    <article class="card">
      <div class="tile" style="background:${c.tile}">${c.letter}</div>
      <h3>${esc(c.title)}</h3>
      <p class="muted">${esc(c.instructor)} · ${c.duration}</p>
      <p>${esc(c.desc)}</p>
      <span class="tag">${c.lessons.length} lessons</span>
      <a class="btn" href="course.html?id=${c.id}">View course</a>
    </article>`).join("")}
  </div>`;
}

function courseView() {
  const c = courseById(param("id")); if (!c) return notFound();
  const en = isEnrolled(c.id), p = en ? pct(c) : 0;
  return `
  <p class="crumb view"><a href="index.html">Courses</a> / ${esc(c.title)}</p>
  <section class="panel view course-top">
    <div class="tile" style="background:${c.tile};width:72px;height:72px;font-size:1.7rem">${c.letter}</div>
    <div>
      <h1 style="font-size:clamp(1.7rem,4vw,2.4rem)">${esc(c.title)}</h1>
      <p class="muted" style="margin:6px 0 10px">${esc(c.instructor)} · ${c.duration} · ${c.lessons.length} lessons</p>
      <p>${esc(c.desc)}</p>
      <h3 style="margin:20px 0 8px">What you will learn</h3>
      <ul style="margin-left:20px;display:grid;gap:6px">${DETAILS[c.id].outcomes.map(o => `<li>${esc(o)}</li>`).join("")}</ul>
      <p class="muted" style="margin-top:10px"><strong>Before you start:</strong> ${esc(DETAILS[c.id].prereq)}</p>
      ${en ? `<div style="margin:18px 0 6px" class="between row"><span class="muted">Your progress</span><strong>${p}%</strong></div><div class="bar"><i style="width:${p}%"></i></div>` : ""}
      <div class="row" style="margin-top:18px">
        ${en
          ? `<span class="tag done">Enrolled</span><a class="btn btn-main" href="lesson.html?id=${nextLesson(c).id}">Continue learning</a>`
          : `<button class="btn-main" onclick="enroll(${c.id})">Enroll in this course</button>`}
      </div>
    </div>
  </section>
  <h2 class="view" style="margin:30px 0 14px">Lessons</h2>
  <ul class="lessons view">${c.lessons.map((l, i) => {
    const d = myDone().includes(l.id);
    const inner = `<span class="num ${d ? "done" : ""}">${d ? "✓" : i + 1}</span><span style="flex:1;font-weight:700">${esc(l.title)}</span>${en ? "" : `<span class="muted">Enroll to unlock</span>`}`;
    return en ? `<li><a href="lesson.html?id=${l.id}">${inner}</a></li>` : `<li><div class="lk">${inner}</div></li>`;
  }).join("")}</ul>`;
}

function lessonView() {
  if (!session) return redirect("login.html", "Log in to open lessons.");
  const L = LESSONS.find(l => l.id == param("id")); if (!L) return notFound();
  const c = courseOfLesson(L.id);
  if (!isEnrolled(c.id)) return redirect(`course.html?id=${c.id}`, "Enroll in this course first.");
  const i = c.lessons.findIndex(l => l.id == L.id);
  const prev = c.lessons[i - 1], next = c.lessons[i + 1];
  const d = myDone().includes(L.id), N = NOTES[L.id];
  const body = N.notes.map(p => p.startsWith("$ ")
    ? `<pre><code>${esc(p.slice(2))}</code></pre>`
    : `<p>${esc(p)}</p>`).join("");
  return `
  <p class="crumb view"><a href="course.html?id=${c.id}">${esc(c.title)}</a> / Lesson ${i + 1} of ${c.lessons.length}</p>
  <section class="panel view">
    <span class="tag ${d ? "done" : ""}">${d ? "Completed" : "In progress"}</span>
    <h1 style="font-size:clamp(1.7rem,4vw,2.4rem);margin:14px 0 0">${esc(L.title)}</h1>
    <div class="lesson-text">${esc(L.content)}</div>
    <a class="btn btn-ink" style="margin:18px 0 6px" href="${N.video}" target="_blank" rel="noopener">Watch task tutorial</a>
    <div class="notes">${body}</div>
    <div class="row between" style="margin-top:20px">
      <button class="btn" ${prev ? `onclick="goTo('lesson.html?id=${prev.id}')"` : "disabled"}>Previous</button>
      <button class="${d ? "" : "btn-main"}" onclick="complete(${L.id})" ${d ? "disabled" : ""}>${d ? "Completed" : "Mark complete"}</button>
      <button class="btn-ink" ${next ? `onclick="goTo('lesson.html?id=${next.id}')"` : "disabled"}>Next lesson</button>
    </div>
  </section>
  <div class="view" style="margin-top:18px">
    <p class="muted" style="margin-bottom:8px">Course progress: <strong>${pct(c)}%</strong></p>
    <div class="bar"><i style="width:${pct(c)}%"></i></div>
  </div>`;
}

function dashboardView() {
  if (!session) return redirect("login.html", "Log in to see My Courses.");
  const list = COURSES.filter(c => isEnrolled(c.id));
  return `
  <section class="panel view" style="margin-bottom:28px">
    <h1 style="font-size:clamp(1.7rem,4vw,2.4rem)">Hi, ${esc(session.name)}</h1>
    <p class="muted" style="margin-top:8px">${list.length ? "Here is where you left off." : "You have not enrolled in any course yet."}</p>
  </section>
  <h2 class="view head">My courses</h2>
  ${list.length ? `<div class="grid view">${list.map(c => {
    const p = pct(c), n = nextLesson(c);
    return `
    <article class="card">
      <div class="tile" style="background:${c.tile}">${c.letter}</div>
      <h3>${esc(c.title)}</h3>
      <div class="between row"><span class="muted">${doneCount(c)} of ${c.lessons.length} lessons</span><span class="tag ${p === 100 ? "done" : ""}">${p === 100 ? "Completed" : "In progress"}</span></div>
      <div class="bar"><i style="width:${p}%"></i></div>
      <strong>${p}% complete</strong>
      <a class="btn ${p === 100 ? "" : "btn-main"}" href="${p === 100 ? `course.html?id=${c.id}` : `lesson.html?id=${n.id}`}">${p === 100 ? "Review course" : "Continue"}</a>
    </article>`; }).join("")}</div>`
  : `<div class="panel empty view"><p style="margin-bottom:16px">Pick a course to get started.</p><a class="btn btn-main" href="index.html">Browse courses</a></div>`}`;
}

function loginView() {
  return `<div class="panel auth view">
    <h1 style="font-size:2rem">Log in</h1>
    <p class="muted" style="margin-top:6px">Pick up where you stopped.</p>
    <label for="em">Email</label><input id="em" type="email" autocomplete="email">
    <label for="pw">Password</label><input id="pw" type="password" autocomplete="current-password">
    <div class="err" id="err" role="alert"></div>
    <button class="btn-main" style="width:100%;margin-top:6px" onclick="doLogin()">Log in</button>
    <p class="muted" style="margin-top:16px">New here? <a href="register.html" style="font-weight:700;text-decoration:underline">Create an account</a></p>
    <p class="hint">Demo account: priya@example.com / priya123</p>
  </div>`;
}

function registerView() {
  return `<div class="panel auth view">
    <h1 style="font-size:2rem">Create an account</h1>
    <p class="muted" style="margin-top:6px">It takes less than a minute.</p>
    <label for="nm">Full name</label><input id="nm" autocomplete="name">
    <label for="em">Email</label><input id="em" type="email" autocomplete="email">
    <label for="pw">Password (at least 6 characters)</label><input id="pw" type="password" autocomplete="new-password">
    <div class="err" id="err" role="alert"></div>
    <button class="btn-main" style="width:100%;margin-top:6px" onclick="doRegister()">Create account</button>
    <p class="muted" style="margin-top:16px">Already registered? <a href="login.html" style="font-weight:700;text-decoration:underline">Log in</a></p>
  </div>`;
}

/* ---------- Actions ---------- */
function doLogin() {
  const e = $("#em").value.trim().toLowerCase(), p = $("#pw").value;
  if (!e || !p) return $("#err").textContent = "Enter your email and password.";
  const u = users.find(u => u.email === e && u.password === p);
  if (!u) return $("#err").textContent = "Email or password is incorrect.";
  session = u; saveAll();
  flash("Welcome back, " + u.name + "!", "ok");
  goTo("dashboard.html");
}

function doRegister() {
  const name = $("#nm").value.trim(), e = $("#em").value.trim().toLowerCase(), p = $("#pw").value;
  const err = $("#err");
  if (!name) return err.textContent = "Enter your name.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e)) return err.textContent = "Enter a valid email address.";
  if (p.length < 6) return err.textContent = "Password must be at least 6 characters.";
  if (users.some(u => u.email === e)) return err.textContent = "This email is already registered. Log in instead.";
  const u = {id: Date.now(), name, email: e, password: p};
  users.push(u); session = u; saveAll();
  flash("Account created. Let's learn!", "ok");
  goTo("dashboard.html");
}

function enroll(cid) {
  if (!session) return redirect("login.html", "Log in to enroll.");
  if (isEnrolled(cid)) return toast("You are already enrolled in this course.", "error");
  enrolled[session.id] = [...myEnrolled(), Number(cid)];
  saveAll();
  toast("Enrolled successfully. Happy learning!");
  render();
}

function complete(lid) {
  if (!session || myDone().includes(lid)) return;
  done[session.id] = [...myDone(), lid];
  saveAll();
  const c = courseOfLesson(lid);
  toast(pct(c) === 100 ? "Course completed! Certificate unlocked soon." : "Lesson marked complete.");
  render();
}

function logout() {
  session = null; saveAll();
  flash("You are logged out.", "ok");
  goTo("index.html");
}

/* ---------- Navigation and page setup ---------- */
const PAGES = {catalog: catalogView, course: courseView, lesson: lessonView,
               dashboard: dashboardView, login: loginView, register: registerView};

function renderNav() {
  const current = document.body.dataset.page;
  const link = (href, label, page) =>
    `<a href="${href}" class="${current === page ? "on" : ""}">${label}</a>`;
  $("#links").innerHTML = `
    ${link("index.html", "Courses", "catalog")}
    ${link("dashboard.html", "My courses", "dashboard")}
    ${session
      ? `<button class="btn" onclick="logout()">Log out ${esc(session.name)}</button>`
      : `${link("login.html", "Log in", "login")}<a href="register.html" class="btn btn-main">Sign up</a>`}`;
}

function render() {
  const view = PAGES[document.body.dataset.page];
  $("#app").innerHTML = view ? view() : notFound();
  renderNav();
}

// Show any message left over from the previous page
const pending = store.get("lp_flash", null);
if (pending) { toast(pending.msg, pending.type); store.set("lp_flash", null); }

render();