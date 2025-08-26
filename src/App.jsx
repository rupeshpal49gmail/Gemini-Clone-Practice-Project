import { useState } from "react";
import { URL } from "./constant";
import "./App.css";
import { GeneratedAns } from "./componets/GeneratedAns";

function App() {
  const [question, setQuestion] = useState("");
  const [result, setResult] = useState("");

  const askMe = (event) => {
    setQuestion(event.target.value);
  };

  const clickMe = async () => {
    // Fetch API //
    let payload = {
      contents: [
        {
          parts: [
            {
              text: question,
            },
          ],
        },
      ],
    };
    let response = await fetch(URL, {
      method: "POST",
      body: JSON.stringify(payload),
    });

    response = await response.json();
    let datastring = response.candidates[0].content.parts[0].text;
    datastring = datastring.split("* ");
    datastring = datastring.map((item) => item.trim());

    console.log(datastring);
    setResult(datastring);
  };

  return (
    <>
      <div className="grid grid-cols-5 h-screen text-center">
        <div className="col-span-1 bg-zinc-800"></div>
        <div className="col-span-4 p-10">
          <div className="container h-110 overflow-y-scroll">
            <div className="text-white">
              <ul>
                {/* {result} */}
                {result &&
                  result.map((item, index) => {
                    <li>
                      <GeneratedAns ans={item} key={index} />
                    </li>;
                  })}
              </ul>
            </div>
          </div>
          <div className="bg-zinc-800 w-1/2 p-1 pr-5 text-white m-auto rounded-4xl border border-zinc-700 flex">
            <input
              className="w-full h-full p-3 outline-none"
              type="text"
              onChange={askMe}
              value={question}
              placeholder="Ask me anything"
            />
            <button className="cursor-pointer" onClick={clickMe}>
              Ask
            </button>
          </div>
        </div>
      </div>
    </>
  );
}

export default App;
