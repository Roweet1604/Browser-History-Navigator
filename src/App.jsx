import { useRef, useState } from "react";
import Stack from "./ds/Stack.js";
import CircularQueue from "./ds/CircularQueue.js";
import { validateUrl } from "./validate.js";

export default function App() {
  // useRef keeps the same objects between re-renders
  const backStack = useRef(new Stack());
  const forwardStack = useRef(new Stack());
  const recent = useRef(new CircularQueue(5));

  const [current, setCurrent] = useState("home.com"); // current page
  const [input, setInput] = useState("");             // text box value
  const [message, setMessage] = useState("");          // info / error text
  const [view, setView] = useState("");               // "stacks" | "recent" | ""
  const [exited, setExited] = useState(false);

  // 1. Visit URL
  function visit() {
    const url = input.trim();
    const error = validateUrl(input);
    if (error) return setMessage("Error: " + error);

    backStack.current.push(current);  // old page goes to back stack
    forwardStack.current.clear();     // new visit clears forward history
    const replaced = recent.current.enqueue(url);
    setCurrent(url);
    setInput("");
    setMessage(
      replaced
        ? "Visited " + url + ". Recent history is full, oldest entry replaced."
        : "Visited " + url
    );
  }

  // 2. Back
  function back() {
    if (backStack.current.isEmpty()) return setMessage("Error: No page to go back to.");
    forwardStack.current.push(current);
    const page = backStack.current.pop();
    setCurrent(page);
    setMessage("Went back to " + page);
  }

  // 3. Forward
  function forward() {
    if (forwardStack.current.isEmpty()) return setMessage("Error: No page to go forward to.");
    backStack.current.push(current);
    const page = forwardStack.current.pop();
    setCurrent(page);
    setMessage("Went forward to " + page);
  }

  // 6. Restart after exit: start fresh
  function restart() {
    backStack.current = new Stack();
    forwardStack.current = new Stack();
    recent.current = new CircularQueue(5);
    setCurrent("home.com");
    setMessage("");
    setView("");
    setExited(false);
  }

  // ---------- Display only (no logic below) ----------
  // Slide left after Back, right otherwise
  const slide = message.startsWith("Went back") ? "slide-left" : "slide-right";
  // Which "How it works" card to highlight (last action, read from the message)
  const last = message.startsWith("Visited") ? "visit"
    : message.startsWith("Went back") ? "back"
    : message.startsWith("Went forward") ? "forward" : "";
  const backItems = backStack.current.toArray();
  const fwdItems = forwardStack.current.toArray();
  const recentItems = recent.current.toArray();

  if (exited) {
    return (
      <div className="exit">
        <div className="exit-card">
          <h1>Thank you for using Browser History Navigator!</h1>
          <p>Your session has ended. Restart to begin a new one.</p>
          <button className="btn" onClick={restart}>Restart</button>
        </div>
      </div>
    );
  }

  // One stack column (used for Back and Forward)
  function stackColumn(title, items, emptyText) {
    return (
      <section className={"panel stack" + (view === "stacks" ? " focus" : "")}>
        <div className="panel-head">
          <h2>{title}</h2>
          <span className="count">{items.length} {items.length === 1 ? "page" : "pages"}</span>
        </div>
        <div className="stack-list">
          {items.length === 0 && <p className="empty">{emptyText}</p>}
          {items.map((url, i) => (
            <div key={items.length - i} className={i === 0 ? "item top" : "item"}>
              <span>{url}</span>
              {i === 0 && <span className="tag">TOP · {items.length}</span>}
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <div className="app">
      <header className="title">
        <h1>Browser History Navigator</h1>
        <p>Back &amp; Forward with two stacks · Recent history with a circular queue</p>
      </header>

      {/* Browser bar = menu items 1 to 6 */}
      <nav className="bar">
        <span className="dot red" /><span className="dot yellow" /><span className="dot green" />
        <button className="btn arrow" onClick={back} title="2. Back"><b>2</b>&larr;</button>
        <button className="btn arrow" onClick={forward} title="3. Forward"><b>3</b>&rarr;</button>
        <input
          className="address"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && visit()}
          placeholder="Type a URL, e.g. google.com, and press Enter"
        />
        <button className="btn" onClick={visit}><b>1</b>Visit URL</button>
        <button className={"btn ghost" + (view === "stacks" ? " on" : "")} onClick={() => setView("stacks")}><b>4</b>Show Stacks</button>
        <button className={"btn ghost" + (view === "recent" ? " on" : "")} onClick={() => setView("recent")}><b>5</b>Recent History</button>
        <button className="btn exit-btn" onClick={() => setExited(true)}><b>6</b>Exit</button>
      </nav>

      <div className="status">
        {message
          ? <p key={message} className={message.startsWith("Error") ? "msg error" : "msg"}>{message}</p>
          : <p className="msg muted">Ready. Visit a URL to start browsing.</p>}
      </div>

      <main className="columns">
        {stackColumn("Back Stack", backItems, "No pages yet. Visit a few URLs and they will pile up here.")}

        <section className="panel page-col">
          <div className="panel-head"><h2>Current Page</h2></div>
          <div key={current + message} className={"mock " + slide}>
            <div className="mock-bar"><span className="lock">●</span>https://{current}</div>
            <div className="mock-body">
              <h3>{current}</h3>
              <div className="line w80" /><div className="line w60" /><div className="line w90" />
              <div className="blocks"><div /><div /><div /></div>
              <div className="line w70" /><div className="line w40" />
            </div>
          </div>
        </section>

        {stackColumn("Forward Stack", fwdItems, "Empty. Press Back and the page you leave will wait here.")}
      </main>

      <section className={"panel history" + (view === "recent" ? " focus" : "")}>
        <div className="panel-head">
          <h2>Recent History</h2>
          <span className="count">{recentItems.length} / 5{recent.current.isFull() ? " · full, oldest gets replaced" : ""}</span>
        </div>
        <div className="slots">
          {[0, 1, 2, 3, 4].map((i) =>
            i < recentItems.length ? (
              <div key={recentItems[i] + i} className="slot filled">
                {i === 0 && <span className="badge">OLDEST</span>}
                {i === recentItems.length - 1 && <span className="badge new">NEWEST</span>}
                <span>{recentItems[i]}</span>
              </div>
            ) : (
              <div key={"empty" + i} className="slot">Slot {i + 1} free</div>
            )
          )}
        </div>
      </section>

      <footer className="how">
        <div className={"how-card" + (last === "visit" ? " active" : "")}><h4>1 · Visit</h4><p>Current page is pushed to Back Stack, Forward Stack is cleared, URL is enqueued.</p></div>
        <div className={"how-card" + (last === "back" ? " active" : "")}><h4>2 · Back</h4><p>Current page is pushed to Forward Stack, top of Back Stack is popped.</p></div>
        <div className={"how-card" + (last === "forward" ? " active" : "")}><h4>3 · Forward</h4><p>Current page is pushed to Back Stack, top of Forward Stack is popped.</p></div>
        <div className={"how-card" + (view === "recent" ? " active" : "")}><h4>5 · Recent History</h4><p>Circular queue of 5. When full, the newest URL overwrites the oldest.</p></div>
      </footer>
    </div>
  );
}
