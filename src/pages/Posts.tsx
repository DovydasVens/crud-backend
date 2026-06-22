import { useState } from "react";
import { me as apiMe, logout as apiLogout, getToken, setToken } from "@/lib/clientAuth";
import { BrowserRouter, Routes, Route, Link, Navigate, useNavigate } from "react-router-dom";


export default function App() {
  const [input, setInput] = useState("");
  const [msg, setMsg] = useState("");
  const [posts, setPosts] = useState<string[]>([]);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (input.trim() === "") {
      setMsg("Atsiliepimas negali būtu tuščias");
      return;
    }

    setMsg("");
    setPosts([...posts, input]);
    setInput("");
  };


  const deletePost = (index: number) => {
    setPosts(posts.filter((_, i) => i !== index));
  };

  const editPost = (index: number) => {
    setInput(posts[index]);
    deletePost(index);
  };

  return (
    <div
      style={{
        fontFamily: "Arial",
        padding: "20px",
        color: "black",
      }}
    >

      <div style={{ gap: "40px"}}>
        <div>
          <form onSubmit={handleSubmit}>
            <label>Palikite atsiliepimą</label>

            <br />

            <textarea
              value={input}
              onChange={(e) => setInput(e.target.value)}
              style={{
                border: "1px solid black",
                color: "black",
                width: "250px",
                height: "100px",
              }}
            />

            <br />
            <br />

            <div>{msg}</div>

            <button
              type="submit"
              style={{
                border: "1px solid black",
                background: "white",
                color: "black",
                padding: "5px 10px",
                cursor: "pointer",
              }}
            >
              Palikti
            </button>
          </form>
        </div>

        <div>

          {posts.map((post, index) => (
            <div
              key={index}
              style={{
                border: "1px solid black",
                padding: "10px",
                marginTop: "15px",
                maxWidth: "250px",
                textAlign: "center",
                overflowWrap: "break-word",
              }}
            >
              <p>{post}</p>
          
          <hr></hr>
              
              <button
                onClick={() => editPost(index)}
                style={{
                  border: "1px solid black",
                  background: "white",
                  color: "black",
                  padding: "3px",
                  marginRight: "5px",
                  marginTop: "10px",
                  cursor: "pointer",
                }}
              >
                Redaguoti
              </button>

              <button
                onClick={() => deletePost(index)}
                style={{
                  border: "1px solid black",
                  background: "white",
                  color: "black",
                  padding: "2px",
                  cursor: "pointer",
                }}
              >
                Ištrinti komentara
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}