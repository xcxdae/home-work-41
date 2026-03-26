import { Suspense } from "react";
import MessageComponent from "./components/MessageComponent";
import "./index.css";

function fetchMessage() {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve("Привіт! Це повідомлення отримано через Promise і хук use().");
    }, 2000);
  });
}

const messagePromise = fetchMessage();

function App() {
  return (
    <div className="app">
      <h1>Домашнє завдання 1</h1>

      <Suspense
        fallback={<p className="loading">Завантаження повідомлення...</p>}
      >
        <MessageComponent messagePromise={messagePromise} />
      </Suspense>
    </div>
  );
}

export default App;
